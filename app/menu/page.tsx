"use client"

import { useEffect, useMemo, useState } from "react"
import Image from "next/image"
import { X } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageBanner } from "@/components/page-banner"
import { MenuItem } from "@/components/menu-item"
import { MarqueeBand } from "@/components/marquee-band"
import { ScrollReveal } from "@/components/scroll-reveal"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { CATEGORY_LABELS, MENU_DATA, type MenuEntry } from "@/components/full-menu"

type Cat = keyof typeof MENU_DATA

const CATEGORY_META: Record<Cat, { coverImage: string; intro: string; tone: string; strip: string }> = {
  burgerler: {
    coverImage: "/images/sef-burger.jpg",
    intro:
      "Günlük taze dana eti, ev yapımı soslar ve tereyağlı brioche ekmekle hazırlanan imza burgerlerimiz.",
    tone: "Ateşte mühürlenmiş güçlü tatlar ve tok bir bitiş.",
    strip: "ŞEFİN SEÇİMİ • SMASH DOKUSU • IZGARADAN GELEN KARAKTER",
  },
  pizzalar: {
    coverImage: "/images/burrata-pizza.jpg",
    intro:
      "48 saat dinlendirilmiş hamur, taş fırında yüksek ısıda pişmiş taban ve dengeli sos karakteri.",
    tone: "İnce orta, çıtır kenar ve katmanlı bir aroma oyunu.",
    strip: "TAŞ FIRINDAN • KRİSP KENAR • İMZA SOS DENGESİ",
  },
  atistirmaliklar: {
    coverImage: "/images/atistirmaliklar/truflu-patates.png",
    intro:
      "Burger ve pizzalara eşlik eden paylaşımlık tabaklar; çıtırlık, sos ve sıcak servis dengesi.",
    tone: "Masayı tamamlayan güçlü yan roller.",
    strip: "PAYLAŞMALIK TABAKLAR • SICAK SERVİS • DENGE",
  },
  icecekler: {
    coverImage: "/images/icecekler/limonata.png",
    intro: "Ev yapımı limonatalar, milkshake'ler ve klasik içeceklerle menünün ritmini tazeleyin.",
    tone: "Serinletici, temiz ve dengeli eşlik.",
    strip: "EV YAPIMI • FERAH DOKUNUŞ • SOĞUK SERVİS",
  },
  tatlilar: {
    coverImage: "/images/tatlilar/san-sabestian.png",
    intro: "Yemeğin finalinde öne çıkan kremamsı, yoğun ve rafine tatlı seçimleri.",
    tone: "Finali güçlendiren tatlı imza dokunuşları.",
    strip: "TATLI FİNAL • GÜNLÜK HAZIRLIK • İMZA DOKUNUŞ",
  },
}

const CATS = Object.keys(MENU_DATA) as Cat[]

const BAND_TEXT = "İMZA LEZZETLER • BURGERLER • PIZZALAR • ATEŞTEN ÇIKAN MENÜ"

