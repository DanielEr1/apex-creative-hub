"use client"

import Image from "next/image"
import Link from "next/link"
import { motion, useReducedMotion } from "motion/react"
import { useEffect, useRef } from "react"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import { AsteriskMark } from "@/components/icons"

const EASE = [0.16, 1, 0.3, 1] as const

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.08 },
  },
}

const rise = {
  hidden: { y: "112%" },
  show: { y: "0%", transition: { duration: 1.1, ease: EASE } },
}

const fade = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
}

export function Hero() {
  const rootRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let ctx: { revert: () => void } | undefined
    let cancelled = false

    const setup = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ])
      if (cancelled || !rootRef.current) return

      gsap.registerPlugin(ScrollTrigger)

      ctx = gsap.context(() => {
        const trigger = {
          trigger: rootRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        }

        gsap.to(".hero-word-fill", {
          backgroundPositionY: "86%",
          ease: "none",
          scrollTrigger: trigger,
        })
        gsap.to(".hero-visual-main", {
          yPercent: -7,
          ease: "none",
          scrollTrigger: trigger,
        })
        gsap.to(".hero-float-card", {
          yPercent: -22,
          ease: "none",
          scrollTrigger: trigger,
        })
        gsap.to(".hero-visual-badge", {
          yPercent: 38,
          ease: "none",
          scrollTrigger: trigger,
        })
      }, rootRef.current)
    }

    setup()

    return () => {
      cancelled = true
      ctx?.revert()
    }
  }, [])

  return (
    <section
      id="top"
      ref={rootRef}
      className="relative overflow-hidden bg-background pt-[104px] lg:flex lg:min-h-[100svh] lg:flex-col lg:pt-[128px]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
        <div className="shell h-full">
          <div className="grid h-full grid-cols-12 gap-6">
            {Array.from({ length: 12 }).map((_, index) => (
              <div key={index} className="border-l border-border/70 last:border-r" />
            ))}
          </div>
        </div>
      </div>

      <div className="shell relative z-10 flex flex-1 flex-col">
        <motion.div
          variants={container}
          initial={reduceMotion ? false : "hidden"}
          animate="show"
          className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-border pb-5"
        >
          <motion.p variants={fade} className="eyebrow text-muted-foreground">
            Independent Creative Studio
            <span className="mx-2 hidden text-border sm:inline">/</span>
            <span className="block text-foreground sm:inline">Addis Ababa, Ethiopia</span>
          </motion.p>
          <motion.p variants={fade} className="eyebrow inline-flex items-center gap-2 text-foreground">
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            Available for new projects
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-12 gap-x-6 gap-y-12 pt-8 lg:flex-1 lg:pt-12">
          <div className="col-span-12 lg:col-span-8">
            <motion.h1
              variants={container}
              initial={reduceMotion ? false : "hidden"}
              animate="show"
              className="display text-[clamp(3.35rem,11.4vw,10.5rem)]"
            >
              <span className="-mb-[0.06em] block overflow-hidden pb-[0.06em]">
                <motion.span variants={rise} className="block">
                  We Make
                </motion.span>
              </span>
              <span className="-mb-[0.08em] block overflow-hidden pb-[0.08em]">
                <motion.span variants={rise} className="hero-word-fill block">
                  Ideas
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.04em]">
                <motion.span variants={rise} className="block lg:pl-[10%]">
                  Matter<span className="text-primary">.</span>
                </motion.span>
              </span>
            </motion.h1>

            <motion.div
              variants={container}
              initial={reduceMotion ? false : "hidden"}
              animate="show"
              className="mt-8 grid gap-8 sm:mt-10 md:grid-cols-12 md:items-end"
            >
              <motion.p
                variants={fade}
                className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground md:col-span-6 lg:text-xl"
              >
                We are a creative and branding studio shaping identities, campaigns, and digital
                experiences for ambitious organizations across Ethiopia and beyond.
              </motion.p>
              <motion.div
                variants={fade}
                className="flex flex-wrap items-center gap-3 md:col-span-6"
              >
                <Link
                  href="#work"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-colors duration-300 hover:bg-deep"
                >
                  View Our Work
                  <ArrowDown
                    className="size-4 transition-transform duration-500 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="#contact"
                  className="group inline-flex items-center gap-2.5 rounded-full border border-foreground/20 px-6 py-3.5 text-sm font-medium text-foreground transition-colors duration-300 hover:border-primary hover:text-primary"
                >
                  Start a Project
                  <ArrowUpRight
                    className="size-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </motion.div>
            </motion.div>
          </div>

          <motion.div
            variants={container}
            initial={reduceMotion ? false : "hidden"}
            animate="show"
            className="col-span-12 lg:col-span-4"
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, scale: 1.04 },
                show: { opacity: 1, scale: 1, transition: { duration: 1.2, delay: 0.35, ease: EASE } },
              }}
              className="relative mx-auto w-full max-w-[400px] lg:mx-0 lg:ml-auto lg:max-w-none"
            >
              <div className="relative ml-auto w-[84%]">
                <div className="hero-visual-main relative aspect-[4/5] overflow-hidden bg-muted">
                  <Image
                    src="/studio-hero.webp"
                    alt="Apex studio desk with brand print materials, colour swatches, and a laptop showing a typographic layout"
                    fill
                    loading="eager"
                    fetchPriority="high"
                    sizes="(min-width: 1024px) 28vw, (min-width: 640px) 42vw, 72vw"
                    className="object-cover"
                  />
                </div>
                <p className="mt-3 flex items-center justify-between gap-4 text-sm text-muted-foreground">
                  <span>Inside the studio</span>
                  <span className="eyebrow text-[11px]">A—01</span>
                </p>
              </div>

              <div className="hero-float-card absolute bottom-16 left-0 w-[45%] border-[6px] border-background bg-background shadow-[0_28px_60px_-24px_rgba(22,23,32,0.45)]">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src="/work/shalom-cover.webp"
                    alt="Shalom Counseling branded notebook and pen"
                    fill
                    sizes="(min-width: 1024px) 13vw, 34vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="hero-visual-badge absolute -top-6 right-0 z-10 flex size-24 items-center justify-center rounded-full bg-deep text-white lg:size-32">
                <svg viewBox="0 0 120 120" className="badge-spin size-full" aria-hidden="true">
                  <defs>
                    <path
                      id="hero-badge-path"
                      d="M 60,60 m -45,0 a 45,45 0 1,1 90,0 a 45,45 0 1,1 -90,0"
                    />
                  </defs>
                  <text
                    fill="currentColor"
                    fontSize="9.6"
                    fontWeight="500"
                    letterSpacing="1.2"
                    style={{ textTransform: "uppercase" }}
                  >
                    <textPath href="#hero-badge-path" startOffset="0%">
                      Ideas That Matter · Apex Studio ·
                    </textPath>
                  </text>
                </svg>
                <AsteriskMark className="absolute size-6 text-lavender lg:size-8" />
              </div>
            </motion.div>
          </motion.div>
        </div>

        <div className="mt-12 flex items-center justify-between gap-6 border-t border-border pt-6 lg:mt-auto lg:pt-5">
          <Link
            href="#about"
            className="eyebrow group inline-flex items-center gap-4 text-muted-foreground transition-colors hover:text-foreground"
          >
            <span className="relative flex h-10 w-px justify-center overflow-hidden bg-border" aria-hidden="true">
              <span className="scroll-cue-line h-full w-px bg-primary" />
            </span>
            Scroll to explore
          </Link>
          <p className="hidden text-sm text-muted-foreground md:block">
            Brand identity · Graphic design · Motion · AI marketing · Web
          </p>
        </div>
      </div>
    </section>
  )
}
