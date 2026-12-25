"use client"

import Image from "next/image"
import Link from "next/link"
import { AnimatePresence, motion } from "motion/react"
import { useState } from "react"
import { Plus } from "lucide-react"
import { MaskLine, Reveal } from "@/components/motion/reveal"
import { SectionLabel } from "@/components/section-label"
import { services } from "@/lib/site"
import { cn } from "@/lib/utils"

export function Services() {
  const [activeId, setActiveId] = useState<string | null>(services[0].id)

  return (
    <section id="services" className="border-y border-border bg-surface py-20 md:py-28 lg:py-36">
      <div className="shell">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <SectionLabel index="02" label="Services" />
          <span className="eyebrow hidden text-muted-foreground sm:block">What we do</span>
        </div>

        <div className="mt-10 grid gap-x-6 gap-y-6 lg:mt-14 lg:grid-cols-12 lg:items-end">
          <h2 className="display text-[clamp(2.5rem,6.4vw,6rem)] lg:col-span-7">
            <MaskLine>What we do</MaskLine>
          </h2>
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <p className="max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
              Five disciplines, one integrated team. Select a service to see how we approach it and what
              you can expect.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 lg:mt-16">
          {services.map((service) => {
            const isActive = activeId === service.id
            const panelId = `service-panel-${service.id}`
            const triggerId = `service-trigger-${service.id}`

            return (
              <div key={service.id} className="border-t border-border last:border-b">
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isActive}
                    aria-controls={panelId}
                    onClick={() => setActiveId(isActive ? null : service.id)}
                    onMouseEnter={() => {
                      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
                        setActiveId(service.id)
                      }
                    }}
                    className="group grid w-full grid-cols-12 items-center gap-x-3 gap-y-1 py-6 text-left md:gap-x-4 md:py-8"
                  >
                    <span
                      className={cn(
                        "col-span-2 font-display text-sm font-medium transition-colors sm:col-span-1",
                        isActive ? "text-primary" : "text-muted-foreground",
                      )}
                    >
                      {service.number}
                    </span>
                    <span
                      className={cn(
                        "display col-span-9 text-[clamp(1.35rem,4.2vw,3.4rem)] transition-colors duration-300 sm:col-span-10",
                        isActive ? "text-primary" : "text-foreground",
                      )}
                    >
                      {service.title}
                    </span>
                    <span className="col-span-1 justify-self-end">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "flex size-8 items-center justify-center rounded-full border transition-all duration-500 md:size-11",
                          isActive
                            ? "rotate-45 border-primary bg-primary text-primary-foreground"
                            : "border-border text-foreground group-hover:border-primary group-hover:text-primary",
                        )}
                      >
                        <Plus className="size-4" />
                      </span>
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      key={panelId}
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-12 gap-x-6 gap-y-6 pb-8 md:pb-10">
                        <div className="col-span-12 sm:col-span-5 sm:col-start-2 lg:col-span-5">
                          <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                            <Image
                              src={service.image.src}
                              alt={service.image.alt}
                              fill
                              sizes="(min-width: 1024px) 38vw, 90vw"
                              className="object-cover"
                            />
                          </div>
                        </div>
                        <div className="col-span-12 sm:col-span-7 lg:col-span-5 lg:col-start-7">
                          <p className="text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
                            {service.summary}
                          </p>
                          <p className="eyebrow mt-6 text-muted-foreground">Deliverables</p>
                          <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                            {service.deliverables.map((item) => (
                              <li key={item} className="flex items-start gap-2.5 text-base text-foreground">
                                <span
                                  aria-hidden="true"
                                  className="mt-2 inline-block size-1.5 shrink-0 rotate-45 bg-primary"
                                />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>

        <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground">
          Need something that combines several of these? That&apos;s usually where the best work
          happens.{" "}
          <Link
            href="#contact"
            className="font-medium text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary"
          >
            Tell us what you&apos;re planning
          </Link>
          .
        </p>
      </div>
    </section>
  )
}
