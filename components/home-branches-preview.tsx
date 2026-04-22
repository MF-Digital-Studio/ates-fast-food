import Link from "next/link"
import { BRANCHES } from "@/components/branches"
import { ScrollReveal } from "@/components/scroll-reveal"

const PREVIEW = BRANCHES.slice(0, 4)

export function HomeBranchesPreview() {
  return (
    <section className="bg-background py-24 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <ScrollReveal direction="left">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-px bg-primary" />
                <span className="text-[10px] font-black tracking-[0.3em] uppercase text-primary">
                  Şubelerimiz
                </span>
              </div>
              <h2 className="font-display text-5xl md:text-6xl xl:text-7xl text-foreground leading-tight tracking-tight">
                Size en yakın
                <br />
                <span className="text-primary">ATEŞ.</span>
              </h2>
            </div>
            <Link
              href="/subeler"
              className="self-start md:self-end inline-flex items-center gap-2.5 px-7 py-4 bg-primary text-primary-foreground text-sm font-black tracking-[0.08em] uppercase hover:bg-primary/90 transition-all hover:shadow-lg shrink-0"
            >
              Tüm Şubeler
              <span aria-hidden>→</span>
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PREVIEW.map((b, i) => (
            <ScrollReveal key={b.id} direction={i % 2 === 0 ? "left" : "right"} delay={i * 70}>
              <div className="group relative p-6 md:p-8 border-2 border-border hover:border-primary hover:bg-primary/5 transition-all h-full">
                <div className="absolute -top-4 -left-4 w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center border-2 border-primary/30 group-hover:border-primary group-hover:bg-primary/20 transition-all">
                  <span className="font-display text-2xl text-primary opacity-50 group-hover:opacity-100 transition-opacity">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="pt-2">
                  <p className="font-display text-2xl md:text-3xl text-foreground mb-2 group-hover:text-primary transition-colors">
                    {b.name}
                  </p>

                  <div className="inline-block mb-4 px-3 py-1 bg-primary/10 border border-primary/30 rounded-full">
                    <p className="text-xs font-black tracking-[0.15em] uppercase text-primary">{b.city}</p>
                  </div>

                  <p className="text-sm text-foreground/70 mb-4 leading-relaxed">{b.address}</p>

                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 items-start sm:items-center pt-4 border-t border-border">
                    <p className="text-xs font-semibold text-foreground/60 uppercase tracking-wide whitespace-nowrap">
                      {b.hours}
                    </p>
                    <a
                      href={`tel:${b.phone}`}
                      className="text-sm font-black text-primary hover:text-primary/70 transition-colors whitespace-nowrap"
                    >
                      Tel: {b.phone}
                    </a>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal direction="up" className="mt-12 pt-12 border-t-2 border-primary/20 flex flex-col sm:flex-row items-center justify-between gap-8">
          <p className="text-foreground/60 font-medium max-w-lg">
            Tüm şubelerimiz aynı kalite standardıyla hizmet vermektedir. En yakın ATEŞ&apos;e ziyaret edin.
          </p>
          <Link
            href="/subeler"
            className="shrink-0 inline-flex items-center gap-2.5 px-8 py-4 border-2 border-primary text-primary font-black tracking-[0.08em] uppercase hover:bg-primary hover:text-primary-foreground transition-all"
          >
            +{BRANCHES.length - PREVIEW.length} Şube Daha
          </Link>
        </ScrollReveal>
      </div>
    </section>
  )
}
