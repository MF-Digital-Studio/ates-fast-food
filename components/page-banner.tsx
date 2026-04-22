import { ScrollReveal } from "@/components/scroll-reveal"

interface PageBannerProps {
  eyebrow: string
  title: string
  subtitle?: string
  dark?: boolean
}

export function PageBanner({ eyebrow, title, subtitle, dark = true }: PageBannerProps) {
  return (
    <section
      className={`pt-32 pb-16 md:pt-40 md:pb-20 border-b border-border noise overflow-hidden ${dark ? "bg-foreground" : "bg-muted"}`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <ScrollReveal direction="left">
          <div className="flex items-center gap-3 mb-8">
            <div className={`w-8 h-px ${dark ? "bg-secondary" : "bg-primary"}`} />
            <span className={`text-[10px] font-bold tracking-[0.25em] uppercase ${dark ? "text-secondary" : "text-primary"}`}>
              {eyebrow}
            </span>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={80}>
          <h1
            className={`font-display text-5xl md:text-7xl xl:text-8xl leading-[0.95] text-balance tracking-tight ${dark ? "text-background" : "text-foreground"}`}
          >
            {title}
          </h1>
        </ScrollReveal>

        {subtitle && (
          <ScrollReveal direction="up" delay={150}>
            <p className={`mt-6 text-lg leading-relaxed max-w-2xl ${dark ? "text-background/55" : "text-muted-foreground"}`}>
              {subtitle}
            </p>
          </ScrollReveal>
        )}
      </div>
    </section>
  )
}
