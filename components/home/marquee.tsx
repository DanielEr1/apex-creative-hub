const items = [
  "Brand Identity",
  "Graphic Design",
  "Commercial Video",
  "AI Marketing",
  "Web Development",
  "Art Direction",
]

function MarqueeGroup({ hidden }: { hidden: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <span key={item} className="flex shrink-0 items-center">
          <span className="display px-5 text-[clamp(1.15rem,2.5vw,2rem)] text-primary-foreground sm:px-7">
            {item}
          </span>
          <span aria-hidden="true" className="inline-block size-1.5 rotate-45 bg-primary-foreground/70" />
        </span>
      ))}
    </div>
  )
}

export function Marquee() {
  return (
    <div className="relative overflow-hidden border-y border-primary/20 bg-primary py-4 md:py-6">
      <div className="marquee-track flex w-max">
        <MarqueeGroup hidden={false} />
        <MarqueeGroup hidden />
      </div>
    </div>
  )
}