export default function MenuPage() {
  const [active, setActive] = useState<Cat>("burgerler")
  const [selectedItem, setSelectedItem] = useState<MenuEntry | null>(null)
  const items = MENU_DATA[active]

  const featuredBadge = useMemo(
    () => items.find((item) => item.badge)?.badge ?? "Çok Sevilen",
    [items],
  )

  useEffect(() => {
    if (!selectedItem) return
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = originalOverflow
    }
  }, [selectedItem])

  useEffect(() => {
    setSelectedItem(null)
  }, [active])

  return (
    <>
      <Header />
      <main>
        <PageBanner
          eyebrow="Menümüz"
          title={"Burgerde güçlü tat,\npizzada iddialı\nkarakter."}
          subtitle="Özenle seçilmiş malzeme, ustanın elinden çıkan soslar. Taş fırın pizzalar, ızgaradan burgerler."
        />

        <MarqueeBand text={BAND_TEXT} variant="secondary" speed="normal" />

        <nav className="sticky top-[57px] z-40 border-b border-border/80 bg-background/90 backdrop-blur-md">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="scrollbar-none flex items-center gap-1 overflow-x-auto py-1">
              {CATS.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  id={cat}
                  className={`relative shrink-0 px-5 py-4 text-[11px] tracking-[0.18em] uppercase transition-all ${
                    active === cat
                      ? "text-primary font-black"
                      : "text-muted-foreground hover:text-foreground font-semibold"
                  }`}
                >
                  {CATEGORY_LABELS[cat]}
                  {active === cat && <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-primary" />}
                </button>
              ))}
            </div>
          </div>
        </nav>

        <section key={`intro-${active}`} className="border-b border-border bg-muted animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-10 md:grid-cols-[1.2fr_0.8fr] md:px-8 md:py-12">
            <ScrollReveal direction="right">
              <div className="relative aspect-[16/8] overflow-hidden border border-border/60">
                <Image
                  src={CATEGORY_META[active].coverImage}
                  alt={CATEGORY_LABELS[active]}
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-foreground/60 via-foreground/20 to-transparent" />
                <div className="absolute bottom-5 left-5 bg-primary px-4 py-2 border border-primary/70">
                  <p className="text-[9px] font-black tracking-[0.2em] uppercase text-primary-foreground">
                    ATEŞ • {featuredBadge}
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left">
              <div>
                <p className="text-[10px] font-black tracking-[0.26em] uppercase text-primary/70 mb-3">Kategori Seçkisi</p>
                <h2 className="mb-4 font-display text-4xl leading-[0.95] tracking-tight text-foreground md:text-6xl">
                  {CATEGORY_LABELS[active]}
                </h2>
                <p className="leading-relaxed text-muted-foreground">{CATEGORY_META[active].intro}</p>
                <p className="mt-4 text-sm text-foreground/70">{CATEGORY_META[active].tone}</p>
                <p className="mt-6 border-t border-border pt-4 text-xs text-muted-foreground/60">
                  * Fiyatlarımıza KDV dahildir. Menü, günlük stok durumuna göre küçük değişiklikler gösterebilir.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        <div className="border-b border-border bg-background/95">
          <div className="mx-auto max-w-7xl px-5 md:px-8 py-4">
            <p className="font-display text-xl md:text-3xl tracking-tight text-primary/90">{CATEGORY_META[active].strip}</p>
          </div>
        </div>

        <section key={`items-${active}`} className="bg-background py-16 md:py-20 animate-in fade-in duration-500">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <ScrollReveal direction="up" className="max-w-5xl">
              {items.map((item, index) => (
                <ScrollReveal key={item.name} direction="up" delay={index * 40}>
                  <MenuItem item={item} onClick={() => setSelectedItem(item)} />
                </ScrollReveal>
              ))}
            </ScrollReveal>
          </div>
        </section>

        <section className="border-t border-border bg-muted py-12">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 md:flex-row md:px-8">
            <ScrollReveal direction="left">
              <p className="text-balance font-display text-3xl tracking-tight text-foreground md:text-4xl">
                Sizi en yakın şubemizde görmek isteriz.
              </p>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <a
                href="/subeler"
                className="inline-flex shrink-0 items-center gap-2.5 bg-primary px-7 py-4 text-sm font-semibold tracking-[0.08em] uppercase text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Şubeleri Gör <span aria-hidden>→</span>
              </a>
            </ScrollReveal>
          </div>
        </section>
      </main>

      <Dialog open={!!selectedItem} onOpenChange={(open) => !open && setSelectedItem(null)}>
        {selectedItem && (
          <DialogContent
            showCloseButton={false}
            className="overflow-hidden border-border/70 bg-background p-0 shadow-[0_40px_120px_-38px_rgba(33,18,12,0.75)] sm:max-w-5xl data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in data-[state=closed]:fade-out data-[state=open]:zoom-in-[0.98] data-[state=closed]:zoom-out-[0.98] data-[state=open]:duration-300"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(122,29,29,0.1),transparent_42%),radial-gradient(circle_at_bottom_right,rgba(161,120,43,0.12),transparent_42%)]" />

            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/45 text-white backdrop-blur-sm transition-colors hover:bg-black/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              aria-label="Ürünü kapat"
            >
              <X className="size-4" />
            </button>

            <div className="relative grid max-h-[88vh] md:grid-cols-[1.15fr_0.85fr]">
              <div className="relative min-h-[290px] bg-muted md:min-h-[660px]">
                <Image
                  src={selectedItem.image}
                  alt={selectedItem.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 58vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/12 to-black/8" />
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                  <div className="inline-flex items-center gap-2 bg-secondary/95 text-secondary-foreground px-3 py-1.5 border border-secondary/70 text-[9px] font-black tracking-[0.16em] uppercase">
                    {selectedItem.badge ?? "ATEŞ İmza"}
                  </div>
                  <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/86">
                    Şef dokunuşuyla hazırlanan bu ürün, sıcak servis ritmiyle masaya gelir.
                  </p>
                </div>
              </div>

              <div className="relative flex max-h-[88vh] flex-col overflow-y-auto px-6 py-6 md:px-8 md:py-8">
                <div className="mb-6 border-b border-border/70 pb-5">
                  <p className="mb-3 text-[10px] font-black tracking-[0.24em] uppercase text-primary/80">ATEŞ Menü Seçkisi</p>
                  <DialogTitle className="font-display text-3xl leading-[0.92] tracking-tight text-foreground md:text-[2.9rem]">
                    {selectedItem.name}
                  </DialogTitle>
                  <div className="mt-4 flex items-end justify-between gap-4">
                    <DialogDescription className="max-w-md text-[0.98rem] leading-relaxed text-muted-foreground">
                      {selectedItem.desc}
                    </DialogDescription>
                    <span className="shrink-0 whitespace-nowrap rounded-full border border-primary/30 bg-primary/10 px-4 py-2 font-semibold text-2xl text-primary md:text-[2rem]">
                      {selectedItem.price}
                    </span>
                  </div>
                </div>

                <div className="space-y-6">
                  <section className="rounded-2xl border border-border/70 bg-muted/50 p-5">
                    <p className="mb-2 text-[10px] font-black tracking-[0.22em] uppercase text-foreground/60">Lezzet Notu</p>
                    <p className="text-sm leading-relaxed text-foreground/82">
                      {selectedItem.desc}
                    </p>
                  </section>

                  <section>
                    <p className="mb-2 text-[10px] font-black tracking-[0.22em] uppercase text-foreground/60">İçindekiler</p>
                    <p className="text-sm leading-7 text-muted-foreground md:text-[0.96rem]">
                      {selectedItem.ingredients}
                    </p>
                  </section>

                  <section className="rounded-2xl border border-border/80 bg-card p-5">
                    <p className="mb-2 text-[10px] font-black tracking-[0.22em] uppercase text-foreground/55">Servis Notu</p>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      Güncel stok ve günlük hazırlık akışına göre küçük içerik değişiklikleri olabilir. Alerjen bilgisi için ekibimiz yardımcı olur.
                    </p>
                  </section>
                </div>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>

      <Footer />
    </>
  )
}
