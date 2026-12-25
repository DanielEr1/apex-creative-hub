import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { BackToTop } from "@/components/back-to-top"
import { LinkedInIcon, WhatsAppIcon } from "@/components/icons"
import { Logo } from "@/components/logo"
import { navLinks, services, siteConfig, whatsappLink } from "@/lib/site"

const footerLinkClass =
  "inline-flex items-center gap-2 text-base text-white/65 transition-colors duration-300 hover:text-white"

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden bg-deep text-white">
      <div className="shell pt-20 lg:pt-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Logo variant="light" />
            <p className="mt-7 max-w-sm text-base leading-relaxed text-white/65">
              Independent creative and branding studio based in Addis Ababa, building brands and digital
              experiences that move businesses forward.
            </p>
            <p className="eyebrow mt-7 text-lavender">{siteConfig.location}</p>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:col-span-7">
            <nav aria-label="Footer navigation">
              <h2 className="eyebrow text-white/40">Navigate</h2>
              <ul className="mt-5 space-y-3">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={`/${link.href}`} className={footerLinkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Services">
              <h2 className="eyebrow text-white/40">Services</h2>
              <ul className="mt-5 space-y-3">
                {services.map((service) => (
                  <li key={service.id}>
                    <Link href="/#services" className={`${footerLinkClass} text-left`}>
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="col-span-2 sm:col-span-1">
              <h2 className="eyebrow text-white/40">Connect</h2>
              <ul className="mt-5 space-y-3">
                <li>
                  <a href={`mailto:${siteConfig.email}`} className={footerLinkClass}>
                    Email
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={footerLinkClass}
                  >
                    <WhatsAppIcon className="size-4" />
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={footerLinkClass}
                  >
                    <LinkedInIcon className="size-4" />
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div aria-hidden="true" className="mt-16 select-none overflow-hidden lg:mt-24">
          <p className="display whitespace-nowrap text-[clamp(5.5rem,21.5vw,20rem)] leading-[0.78] tracking-[-0.05em] text-white">
            Apex<span className="text-primary">.</span>
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-6 border-t border-white/10 py-8 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-white/50">
            © {year} Apex Creative Agency. All rights reserved.
          </p>
          <BackToTop />
        </div>
      </div>
    </footer>
  )
}
