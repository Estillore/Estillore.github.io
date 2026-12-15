import { Dock, DockIcon } from "@/components/ui/dock"
import { ModeToggle } from "@/components/mode-toggle"
import { Separator } from "@/components/ui/separator"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { DATA } from "@/data/resume"

export default function Navbar() {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-30 mx-auto flex justify-center">
      <Dock className="pointer-events-auto relative z-50 mx-auto mt-0 h-14 w-fit gap-2 border bg-card/90 p-2 shadow-[0_0_10px_3px] shadow-primary/5 backdrop-blur-3xl">
        {DATA.navbar.map((item) => (
          <Tooltip key={item.label}>
            <TooltipTrigger asChild>
              <a href={item.href} aria-label={item.label}>
                <DockIcon className="size-full cursor-pointer rounded-3xl border border-border bg-background p-0 text-muted-foreground backdrop-blur-3xl transition-colors hover:bg-muted hover:text-foreground">
                  <item.icon className="size-full" />
                </DockIcon>
              </a>
            </TooltipTrigger>
            <TooltipContent side="top" sideOffset={8}>
              <p>{item.label}</p>
            </TooltipContent>
          </Tooltip>
        ))}

        <Separator orientation="vertical" className="m-auto h-2/3 w-px bg-border" />

        {Object.entries(DATA.contact.social)
          .filter(([, social]) => social.navbar)
          .map(([name, social]) => {
            const Icon = social.icon
            return (
              <Tooltip key={name}>
                <TooltipTrigger asChild>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={name}
                  >
                    <DockIcon className="size-full cursor-pointer rounded-3xl border border-border bg-background p-0 text-muted-foreground backdrop-blur-3xl transition-colors hover:bg-muted hover:text-foreground">
                      <Icon className="size-full" />
                    </DockIcon>
                  </a>
                </TooltipTrigger>
                <TooltipContent side="top" sideOffset={8}>
                  <p>{name}</p>
                </TooltipContent>
              </Tooltip>
            )
          })}

        <Separator orientation="vertical" className="m-auto h-2/3 w-px bg-border" />

        <Tooltip>
          <TooltipTrigger asChild>
            <div>
              <DockIcon className="size-full cursor-pointer rounded-3xl border border-border bg-background p-0 text-muted-foreground backdrop-blur-3xl transition-colors hover:bg-muted hover:text-foreground">
                <ModeToggle className="size-full cursor-pointer" />
              </DockIcon>
            </div>
          </TooltipTrigger>
          <TooltipContent side="top" sideOffset={8}>
            <p>Theme</p>
          </TooltipContent>
        </Tooltip>
      </Dock>
    </div>
  )
}
