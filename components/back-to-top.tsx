"use client"

import { ArrowUp } from "lucide-react"

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="eyebrow group inline-flex items-center gap-2 text-white/70 transition-colors hover:text-white"
    >
      Back to top
      <span className="flex size-8 items-center justify-center rounded-full border border-white/25 transition-colors group-hover:border-lavender group-hover:bg-lavender group-hover:text-deep">
        <ArrowUp className="size-4" aria-hidden="true" />
      </span>
    </button>
  )
}
