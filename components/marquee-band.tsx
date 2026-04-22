interface MarqueeBandProps {
  text: string
  variant?: "primary" | "secondary" | "accent"
  speed?: "slow" | "normal" | "fast"
  direction?: "ltr" | "rtl"
}

export function MarqueeBand({
  text,
  variant = "primary",
  speed = "normal",
  direction = "ltr",
}: MarqueeBandProps) {
  const variantClasses = {
    primary: "bg-primary text-primary-foreground",
    secondary: "bg-secondary text-secondary-foreground",
    accent: "bg-accent text-accent-foreground",
  }

  const speedSeconds = {
    slow: "30s",
    normal: "22s",
    fast: "14s",
  }

  return (
    <div className={`overflow-hidden py-4 md:py-6 ${variantClasses[variant]}`}>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>

      <div
        className="flex whitespace-nowrap"
        style={{
          width: "max-content",
          animationName: "marquee",
          animationDuration: speedSeconds[speed],
          animationTimingFunction: "linear",
          animationIterationCount: "infinite",
          animationDirection: direction === "rtl" ? "reverse" : "normal",
        }}
      >
        {[...Array(2)].map((_, repeatIndex) => (
          <div key={repeatIndex} className="flex gap-8 md:gap-16 items-center pr-8 md:pr-16">
            {[...Array(2)].map((_, chunkIndex) => (
              <div key={`${repeatIndex}-${chunkIndex}`} className="flex gap-8 md:gap-16 items-center">
                <span className="font-display text-2xl md:text-4xl lg:text-5xl tracking-tight">{text}</span>
                <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-current/70 flex-shrink-0" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
