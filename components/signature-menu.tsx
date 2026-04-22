import Image from "next/image"
import Link from "next/link"
import { ScrollReveal } from "@/components/scroll-reveal"

const burgers = [
  {
    name: "Şef Burger",
    desc: "Çift dana köfte, trüf mayo, karamelize soğan, aged cheddar, roka",
    price: "₺345",
    badge: "En Çok Satan",
    image: "/images/sef-burger.jpg",
  },
  {
    name: "Füme Cheddar",
    desc: "Füme cheddar, çıtır bacon, kornişon, özel sos, brioche",
    price: "₺365",
    badge: null,
    image: "/images/fume-burger.jpg",
  },
  {
    name: "Trüf Mantarlı",
    desc: "Trüf yağlı mantar sote, gruyère, çıtır soğan, dana köfte",
    price: "₺389",
    badge: "Şef Favorisi",
    image: "/images/truf-burger.jpg",
  },
]

const pizzas = [
  {
    name: "Burrata Pizza",
    desc: "Burrata, kiraz domates, fesleğen, zeytinyağı, prosciutto",
    price: "₺410",
    badge: "Yeni",
    image: "/images/burrata-pizza.jpg",
  },
  {
    name: "Acılı Sucuk",
    desc: "Kangal sucuk, közlenmiş biber, mozzarella, pul biber",
    price: "₺395",
    badge: null,
    image: "/images/acili-sucuk-pizza.jpg",
  },
  {
    name: "Dört Peynir",
    desc: "Gorgonzola, mozzarella, parmesan, fontina, bal, ceviz",
    price: "₺405",
    badge: "İmza",
    image: "/images/dort-peynir-pizza.jpg",
  },
]

type CardMode = "spotlight" | "compact" | "standard"

function MenuCard({
  name,
  desc,
  price,
  badge,
  image,
  mode = "standard",
}: {
  name: string
  desc: string
  price: string
  badge: string | null
  image: string
  mode?: CardMode
}) {
  const spotlight = mode === "spotlight"
  const compact = mode === "compact"

  return (
    <article className="group relative overflow-hidden border border-border bg-card h-full">
      <div className={`relative ${spotlight ? "h-[460px] md:h-[540px]" : compact ? "h-[230px] md:h-[256px]" : "h-[250px]"}`}>
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes={spotlight ? "(max-width: 768px) 100vw, 60vw" : "(max-width: 768px) 100vw, 30vw"}
        />
        <div className={`absolute inset-0 ${spotlight ? "bg-gradient-to-t from-foreground/92 via-foreground/45 to-transparent" : "bg-gradient-to-t from-foreground/65 via-foreground/10 to-transparent"}`} />

        {badge && (
          <div className="absolute top-4 left-4 bg-secondary text-secondary-foreground px-3 py-1.5 border border-secondary/70">
            <span className="text-[9px] font-black tracking-[0.14em] uppercase">{badge}</span>
          </div>
        )}

        <div className={`absolute inset-x-0 bottom-0 p-5 md:p-6 ${spotlight ? "md:p-8" : ""}`}>
          <p className="text-[9px] font-black tracking-[0.18em] uppercase text-secondary mb-2">İmza Lezzet</p>
          <h3 className={`font-display leading-tight text-background ${spotlight ? "text-3xl md:text-5xl" : compact ? "text-2xl md:text-3xl" : "text-2xl"}`}>
            {name}
          </h3>
          <p className={`mt-2 leading-relaxed text-background/80 ${spotlight ? "text-base md:text-lg max-w-xl" : "text-sm line-clamp-2"}`}>
            {desc}
          </p>
          <div className="mt-4 flex items-center justify-between gap-3">
            <span className={`font-black ${spotlight ? "text-2xl md:text-3xl text-secondary" : "text-xl text-secondary"}`}>
              {price}
            </span>
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 text-[10px] font-black tracking-[0.12em] uppercase text-background/85 border-b border-background/60 pb-1 hover:text-background transition-colors"
            >
              Menüde
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}

export function SignatureMenu() {
  const spotlight = burgers[0]
  const sideCards = [pizzas[0], burgers[1]]
  const lowerCards = [pizzas[1], burgers[2], pizzas[2]]

  return (
    <section className="py-24 md:py-32 bg-muted overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <ScrollReveal direction="left">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-16">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-px bg-primary" />
                <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-primary">İmza Lezzetler</span>
              </div>
              <h2 className="font-display text-5xl md:text-6xl xl:text-7xl text-foreground leading-[0.96] tracking-tight">
                Damak tadınıza
                <br />
                <span className="text-primary">meydan okuyoruz.</span>
              </h2>
            </div>
            <Link
              href="/menu"
              className="self-start md:self-end inline-flex items-center gap-2.5 px-7 py-4 bg-primary text-primary-foreground text-sm font-semibold tracking-[0.08em] uppercase hover:bg-primary/90 transition-colors shrink-0"
            >
              Tüm Menü
              <span aria-hidden>→</span>
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-12 gap-6">
          <ScrollReveal direction="left" className="lg:col-span-7">
            <MenuCard {...spotlight} mode="spotlight" />
          </ScrollReveal>

          <div className="lg:col-span-5 grid gap-6">
            {sideCards.map((item, index) => (
              <ScrollReveal key={item.name} direction="right" delay={index * 80}>
                <MenuCard {...item} mode="compact" />
              </ScrollReveal>
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {lowerCards.map((item, index) => (
            <ScrollReveal
              key={item.name}
              direction={index % 2 === 0 ? "left" : "right"}
              delay={index * 90}
            >
              <MenuCard {...item} mode="standard" />
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal direction="up" className="mt-14 md:mt-16">
          <div className="py-6 md:py-8 border-y-2 border-primary/20 text-center">
            <p className="text-[11px] font-black tracking-[0.2em] uppercase text-primary mb-3">LEZZET & KALİTE</p>
            <h3 className="font-display text-3xl md:text-4xl text-foreground">Her Ürün, Bir Kampanyadır</h3>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
