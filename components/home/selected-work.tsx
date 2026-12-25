import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { ParallaxImage } from "@/components/motion/parallax-image"
import { MaskLine, Reveal } from "@/components/motion/reveal"
import { SectionLabel } from "@/components/section-label"
import { projects } from "@/lib/projects"
import { cn } from "@/lib/utils"

export function SelectedWork() {
  return (
    <section id="work" className="bg-background py-20 md:py-28 lg:py-36">
      <div className="shell">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <SectionLabel index="03" label="Selected work" />
          <span className="eyebrow hidden text-muted-foreground sm:block">Recent partnerships</span>
        </div>

        <div className="mt-10 grid gap-x-6 gap-y-6 lg:mt-14 lg:grid-cols-12 lg:items-end">
          <h2 className="display text-[clamp(2.4rem,6.2vw,5.8rem)] lg:col-span-8">
            <MaskLine>Work that</MaskLine>
            <MaskLine delay={0.08}>
              moves business<span className="text-primary">.</span>
            </MaskLine>
          </h2>
          <Reveal delay={0.1} className="lg:col-span-4">
            <p className="max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
              Seven recent partnerships — each one grounded in a clear business ambition and built to
              be seen, understood, and remembered.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 flex flex-col gap-16 lg:mt-20 lg:gap-28">
          {projects.map((project, index) => {
            const flipped = index % 2 === 1
            return (
              <Link
                key={project.slug}
                href={`/work/${project.slug}`}
                className="group block border-t border-border pt-8 lg:pt-10"
                aria-label={`${project.title} — ${project.category}. View case study`}
              >
                <div className="grid grid-cols-12 items-end gap-x-6 gap-y-6">
                  <div
                    className={cn(
                      "col-span-12 lg:col-span-7",
                      flipped && "lg:col-start-6 lg:row-start-1",
                    )}
                  >
                    <ParallaxImage
                      src={project.cover.src}
                      alt={project.cover.alt}
                      className={cn(
                        "w-full bg-muted transition-opacity duration-500",
                        index % 2 === 0 ? "aspect-[16/11]" : "aspect-[4/3] lg:aspect-[16/11]",
                      )}
                      imageClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      sizes="(min-width: 1024px) 56vw, 100vw"
                    />
                  </div>

                  <div
                    className={cn(
                      "col-span-12 lg:col-span-4",
                      flipped ? "lg:col-start-1 lg:row-start-1" : "lg:col-start-9",
                    )}
                  >
                    <Reveal y={22}>
                      <p className="eyebrow flex items-center gap-3 text-muted-foreground">
                        <span className="text-primary">{project.index}</span>
                        <span aria-hidden="true" className="h-px w-5 bg-border" />
                        {project.category}
                      </p>
                      <h3 className="display mt-4 text-balance text-[clamp(2rem,4.4vw,3.9rem)] text-foreground transition-colors duration-300 group-hover:text-primary">
                        {project.title}
                      </h3>
                      <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
                        {project.intro}
                      </p>

                      <ul className="mt-6 flex flex-wrap gap-2" aria-label="Services">
                        {project.services.slice(0, 3).map((service) => (
                          <li
                            key={service}
                            className="rounded-full border border-border px-3 py-1 text-sm text-muted-foreground"
                          >
                            {service}
                          </li>
                        ))}
                      </ul>

                      <span className="mt-7 inline-flex items-center gap-3 text-sm font-medium text-foreground">
                        View case study
                        <span className="flex size-9 items-center justify-center rounded-full border border-foreground/20 transition-all duration-500 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                          <ArrowUpRight className="size-4" aria-hidden="true" />
                        </span>
                      </span>
                    </Reveal>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between lg:mt-20">
          <p className="max-w-xl text-pretty font-display text-2xl font-medium uppercase leading-tight tracking-tight text-foreground sm:text-3xl">
            Your brand could be next on this list.
          </p>
          <Link
            href="#contact"
            className="group inline-flex shrink-0 items-center gap-3 self-start rounded-full bg-foreground py-2 pl-6 pr-2 text-sm font-medium text-background transition-colors duration-300 hover:bg-primary sm:self-auto"
          >
            Start a project
            <span className="flex size-9 items-center justify-center rounded-full bg-background/15 transition-transform duration-500 group-hover:rotate-45">
              <ArrowUpRight className="size-4 text-background" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  )
}
