import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { ParallaxImage } from "@/components/motion/parallax-image"
import { MaskLine, Reveal } from "@/components/motion/reveal"
import { SectionLabel } from "@/components/section-label"
import { getNextProject, getProject, projects } from "@/lib/projects"
import { cn } from "@/lib/utils"

type CaseStudyProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: CaseStudyProps): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)

  if (!project) {
    return { title: "Case study not found" }
  }

  const title = `${project.title} — ${project.tagline}`

  return {
    title,
    description: project.intro,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      type: "article",
      title,
      description: project.intro,
      url: `/work/${project.slug}`,
      images: [{ url: project.cover.src, alt: project.cover.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.intro,
      images: [project.cover.src],
    },
  }
}

function StoryBlock({ label, text }: { label: string; text: string }) {
  return (
    <Reveal y={20}>
      <div className="border-t border-border pt-6">
        <h2 className="eyebrow text-primary">{label}</h2>
        <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">{text}</p>
      </div>
    </Reveal>
  )
}

export default async function CaseStudyPage({ params }: CaseStudyProps) {
  const { slug } = await params
  const project = getProject(slug)

  if (!project) notFound()

  const nextProject = getNextProject(project.slug)

  const meta = [
    { label: "Client", value: project.client },
    { label: "Sector", value: project.sector },
    { label: "Discipline", value: project.category },
  ]

  return (
    <article className="bg-background pb-20 pt-[104px] lg:pb-28 lg:pt-[132px]">
      <div className="shell">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <Link href="/" className="transition-colors hover:text-foreground">
            Home
          </Link>
          <span aria-hidden="true" className="text-border">
            /
          </span>
          <Link href="/#work" className="transition-colors hover:text-foreground">
            Work
          </Link>
          <span aria-hidden="true" className="text-border">
            /
          </span>
          <span className="text-foreground" aria-current="page">
            {project.title}
          </span>
        </nav>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <SectionLabel index={project.index} label={`Case study — ${project.tagline}`} />
          <span className="eyebrow hidden text-muted-foreground sm:block">{project.sector}</span>
        </div>

        <h1 className="display mt-7 text-[clamp(2.5rem,7.4vw,7.25rem)]">
          <MaskLine>{project.title}</MaskLine>
        </h1>

        <div className="mt-8 grid gap-x-6 gap-y-8 lg:grid-cols-12 lg:items-end">
          <Reveal delay={0.08} className="lg:col-span-7">
            <p className="max-w-2xl text-pretty text-xl leading-relaxed text-muted-foreground md:text-2xl">
              {project.intro}
            </p>
          </Reveal>
          <Reveal delay={0.14} className="lg:col-span-5">
            <ul className="flex flex-wrap gap-2 lg:justify-end" aria-label="Services">
              {project.services.map((service) => (
                <li
                  key={service}
                  className="rounded-full border border-border px-3.5 py-1.5 text-sm text-muted-foreground"
                >
                  {service}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <dl className="mt-10 grid gap-x-6 gap-y-6 border-t border-border pt-6 sm:grid-cols-3 lg:mt-12">
          {meta.map((item) => (
            <div key={item.label}>
              <dt className="eyebrow text-muted-foreground">{item.label}</dt>
              <dd className="mt-2 text-base font-medium text-foreground">{item.value}</dd>
            </div>
          ))}
        </dl>

        <Reveal y={36} className="mt-8 lg:mt-10">
          <ParallaxImage
            src={project.hero.src}
            alt={project.hero.alt}
            priority
            className="aspect-[4/3] w-full sm:aspect-[16/9]"
            sizes="100vw"
          />
        </Reveal>

        <section className="mt-16 grid gap-x-6 gap-y-12 lg:mt-24 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionLabel index="01" label="The brief" />
              <p className="mt-6 text-balance font-display text-[clamp(1.6rem,2.8vw,2.5rem)] font-medium uppercase leading-[1.05] tracking-tight text-foreground">
                {project.category} for the {project.sector.toLowerCase()} sector — built around a
                clear business ambition.
              </p>
            </div>
          </div>

          <div className="space-y-10 lg:col-span-6 lg:col-start-7">
            <StoryBlock label="The challenge" text={project.challenge} />
            <StoryBlock label="Our approach" text={project.approach} />
            <StoryBlock label="The outcome" text={project.outcome} />
          </div>
        </section>

        <Reveal y={28} className="mt-16 lg:mt-24">
          <div className="bg-deep p-7 text-white sm:p-10 lg:p-14">
            <p className="eyebrow text-lavender">Creative direction</p>
            <p className="mt-5 max-w-4xl text-balance font-display text-[clamp(1.6rem,3.2vw,2.8rem)] font-medium uppercase leading-[1.08] tracking-tight">
              {project.direction}
            </p>
          </div>
        </Reveal>

        <section className="mt-16 lg:mt-24" aria-label="Project gallery">
          <div className="grid gap-x-6 gap-y-10 lg:grid-cols-12">
            {project.gallery.map((image, index) => (
              <figure
                key={image.src}
                className={cn(
                  index === 0 ? "lg:col-span-7" : "lg:col-span-4 lg:col-start-9 lg:mt-28",
                )}
              >
                <ParallaxImage
                  src={image.src}
                  alt={image.alt}
                  className="aspect-[4/3] w-full"
                  sizes={index === 0 ? "(min-width: 1024px) 56vw, 100vw" : "(min-width: 1024px) 32vw, 100vw"}
                />
                <figcaption className="mt-3 flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
                  <span className="font-display text-sm font-medium text-primary">
                    0{index + 2}
                  </span>
                  {image.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="mt-16 grid gap-x-6 gap-y-8 border-t border-border pt-8 lg:mt-24 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel index="02" label="Scope" />
            <h2 className="display mt-5 text-[clamp(2rem,3.6vw,3.25rem)]">What we delivered</h2>
          </div>
          <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {project.deliverables.map((deliverable, index) => (
              <li
                key={deliverable}
                className="flex items-baseline justify-between gap-4 border-b border-border pb-3 text-base text-foreground"
              >
                <span>{deliverable}</span>
                <span className="font-display text-sm font-medium text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16 border-t border-border pt-8 lg:mt-24">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <SectionLabel index="Next" label="Project" />
            <Link
              href="/#work"
              className="eyebrow inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              All work
            </Link>
          </div>

          <Link href={`/work/${nextProject.slug}`} className="group mt-8 grid items-end gap-x-6 gap-y-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="eyebrow text-muted-foreground">
                <span className="text-primary">{nextProject.index}</span> — {nextProject.category}
              </p>
              <h2 className="display mt-4 text-balance text-[clamp(2.25rem,4.8vw,4.4rem)] text-foreground transition-colors duration-300 group-hover:text-primary">
                {nextProject.title}
              </h2>
              <p className="mt-4 max-w-md text-pretty text-base leading-relaxed text-muted-foreground">
                {nextProject.intro}
              </p>
              <span className="mt-7 inline-flex items-center gap-3 text-sm font-medium text-foreground">
                View case study
                <span className="flex size-9 items-center justify-center rounded-full border border-foreground/20 transition-all duration-500 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </span>
              </span>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <ParallaxImage
                src={nextProject.cover.src}
                alt={nextProject.cover.alt}
                className="aspect-[16/10] w-full"
                imageClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
          </Link>
        </section>
      </div>
    </article>
  )
}
