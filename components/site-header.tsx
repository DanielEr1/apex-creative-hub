"use client"

import { AnimatePresence, motion, useScroll, useSpring } from "motion/react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useCallback, useEffect, useRef, useState } from "react"
import { ArrowUpRight, Menu, X } from "lucide-react"
import { Logo } from "@/components/logo"
import { navLinks, siteConfig, whatsappLink } from "@/lib/site"
import { cn } from "@/lib/utils"

const linkClass =
  "group relative inline-flex items-center py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"

function NavLink({
  href,
  label,
  onNavigate,
  className,
}: {
  href: string
  label: string
  onNavigate?: () => void
  className?: string
}) {
  return (
    <Link href={href} onClick={onNavigate} className={cn(linkClass, className)}>
      <span
        aria-hidden="true"
        className="absolute -left-3 top-1/2 hidden size-1 -translate-y-1/2 rotate-45 bg-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100 lg:block"
      />
      {label}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-1 h-px origin-right scale-x-0 bg-primary transition-transform duration-500 ease-out group-hover:origin-left group-hover:scale-x-100"
      />
    </Link>
  )
}

export function SiteHeader() {
  const pathname = usePathname()
  const isHome = pathname === "/"
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 180, damping: 32, restDelta: 0.001 })

  const sectionHref = useCallback(
    (hash: string) => (isHome ? hash : `/${hash}`),
    [isHome],
  )

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    closeButtonRef.current?.focus()

    const menu = document.getElementById("mobile-menu")

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false)
        return
      }
      if (event.key !== "Tab" || !menu) return

      const focusable = Array.from(
        menu.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      )
      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement

      if (event.shiftKey) {
        if (active === first || !menu.contains(active)) {
          event.preventDefault()
          last.focus()
        }
      } else if (active === last || !menu.contains(active)) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener("keydown", onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [open])

  const closeMenu = useCallback(() => {
    setOpen(false)
    triggerRef.current?.focus()
  }, [])

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500",
          scrolled
            ? "border-b border-border bg-background/85 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="shell flex h-[76px] items-center justify-between gap-6 lg:h-20">
          <Logo />

          <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
            {navLinks.map((link) => (
              <NavLink key={link.href} href={sectionHref(link.href)} label={link.label} />
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href={sectionHref("#contact")}
              className="group hidden items-center gap-3 rounded-full bg-foreground py-1.5 pl-5 pr-1.5 text-sm font-medium text-background transition-colors duration-300 hover:bg-primary sm:inline-flex"
            >
              Let&apos;s Talk
              <span className="flex size-8 items-center justify-center rounded-full bg-background/15 transition-transform duration-500 ease-out group-hover:rotate-45">
                <ArrowUpRight className="size-4 text-primary transition-colors group-hover:text-background" aria-hidden="true" />
              </span>
            </Link>

            <button
              ref={triggerRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="flex size-11 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:border-primary hover:text-primary lg:hidden"
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <motion.div
          aria-hidden="true"
          style={{ scaleX: progress }}
          className={cn(
            "absolute inset-x-0 bottom-0 h-[2px] origin-left bg-primary transition-opacity duration-300",
            scrolled ? "opacity-100" : "opacity-0",
          )}
        />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-deep text-white lg:hidden"
          >
            <div className="shell flex h-[76px] shrink-0 items-center justify-between">
              <Logo variant="light" href={sectionHref("#top")} />
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeMenu}
                aria-label="Close menu"
                className="flex size-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-lavender hover:text-lavender"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="shell flex flex-1 flex-col justify-center py-10">
              <ul className="flex flex-col">
                {navLinks.map((link, index) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, y: 32 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + index * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="border-b border-white/10"
                  >
                    <Link
                      href={sectionHref(link.href)}
                      onClick={() => setOpen(false)}
                      className="group flex items-baseline justify-between gap-4 py-5"
                    >
                      <span className="display text-[clamp(2.25rem,10vw,3.5rem)] text-white transition-colors group-hover:text-lavender">
                        {link.label}
                      </span>
                      <span className="eyebrow text-lavender">0{index + 1}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.45, duration: 0.5 }}
                className="mt-10 space-y-3 text-base"
              >
                <a href={`mailto:${siteConfig.email}`} className="block text-white/80 transition-colors hover:text-white">
                  {siteConfig.email}
                </a>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-white/80 transition-colors hover:text-white"
                >
                  WhatsApp us
                </a>
                <p className="text-white/50">{siteConfig.location}</p>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
