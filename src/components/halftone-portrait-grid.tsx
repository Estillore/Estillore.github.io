"use client"

import { useEffect, useRef } from "react"

import { cn } from "@/lib/utils"

type HalftonePortraitGridProps = {
  imageSrc: string
  className?: string
  /** CSS cell size in px (before DPR). */
  cellSize?: number
  /** Soft reveal duration in ms; skipped when prefers-reduced-motion. */
  revealMs?: number
}

/**
 * Low-contrast halftone / flickering-style square grid. Samples `imageSrc`
 * into a portrait region; elsewhere draws a faint uniform grid. Canvas only.
 */
export function HalftonePortraitGrid({
  imageSrc,
  className,
  cellSize = 3,
  revealMs = 900,
}: HalftonePortraitGridProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    if (!canvas || !wrap) return

    const ctx = canvas.getContext("2d", { alpha: true })
    if (!ctx) return

    let cancelled = false
    let raf = 0
    let resizeTimer = 0
    let img: HTMLImageElement | null = null
    let imgReady = false
    let revealStart = 0
    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches

    const light = { r: 212, g: 212, b: 212 } // #d4d4d4
    const dark = { r: 163, g: 163, b: 163 } // #a3a3a3

    const loadImage = () =>
      new Promise<HTMLImageElement>((resolve, reject) => {
        const el = new Image()
        el.decoding = "async"
        el.onload = () => resolve(el)
        el.onerror = () => reject(new Error("halftone image failed"))
        el.src = imageSrc
      })

    const sampleLuma = (
      data: Uint8ClampedArray,
      w: number,
      h: number,
      sx: number,
      sy: number,
      sw: number,
      sh: number
    ) => {
      const x0 = Math.max(0, Math.floor(sx))
      const y0 = Math.max(0, Math.floor(sy))
      const x1 = Math.min(w, Math.ceil(sx + sw))
      const y1 = Math.min(h, Math.ceil(sy + sh))
      let sum = 0
      let n = 0
      for (let y = y0; y < y1; y++) {
        for (let x = x0; x < x1; x++) {
          const i = (y * w + x) * 4
          const a = data[i + 3] / 255
          if (a < 0.05) continue
          // Perceived luminance
          sum +=
            (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) *
            a
          n++
        }
      }
      if (!n) return 1
      return sum / n / 255
    }

    const draw = (progress = 1) => {
      if (cancelled || !wrap || !canvas || !ctx) return

      const cssW = Math.max(1, wrap.clientWidth)
      const cssH = Math.max(1, wrap.clientHeight)
      const dpr = Math.min(window.devicePixelRatio || 1, 2)

      canvas.width = Math.floor(cssW * dpr)
      canvas.height = Math.floor(cssH * dpr)
      canvas.style.width = `${cssW}px`
      canvas.style.height = `${cssH}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, cssW, cssH)

      const step = cellSize
      const cols = Math.ceil(cssW / step)
      const rows = Math.ceil(cssH / step)

      // Portrait placement: right side on desktop, center-top soft on mobile.
      const isNarrow = cssW < 640
      const portraitW = isNarrow ? cssW * 0.55 : cssW * 0.42
      const portraitH = portraitW * 1.15
      const portraitX = isNarrow
        ? (cssW - portraitW) / 2
        : cssW - portraitW - cssW * 0.02
      const portraitY = isNarrow ? cssH * 0.08 : cssH * 0.05

      let imgData: ImageData | null = null
      if (imgReady && img) {
        const off = document.createElement("canvas")
        off.width = Math.max(1, Math.floor(portraitW))
        off.height = Math.max(1, Math.floor(portraitH))
        const octx = off.getContext("2d", { willReadFrequently: true })
        if (octx) {
          // Cover-fit the photo into the portrait box
          const scale = Math.max(
            off.width / img.naturalWidth,
            off.height / img.naturalHeight
          )
          const dw = img.naturalWidth * scale
          const dh = img.naturalHeight * scale
          const dx = (off.width - dw) / 2
          const dy = (off.height - dh) / 2
          octx.drawImage(img, dx, dy, dw, dh)
          imgData = octx.getImageData(0, 0, off.width, off.height)
        }
      }

      const t = Math.min(1, Math.max(0, progress))
      const ease = 1 - Math.pow(1 - t, 3)

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const cx = col * step + step / 2
          const cy = row * step + step / 2

          // Soft vertical fade matching the reference (stronger at top)
          const fadeY = 1 - cy / cssH
          const mask = Math.pow(Math.max(0, fadeY), 1.15)
          if (mask < 0.02) continue

          // Reveal: top-down wipe
          const revealGate = reduceMotion ? 1 : ease
          if (cy / cssH > revealGate + 0.05) continue

          // Soft elliptical portrait falloff (no hard rectangle edge)
          const pxn = (cx - (portraitX + portraitW / 2)) / (portraitW * 0.5)
          const pyn = (cy - (portraitY + portraitH / 2)) / (portraitH * 0.5)
          const pr = Math.sqrt(pxn * pxn + pyn * pyn)
          const portraitWeight = Math.max(0, 1 - Math.pow(pr, 1.35))

          let darkness = 0 // ambient handled below
          if (portraitWeight > 0.02 && imgData) {
            const lx = ((cx - portraitX) / portraitW) * imgData.width
            const ly = ((cy - portraitY) / portraitH) * imgData.height
            const luma = sampleLuma(
              imgData.data,
              imgData.width,
              imgData.height,
              lx - step / 2,
              ly - step / 2,
              step,
              step
            )
            // Contrast-boosted inverted luma so facial structure survives coarse cells
            const tone = Math.min(1, Math.max(0, 1 - luma))
            const shaped = Math.pow(tone, 0.72)
            darkness = shaped * portraitWeight
          }

          // Sparse uniform field outside / around the portrait (reference look)
          if (darkness < 0.12) {
            const hash = ((col * 73856093) ^ (row * 19349663)) >>> 0
            if (hash % 4 !== 0) {
              if (darkness < 0.05) continue
            } else {
              const ambient = 0.35 + ((hash % 7) / 7) * 0.25
              darkness = Math.max(
                darkness,
                ambient * (1 - portraitWeight * 0.9) * 0.55
              )
            }
          }

          const size =
            step *
            (0.35 + darkness * 0.62) *
            (0.9 + mask * 0.1) *
            (0.75 + revealGate * 0.25)
          // Opaque enough to read as #d4d4d4–#a3a3a3 on white
          const alpha = (0.55 + darkness * 0.4) * mask * revealGate

          const mix = Math.min(1, 0.25 + darkness * 0.85)
          const r = Math.round(light.r + (dark.r - light.r) * mix)
          const g = Math.round(light.g + (dark.g - light.g) * mix)
          const b = Math.round(light.b + (dark.b - light.b) * mix)

          ctx.fillStyle = `rgba(${r},${g},${b},${alpha.toFixed(3)})`
          const half = size / 2
          ctx.fillRect(cx - half, cy - half, size, size)
        }
      }
    }

    const animate = (ts: number) => {
      if (!revealStart) revealStart = ts
      const p = reduceMotion ? 1 : (ts - revealStart) / revealMs
      draw(p)
      if (p < 1 && !cancelled) raf = requestAnimationFrame(animate)
    }

    const scheduleDraw = () => {
      cancelAnimationFrame(raf)
      if (reduceMotion) {
        draw(1)
      } else {
        revealStart = 0
        raf = requestAnimationFrame(animate)
      }
    }

    const onResize = () => {
      window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(() => {
        if (!cancelled) scheduleDraw()
      }, 120)
    }

    // Draw faint grid immediately; upgrade when photo loads.
    scheduleDraw()

    loadImage()
      .then((loaded) => {
        if (cancelled) return
        img = loaded
        imgReady = true
        scheduleDraw()
      })
      .catch(() => {
        // Keep ambient grid only
        imgReady = false
        if (!cancelled) scheduleDraw()
      })

    window.addEventListener("resize", onResize)

    return () => {
      cancelled = true
      cancelAnimationFrame(raf)
      window.clearTimeout(resizeTimer)
      window.removeEventListener("resize", onResize)
    }
  }, [imageSrc, cellSize, revealMs])

  return (
    <div
      ref={wrapRef}
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-x-0 top-0 z-0 h-[min(520px,70vh)] overflow-hidden",
        className
      )}
      style={{
        maskImage: "linear-gradient(to bottom, black 0%, black 45%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to bottom, black 0%, black 45%, transparent 100%)",
      }}
    >
      <canvas ref={canvasRef} className="size-full" />
    </div>
  )
}
