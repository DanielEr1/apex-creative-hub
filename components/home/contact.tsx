import type { ComponentType } from "react"
import { ArrowUpRight, Mail, MapPin } from "lucide-react"
import { InquiryForm } from "@/components/inquiry-form"
import { LinkedInIcon, WhatsAppIcon } from "@/components/icons"
import { MaskLine, Reveal } from "@/components/motion/reveal"
import { SectionLabel } from "@/components/section-label"
import { siteConfig, whatsappLink } from "@/lib/site"

type Channel = {
  label: string
  value: string
  href: string
  icon: ComponentType<{ className?: string }>
  external: boolean
}

const channels: Channel[] = [
  {
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    icon: Mail,
    external: false,
  },
  {
    label: "WhatsApp",
    value: "Message the studio directly",
    href: whatsappLink,
    icon: WhatsAppIcon,
    external: true,
  },
  {
    label: "LinkedIn",
    value: "Follow our work",
    href: siteConfig.linkedinUrl,
    icon: LinkedInIcon,
    external: true,
  },
]

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-deep py-20 text-white md:py-28 lg:py-36">
      <div className="shell">
        <SectionLabel tone="light" index="07" label="Start a project" />

        <div className="mt-10 grid gap-x-8 gap-y-14 lg:mt-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="display text-[clamp(2.4rem,6vw,5.6rem)]">
              <MaskLine>Let&apos;s build</MaskLine>
              <MaskLine delay={0.07}>something</MaskLine>
              <MaskLine delay={0.14} className="text-lavender">
                meaningful.
              </MaskLine>
            </h2>

            <Reveal delay={0.12} className="mt-8 max-w-lg">
              <p className="text-pretty text-lg leading-relaxed text-white/65">
                Tell us what you&apos;re building, what&apos;s getting in the way, or where you want
                your brand to go next. We&apos;ll come back with a clear point of view — and a
                practical next step.
              </p>
            </Reveal>

            <Reveal delay={0.18} className="mt-10">
              <ul className="border-t border-white/10">
                {channels.map((channel) => {
                  const Icon = channel.icon
                  return (
                    <li key={channel.label} className="border-b border-white/10">
                      <a
                        href={channel.href}
                        {...(channel.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="group flex items-center justify-between gap-6 py-5"
                      >
                        <span className="flex min-w-0 items-center gap-4">
                          <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-lavender transition-colors duration-300 group-hover:border-lavender group-hover:bg-lavender group-hover:text-deep">
                            <Icon className="size-4" />
                          </span>
                          <span className="flex min-w-0 flex-col gap-1">
                            <span className="eyebrow text-white/45">{channel.label}</span>
                            <span className="truncate text-base text-white transition-colors duration-300 group-hover:text-lavender">
                              {channel.value}
                            </span>
                          </span>
                        </span>
                        <ArrowUpRight
                          className="size-5 shrink-0 text-white/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  )
                })}
              </ul>
            </Reveal>

            <Reveal delay={0.22} className="mt-8 flex items-start gap-3 text-sm leading-relaxed text-white/55">
              <MapPin className="mt-0.5 size-4 shrink-0 text-lavender" aria-hidden="true" />
              <span>
                {siteConfig.location} — working with clients locally and internationally.
              </span>
            </Reveal>
          </div>

          <Reveal delay={0.1} y={32} className="lg:col-span-6 lg:col-start-7">
            <InquiryForm />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
