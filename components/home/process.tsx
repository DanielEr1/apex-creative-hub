"use client"

import { AnimatePresence, motion } from "motion/react"
import { useRef, useState, type KeyboardEvent } from "react"
import { ArrowRight } from "lucide-react"
import { MaskLine, Reveal } from "@/components/motion/reveal"
import { SectionLabel } from "@/components/section-label"
import { processStages } from "@/lib/site"
import { cn } from "@/lib/utils"

export function Process() {
  const [active, setActive] = useState(0)
  const tabsRef = useRef<Array<HTMLButtonElement | null>>([])
  const stage = processStages[active]

  const onTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = processStages.length - 1
    let next: number | null = null

    if (event.key === "ArrowRight") next = active === last ? 0 : active + 1
    else if (event.key === "ArrowLeft") next = active === 0 ? last : active - 1
    else if (event.key === "Home") next = 0
    else if (event.key === "End") next = last

    if (next !== null) {
      event.preventDefault()
      setActive(next)
      tabsRef.current[next]?.focus()
    }
  }

  return (
    <section id="process" className="border-y border-border bg-surface py-20 md:py-28 lg:py-36">
      <div className="shell">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <SectionLabel index="05" label="The creative process" />
          <span className="eyebrow hidden text-muted-foreground sm:block">From first idea to final delivery</span>
        </div>

        <div className="mt-10 grid gap-x-6 gap-y-6 lg:mt-14 lg:grid-cols-12 lg:items-end">
          <h2 className="display text-[clamp(2.4rem,6.2vw,5.8rem)] lg:col-span-7">
            <MaskLine>How we work</MaskLine>
          </h2>
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <p className="max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
              A clear, collaborative path from first conversation to launch — so you always know where
              the project stands and where it&apos;s heading.
            </p>
          </Reveal>
        </div>

        <div
          role="tablist"
          aria-label="Creative process stages"
          onKeyDown={onTabKeyDown}
          className="mt-12 grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-4 md:gap-x-6 lg:mt-16"
        >
          {processStages.map((item, index) => {
            const isActive = index === active
            return (
              <button
                key={item.id}
                ref={(element) => {
                  tabsRef.current[index] = element
                }}
                id={`process-tab-${item.id}`}
                role="tab"
                type="button"
                aria-selected={isActive}
                aria-controls={`process-panel-${item.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActive(index)}
                className="group relative block pt-6 text-left"
              >
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-border" />
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute left-0 top-0 h-[3px] bg-primary transition-all duration-500 ease-out",
                    isActive ? "w-full" : "w-0 group-hover:w-1/3",
                  )}
                />
                <span className="flex items-baseline gap-3">
                  <span
                    className={cn(
                      "font-display text-sm font-medium transition-colors",
                      isActive ? "text-primary" : "text-muted-foreground",
                    )}
                  >
                    {item.number}
                  </span>
                  <span
                    className={cn(
                      "font-display text-xl font-medium uppercase tracking-tight transition-colors duration-300 sm:text-2xl",
                      isActive ? "text-foreground" : "text-muted-foreground group-hover:text-foreground",
                    )}
                  >
                    {item.title}
                  </span>
                </span>
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={stage.id}
            id={`process-panel-${stage.id}`}
            role="tabpanel"
            aria-labelledby={`process-tab-${stage.id}`}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 border border-border bg-background p-6 sm:p-10 lg:mt-10 lg:p-14"
          >
            <div className="grid grid-cols-12 gap-x-6 gap-y-8">
              <div className="col-span-12 lg:col-span-5">
                <p
                  aria-hidden="true"
                  className="display text-[clamp(4rem,10vw,8.5rem)] leading-[0.8] text-primary/20"
                >
                  {stage.number}
                </p>
                <h3 className="display mt-5 text-[clamp(2.25rem,4.6vw,3.9rem)] text-foreground">
                  {stage.title}
                </h3>
              </div>

              <div className="col-span-12 lg:col-span-6 lg:col-start-7">
                <p className="text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
                  {stage.summary}
                </p>

                <p className="eyebrow mt-8 text-muted-foreground">At this stage</p>
                <ul className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                  {stage.deliverables.map((deliverable) => (
                    <li key={deliverable} className="flex items-start gap-2.5 text-base text-foreground">
                      <span
                        aria-hidden="true"
                        className="mt-2 inline-block size-1.5 shrink-0 rotate-45 bg-primary"
                      />
                      {deliverable}
                    </li>
                  ))}
                </ul>

                <div className="mt-10 flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={() => setActive((active + 1) % processStages.length)}
                    className="group inline-flex items-center gap-3 rounded-full border border-foreground/20 px-5 py-2.5 text-sm font-medium text-foreground transition-colors duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground"
                  >
                    {active === processStages.length - 1 ? "Back to start" : "Next stage"}
                    <ArrowRight
                      className="size-4 transition-transform duration-500 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                  <span className="eyebrow text-muted-foreground">
                    {active + 1} / {processStages.length}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
