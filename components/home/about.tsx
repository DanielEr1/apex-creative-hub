import Image from "next/image"
import { AsteriskMark } from "@/components/icons"
import { MaskLine, Reveal } from "@/components/motion/reveal"
import { SectionLabel } from "@/components/section-label"

const capabilities = [
  {
    number: "01",
    title: "Creative strategy",
    description: "Positioning, narrative, and creative direction grounded in business goals.",
  },
  {
    number: "02",
    title: "Brand development",
    description: "Identity systems built to be recognised, remembered, and grow with you.",
  },
  {
    number: "03",
    title: "Digital experiences",
    description: "Websites and products designed for clarity, speed, and conversion.",
  },
  {
    number: "04",
    title: "Visual communication",
    description: "Campaigns, print, and motion that carry one clear idea everywhere.",
  },
  {
    number: "05",
    title: "Business-focused creativity",
    description: "Ideas measured by the outcomes they create, not just the way they look.",
  },
]

export function About() {
  return (
    <section id="about" className="bg-background py-20 md:py-28 lg:py-36">
      <div className="shell">
        <div className="flex items-center justify-between gap-6">
          <SectionLabel index="01" label="About the studio" />
          <span className="eyebrow hidden text-muted-foreground sm:block">Independent by design</span>
        </div>

        <div className="mt-10 grid gap-x-6 gap-y-14 lg:mt-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="display text-[clamp(2.35rem,6vw,5.5rem)]">
              <MaskLine>Creative thinking.</MaskLine>
              <MaskLine delay={0.08} className="text-primary">
                Strategic execution.
              </MaskLine>
            </h2>

            <div className="mt-8 max-w-2xl space-y-5 text-pretty text-lg leading-relaxed text-muted-foreground">
              <p>
                Apex is an independent creative studio based in Addis Ababa. We partner with founders,
                institutions, and growing companies to clarify what they stand for, shape how they are
                seen, and design the experiences that carry their ideas into the world.
              </p>
              <p>
                Our work sits at the intersection of strategy, craft, and technology. Every identity,
                campaign, and digital product we make is measured by one standard:{" "}
                <span className="font-medium text-foreground">does it move the business forward?</span>
              </p>
            </div>

            <ul className="mt-12 border-t border-border">
              {capabilities.map((item, index) => (
                <li key={item.number} className="border-b border-border">
                  <Reveal delay={index * 0.04} y={16}>
                    <div className="group grid grid-cols-12 items-baseline gap-x-4 gap-y-1 py-5">
                      <span className="col-span-2 font-display text-sm font-medium text-primary sm:col-span-1">
                        {item.number}
                      </span>
                      <h3 className="col-span-10 font-display text-xl font-medium tracking-tight text-foreground transition-colors duration-300 group-hover:text-primary sm:col-span-5 sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="col-span-12 pl-0 text-base leading-relaxed text-muted-foreground sm:col-span-6">
                        {item.description}
                      </p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <div className="lg:sticky lg:top-28">
              <Reveal y={36}>
                <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                  <Image
                    src="/studio-about.webp"
                    alt="Two designers reviewing oversized brand posters pinned to a studio wall"
                    fill
                    sizes="(min-width: 1024px) 32vw, 100vw"
                    className="object-cover"
                  />
                  <span className="eyebrow absolute left-4 top-4 bg-background/90 px-3 py-1.5 text-foreground">
                    In practice
                  </span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  Reviewing print work in the studio — where strategy, design, and production meet.
                </p>
              </Reveal>

              <Reveal delay={0.1} y={28}>
                <div className="mt-8 bg-deep p-7 text-white">
                  <AsteriskMark className="size-7 text-lavender" />
                  <p className="mt-6 text-balance font-display text-2xl font-medium uppercase leading-[1.05] tracking-tight">
                    Independent by design.
                    <br />
                    <span className="text-lavender">Strategic by nature.</span>
                  </p>
                  <p className="mt-4 text-base leading-relaxed text-white/65">
                    No layers, no hand-offs. You work directly with the people making the work.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
