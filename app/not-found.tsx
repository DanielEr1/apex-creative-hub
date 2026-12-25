import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center bg-background pb-20 pt-[140px]">
      <div className="shell">
        <p className="eyebrow text-muted-foreground">Error 404</p>
        <h1 className="display mt-6 text-[clamp(3rem,10vw,9rem)] text-foreground">
          Page not <span className="text-primary">found.</span>
        </h1>
        <p className="mt-6 max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground">
          The page you&apos;re looking for may have moved, or it never existed. Let&apos;s get you
          back to the work.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-deep"
          >
            Back to home
          </Link>
          <Link
            href="/#work"
            className="group inline-flex items-center gap-2.5 rounded-full border border-foreground/20 px-6 py-3.5 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            View our work
            <ArrowUpRight
              className="size-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  )
}
