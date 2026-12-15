"use client"

import { useState } from "react"
import { ChevronDown, ChevronRight } from "lucide-react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { DATA } from "@/data/resume"
import { cn } from "@/lib/utils"

function LogoImage({ src, alt }: { src: string; alt: string }) {
  const [imageError, setImageError] = useState(false)

  if (!src || imageError) {
    return (
      <div className="size-8 shrink-0 rounded-full border bg-muted p-1 shadow ring-2 ring-border md:size-10" />
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      className="size-8 shrink-0 overflow-hidden rounded-full border object-contain p-1 shadow ring-2 ring-border md:size-10"
      onError={() => setImageError(true)}
    />
  )
}

export default function WorkSection() {
  return (
    <Accordion type="single" collapsible className="grid w-full gap-6">
      {DATA.work.map((work) => (
        <AccordionItem
          key={work.company}
          value={work.company}
          className="grid gap-2 border-b-0"
        >
          <AccordionTrigger className="group cursor-pointer rounded-none p-0 transition-colors hover:no-underline [&>[data-slot=accordion-trigger-icon]]:hidden">
            <div className="flex w-full items-center justify-between gap-x-3 text-left">
              <div className="flex min-w-0 flex-1 items-center gap-x-3">
                <LogoImage src={work.logoUrl} alt={work.company} />
                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <div className="flex items-center gap-2 font-semibold leading-none">
                    {work.company}
                    <span className="relative inline-flex size-3.5 items-center">
                      <ChevronRight
                        className={cn(
                          "absolute size-3.5 stroke-2 text-muted-foreground opacity-0 transition-all duration-300 ease-out",
                          "group-hover:translate-x-1 group-hover:opacity-100",
                          "group-aria-expanded/accordion-trigger:opacity-0"
                        )}
                      />
                      <ChevronDown
                        className={cn(
                          "absolute size-3.5 stroke-2 text-muted-foreground opacity-0 transition-all duration-200",
                          "group-aria-expanded/accordion-trigger:rotate-180 group-aria-expanded/accordion-trigger:opacity-100"
                        )}
                      />
                    </span>
                  </div>
                  <div className="font-sans text-sm text-muted-foreground">
                    {work.title}
                  </div>
                </div>
              </div>
              <div className="shrink-0 text-right text-xs text-muted-foreground tabular-nums">
                {work.start} – {work.end}
              </div>
            </div>
          </AccordionTrigger>
          <AccordionContent className="ml-11 p-0 text-xs text-muted-foreground sm:ml-13 sm:text-sm">
            {work.description}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
