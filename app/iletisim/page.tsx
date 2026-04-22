import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageBanner } from "@/components/page-banner"
import { ContactForm } from "@/components/contact"
import { ScrollReveal } from "@/components/scroll-reveal"

export const metadata: Metadata = {
  title: "İletişim",
  description:
    "Sorularınız, önerileriniz veya iş birliği teklifleriniz için bize ulaşın. ATEŞ Burger & Pizza iletişim.",
}

const CONTACT_CARDS = [
  {
    icon: (
      <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    label: "Genel Hat",
    value: "+90 212 000 00 00",
    sub: "Hafta içi 09:00 – 18:00",
    href: "tel:+902120000000",
  },
  {
    icon: (
      <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    label: "E-posta",
    value: "info@atesburgerpizza.com",
    sub: "2 iş günü içinde yanıt",
    href: "mailto:info@atesburgerpizza.com",
  },
  {
    icon: (
      <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    label: "Merkez Ofis",
    value: "Caferağa Mah. Moda Cad. No:42",
    sub: "Kadıköy, İstanbul",
    href: "#",
  },
]

const FAQ = [
  {
    q: "Rezervasyon yapılabiliyor mu?",
    a: "Şubelerimizi doğrudan telefonla arayarak rezervasyon yaptırabilirsiniz. Online rezervasyon sistemi yakında aktif olacak.",
  },
  {
    q: "Büyük grup rezervasyonları için ne yapmalıyım?",
    a: "10 kişi ve üzeri gruplar için info@atesburgerpizza.com adresine e-posta gönderin. Size özel menü ve düzenleme seçeneklerimizi paylaşalım.",
  },
  {
    q: "Kurumsal sipariş alıyor musunuz?",
    a: "Evet. Şirket etkinlikleri ve toplu siparişler için kurumsal ekibimizle iletişime geçin.",
  },
  {
    q: "Paket servis var mı?",
    a: "Tüm şubelerimizden paket servis ve gel-al siparişi verebilirsiniz. Şube numarasına doğrudan ulaşın.",
  },
  {
    q: "Veganlar için seçenek var mı?",
    a: "Menümüzde işaretlenmiş vejetaryen seçeneklerimiz mevcut. Vegan tercihler için şubeyi arayarak içerik bilgisi alabilirsiniz.",
  },
]

export default function IletisimPage() {
  return (
    <>
      <Header />
      <main>
        <PageBanner
          eyebrow="İletişim"
          title={"Sizden\nduymak\nisteriz."}
          subtitle="Sorularınız, önerileriniz veya sadece merhaba demek için buradayız."
        />

        <section className="bg-background py-16 border-b border-border overflow-hidden">
          <div className="max-w-7xl mx-auto px-5 md:px-8">
            <div className="grid md:grid-cols-3 gap-0 border border-border">
              {CONTACT_CARDS.map((c, i) => (
                <ScrollReveal key={c.label} direction={i % 2 === 0 ? "up" : "scale"} delay={i * 70}>
                  <div className={`group p-8 flex flex-col gap-4 h-full transition-colors ${i < 2 ? "border-b md:border-b-0 md:border-r border-border" : ""}`}>
                    <div className="w-10 h-10 bg-primary/10 flex items-center justify-center">{c.icon}</div>
                    <div>
                      <p className="text-[10px] font-black tracking-[0.2em] uppercase text-muted-foreground mb-2">{c.label}</p>
                      <a href={c.href} className="text-foreground font-semibold group-hover:text-primary transition-colors block">
                        {c.value}
                      </a>
                      <p className="text-xs text-muted-foreground mt-1">{c.sub}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-muted py-20 md:py-28 border-b border-border overflow-hidden">
          <div className="max-w-7xl mx-auto px-5 md:px-8 grid md:grid-cols-2 gap-14 xl:gap-24">
            <ScrollReveal direction="left">
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-8 h-px bg-primary" />
                  <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-primary">Mesaj Gönderin</span>
                </div>
                <div className="rounded-xl border border-border bg-background p-5 md:p-6">
                  <ContactForm
                    subjects={[
                      "Genel Soru",
                      "Şikayet / Öneri",
                      "Basın / Medya",
                      "İş Birliği",
                      "Kariyer",
                      "Diğer",
                    ]}
                  />
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-8 h-px bg-primary" />
                  <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-primary">Sık Sorulan Sorular</span>
                </div>

                <div className="flex flex-col gap-0">
                  {FAQ.map((item, i) => (
                    <ScrollReveal key={item.q} direction={i % 2 === 0 ? "left" : "right"} delay={i * 60}>
                      <div className="py-6 border-b border-border last:border-0">
                        <p className="font-display text-xl md:text-2xl text-foreground mb-2">{item.q}</p>
                        <p className="text-sm text-muted-foreground leading-relaxed">{item.a}</p>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>

                <ScrollReveal direction="up" className="mt-8 p-6 bg-card border border-border flex flex-col gap-3">
                  <p className="font-display text-2xl text-foreground">Franchise başvurusu?</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Kendi ATEŞ şubenizi açmak istiyorsanız franchise sayfamızı ziyaret edin.
                  </p>
                  <Link
                    href="/franchise"
                    className="self-start inline-flex items-center gap-2 text-sm font-medium tracking-[0.1em] uppercase text-primary border-b border-primary pb-0.5 hover:border-primary/60 hover:text-primary/80 transition-colors"
                  >
                    Franchise sayfasına git <span aria-hidden>→</span>
                  </Link>
                </ScrollReveal>
              </div>
            </ScrollReveal>
          </div>
        </section>

        <section className="bg-background py-16">
          <div className="max-w-7xl mx-auto px-5 md:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <ScrollReveal direction="left">
                <p className="font-display text-3xl md:text-5xl text-foreground text-balance tracking-tight">
                  En yakın şubeyi bulmak ister misiniz?
                </p>
              </ScrollReveal>
              <ScrollReveal direction="right">
                <Link
                  href="/subeler"
                  className="shrink-0 inline-flex items-center gap-2.5 px-8 py-4 bg-primary text-primary-foreground text-sm font-semibold tracking-[0.08em] uppercase hover:bg-primary/90 transition-colors"
                >
                  Tüm Şubeler <span aria-hidden>→</span>
                </Link>
              </ScrollReveal>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
