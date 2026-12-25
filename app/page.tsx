import { About } from "@/components/home/about"
import { Contact } from "@/components/home/contact"
import { Hero } from "@/components/home/hero"
import { Marquee } from "@/components/home/marquee"
import { Partners } from "@/components/home/partners"
import { Process } from "@/components/home/process"
import { SelectedWork } from "@/components/home/selected-work"
import { Services } from "@/components/home/services"
import { WhyApex } from "@/components/home/why-apex"
import { services, siteConfig } from "@/lib/site"

export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    email: siteConfig.email,
    areaServed: "Ethiopia",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Addis Ababa",
      addressCountry: "ET",
    },
    sameAs: [siteConfig.linkedinUrl],
    knowsAbout: services.map((service) => service.title),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Hero />
      <Marquee />
      <About />
      <Services />
      <SelectedWork />
      <Partners />
      <Process />
      <WhyApex />
      <Contact />
    </>
  )
}
