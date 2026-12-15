"use client"

import { motion, type Variants } from "motion/react"

import { cn } from "@/lib/utils"

interface BlurFadeTextProps {
  text: string
  className?: string
  duration?: number
  delay?: number
  yOffset?: number
}

export default function BlurFadeText({
  text,
  className,
  duration = 0.4,
  delay = 0,
  yOffset = 8,
}: BlurFadeTextProps) {
  const variants: Variants = {
    hidden: { y: -yOffset, opacity: 0, filter: "blur(8px)" },
    visible: { y: 0, opacity: 1, filter: "blur(0px)" },
  }

  return (
    <div className="flex">
      <motion.span
        initial="hidden"
        animate="visible"
        variants={variants}
        transition={{ duration, delay, ease: "easeOut" }}
        className={cn("inline-block", className)}
      >
        {text}
      </motion.span>
    </div>
  )
}
