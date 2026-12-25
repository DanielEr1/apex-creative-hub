import Link from "next/link"
import { cn } from "@/lib/utils"

export function ApexMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className={cn("size-6", className)}>
      <path d="M12 1.6 22.4 22h-5L12 10.7 6.6 22h-5L12 1.6Z" />
      <circle cx="12" cy="18.6" r="1.55" />
    </svg>
  )
}

type LogoProps = {
  className?: string
  variant?: "dark" | "light"
  href?: string
}

export function Logo({ className, variant = "dark", href = "/" }: LogoProps) {
  const light = variant === "light"
  return (
    <Link
      href={href}
      aria-label="Apex Creative Agency — home"
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <ApexMark
        className={cn(
          "size-6 shrink-0 transition-transform duration-500 ease-out group-hover:-translate-y-0.5",
          light ? "text-lavender" : "text-primary",
        )}
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.375rem] font-bold uppercase leading-none tracking-[-0.045em]",
            light ? "text-white" : "text-foreground",
          )}
        >
          Apex
        </span>
        <span
          className={cn(
            "mt-1.5 text-[10px] font-medium uppercase leading-none tracking-[0.24em]",
            light ? "text-white/60" : "text-muted-foreground",
          )}
        >
          Creative Agency
        </span>
      </span>
    </Link>
  )
}
