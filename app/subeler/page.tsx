import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageBanner } from "@/components/page-banner"
import { BRANCHES } from "@/components/branches"
import { ScrollReveal } from "@/components/scroll-reveal"
import { MarqueeBand } from "@/components/marquee-band"

const CITIES = ["İstanbul", "İzmir", "Bodrum"]

export default function SubelerPage() {
  const byCity = CITIES.map((city) => ({
    city,
    branches: BRANCHES.filter((b) => b.city === city),
  }))

  return (
    <>
      <Header />
      <main>
        <PageBanner
          eyebrow="Şubelerimiz"
          title={"İstanbul, İzmir\nve Bodrum'da\n7 şube."}
          subtitle="Şehrin her yakasında lezzet bekliyor. En yakın ATEŞ şubesini bulun."
        />

        <MarqueeBand
          text="ATEŞ ŞUBELERİ • MAHALLE RUHU • AYNI LEZZET DİSİPLİNİ"
          variant="accent"
          speed="normal"
        />

        <section className="bg-background py-20 md:py-28 overflow-hidden">
          <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-20">
            {byCity.map(({ city, branches }, cityIndex) => (
              <ScrollReveal key={city} direction={cityIndex % 2 === 0 ? "left" : "right"}>
                <div>
                  <div className="flex items-center gap-4 mb-10">
                    <h2 className="font-display text-4xl md:text-6xl text-foreground tracking-tight">{city}</h2>
                    <div className="flex-1 h-px bg-border" />
                    <span className="text-xs font-bold tracking-[0.2em] uppercase text-muted-foreground">
                      {branches.length} Şube
                    </span>
                  </div>

                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {branches.map((b, i) => (
                      <ScrollReveal
                        key={b.id}
                        direction={i % 2 === 0 ? "up" : "scale"}
                        delay={i * 70}
                      >
                        <article className="group border border-border bg-card flex flex-col h-full transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-[0_18px_42px_-28px_rgba(33,18,12,0.58)]">
                          <div className="bg-muted px-6 py-5 border-b border-border flex items-center justify-between">
                            <div>
                              <h3 className="font-display text-2xl text-foreground group-hover:text-primary transition-colors">
                                {b.name}
                              </h3>
                              <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-muted-foreground mt-0.5">
                                {b.city}
                              </p>
                            </div>
                            <div className="w-10 h-10 bg-primary flex items-center justify-center shrink-0">
                              <svg className="w-5 h-5 text-primary-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                              </svg>
                            </div>
                          </div>

                          <div className="px-6 py-5 flex flex-col gap-3 flex-1">
                            <p className="text-sm text-muted-foreground leading-relaxed">{b.description}</p>

                            <div className="flex flex-col gap-2.5 mt-2 border-t border-border pt-4">
                              <div className="flex items-start gap-3 text-sm">
                                <svg className="w-4 h-4 text-primary shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                <span className="text-foreground/70">{b.address}</span>
                              </div>
                              <div className="flex items-center gap-3 text-sm">
                                <svg className="w-4 h-4 text-primary shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                <a href={`tel:${b.phone}`} className="text-foreground/70 hover:text-primary transition-colors">
                                  {b.phone}
                                </a>
                              </div>
                              <div className="flex items-center gap-3 text-sm">
                                <svg className="w-4 h-4 text-primary shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span className="text-foreground/70">{b.hours}</span>
                              </div>
                            </div>
                          </div>

                          <div className="px-6 py-4 border-t border-border flex gap-3">
                            <a
                              href="#"
                              className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 bg-primary text-primary-foreground text-[11px] font-semibold tracking-[0.1em] uppercase hover:bg-primary/90 transition-colors"
                            >
                              Yol Tarifi
                            </a>
                            <a
                              href={`tel:${b.phone}`}
                              className="inline-flex items-center justify-center px-4 py-2.5 border border-border text-foreground/60 hover:border-primary hover:text-primary transition-colors"
                              aria-label="Ara"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                              </svg>
                            </a>
                          </div>
                        </article>
                      </ScrollReveal>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        <section className="bg-foreground noise py-16 border-t border-border">
          <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <ScrollReveal direction="left">
              <p className="font-display text-3xl md:text-5xl text-background text-balance tracking-tight">
                Yeni şehirlere büyüyoruz.
              </p>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <a
                href="/franchise"
                className="shrink-0 inline-flex items-center gap-2.5 px-7 py-4 bg-secondary text-secondary-foreground text-sm font-semibold tracking-[0.08em] uppercase hover:bg-secondary/90 transition-colors"
              >
                Franchise İçin Başvur <span aria-hidden>→</span>
              </a>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
