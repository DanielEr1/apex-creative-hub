import type { ReactNode } from "react"
import { MaskLine, Reveal } from "@/components/motion/reveal"
import { SectionLabel } from "@/components/section-label"
import { partners } from "@/lib/site"
import { cn } from "@/lib/utils"

type WordmarkStyle = {
  main: string
  sub: string
  accent?: ReactNode
}

const wordmarkStyles: Record<string, WordmarkStyle> = {
  elora: {
    main: "font-display text-[clamp(1.6rem,2.3vw,2.15rem)] font-bold tracking-[0.18em]",
    sub: "tracking-[0.44em]",
    accent: (
      <span
        aria-hidden="true"
        className="ml-1.5 inline-block size-2 rounded-full bg-lavender align-middle"
      />
    ),
  },
  ethan: {
    main: "font-display text-[clamp(1.65rem,2.4vw,2.25rem)] font-semibold tracking-[0.02em]",
    sub: "tracking-[0.22em]",
  },
  beles: {
    main: "font-display text-[clamp(1.75rem,2.6vw,2.45rem)] font-bold tracking-[-0.01em]",
    sub: "tracking-[0.34em]",
  },
  lingua: {
    main: "font-sans text-[clamp(1.6rem,2.3vw,2.15rem)] font-light tracking-[0.16em]",
    sub: "tracking-[0.3em]",
  },
}

export function Partners() {
  return (
    <section id="partners" className="relative overflow-hidden bg-deep py-20 text-white md:py-28 lg:py-36">
      <div className="shell relative">
        <SectionLabel tone="light" index="04" label="Partners & collaborators" />

        <div className="mt-10 grid gap-x-6 gap-y-8 lg:mt-14 lg:grid-cols-12">
          <h2 className="display text-[clamp(2.35rem,6vw,5.6rem)] lg:col-span-8">
            <MaskLine>Built through</MaskLine>
            <MaskLine delay={0.08}>
              <span className="text-lavender">creative</span> connections.
            </MaskLine>
          </h2>
          <Reveal delay={0.12} className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="text-pretty text-lg leading-relaxed text-white/65">
              Strong creative work is built on relationships, collaboration, and shared ambition. We
              value the organizations and creative partners we&apos;ve worked with along the way.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-px bg-white/10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {partners.map((partner, index) => {
            const style = wordmarkStyles[partner.id]
            return (
              <Reveal key={partner.id} delay={index * 0.07} y={24} className="bg-deep">
                <div className="group flex h-full min-h-[240px] flex-col justify-between p-6 transition-colors duration-500 hover:bg-white/[0.03] lg:min-h-[320px] lg:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <span className="eyebrow text-white/40 transition-colors duration-500 group-hover:text-lavender">
                      {partner.note}
                    </span>
                    <span aria-hidden="true" className="h-px w-6 bg-white/20 transition-colors duration-500 group-hover:bg-lavender" />
                  </div>

                  <div className="py-8">
                    <p className="sr-only">{partner.name}</p>
                    <div aria-hidden="true" className="flex flex-col gap-2.5">
                      <span
                        className={cn(
                          "uppercase leading-none text-white/40 transition-colors duration-500 group-hover:text-white",
                          style.main,
                        )}
                      >
                        {partner.lines[0]}
                        {style.accent}
                      </span>
                      <span
                        className={cn(
                          "text-xs font-medium uppercase leading-none text-white/30 transition-colors duration-500 group-hover:text-lavender",
                          style.sub,
                        )}
                      >
                        {partner.lines[1]}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-white/50 transition-colors duration-500 group-hover:text-white/80">
                    {partner.relationship}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>

        <p className="mt-6 text-sm text-white/45">
          A selection of organizations and creative collaborators connected to our work.
        </p>
      </div>
    </section>
  )
}
