import { cn } from "@/lib/utils"

type SectionLabelProps = {
  index: string
  label: string
  tone?: "dark" | "light"
  className?: string
}

export function SectionLabel({ index, label, tone = "dark", className }: SectionLabelProps) {
  const light = tone === "light"
  return (
    <p
      className={cn(
        "eyebrow flex items-center gap-3",
        light ? "text-white/80" : "text-muted-foreground",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn("inline-block size-1.5 rotate-45", light ? "bg-lavender" : "bg-primary")}
      />
      <span className={light ? "text-white" : "text-foreground"}>{index}</span>
      <span aria-hidden="true" className="h-px w-7 bg-current opacity-50 sm:w-10" />
      <span>{label}</span>
    </p>
  )
}
