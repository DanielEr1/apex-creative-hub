import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { MaskLine, Reveal } from "@/components/motion/reveal"
import { SectionLabel } from "@/components/section-label"
import { benefits } from "@/lib/site"

export function WhyApex() {
  return (
    <section id="why" className="bg-background py-20 md:py-28 lg:py-36">
      <div className="shell">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <SectionLabel index="06" label="Why Apex" />
          <span className="eyebrow hidden text-muted-foreground sm:block">Five reasons to work with us</span>
        </div>

        <div className="mt-10 grid gap-x-6 gap-y-14 lg:mt-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="lg:sticky lg:top-28">
              <h2 className="display text-[clamp(2.35rem,5.2vw,5rem)]">
                <MaskLine>Design is not</MaskLine>
                <MaskLine delay={0.06}>just how it</MaskLine>
                <MaskLine delay={0.12}>looks.</MaskLine>
                <MaskLine delay={0.2} className="text-primary">
                  It&apos;s how it works.
                </MaskLine>
              </h2>

              <Reveal delay={0.15} className="mt-8 max-w-lg">
                <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
                  Good design earns attention. Great design earns trust. We bring strategic thinking
                  and disciplined craft to every engagement — so the work doesn&apos;t just look right,
                  it performs.
                </p>
                <Link
                  href="#contact"
                  className="group mt-8 inline-flex items-center gap-3 rounded-full bg-foreground py-2 pl-6 pr-2 text-sm font-medium text-background transition-colors duration-300 hover:bg-primary"
                >
                  Start a conversation
                  <span className="flex size-9 items-center justify-center rounded-full bg-background/15 transition-transform duration-500 group-hover:rotate-45">
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            </div>
          </div>

          <ul className="lg:col-span-4 lg:col-start-9">
            {benefits.map((benefit, index) => (
              <li key={benefit.number} className="border-t border-border last:border-b">
                <Reveal delay={index * 0.05} y={18}>
                  <div className="group py-7">
                    <div className="flex items-baseline gap-4">
                      <span className="font-display text-sm font-medium text-primary">{benefit.number}</span>
                      <h3 className="font-display text-2xl font-medium tracking-tight text-foreground transition-colors duration-300 group-hover:text-primary sm:text-[1.65rem]">
                        {benefit.title}
                      </h3>
                    </div>
                    <p className="mt-3 pl-8 text-pretty text-base leading-relaxed text-muted-foreground">
                      {benefit.description}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
