import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageBanner } from "@/components/page-banner"
import { ScrollReveal } from "@/components/scroll-reveal"

export const metadata: Metadata = {
  title: "Hakkımızda",
  description:
    "2015'ten beri İstanbul sokaklarında tutuşturduğumuz ateş bugün 7 şubede yanıyor. ATEŞ Burger & Pizza'nın hikâyesi.",
}

const TIMELINE = [
  {
    year: "2015",
    title: "İlk Kıvılcım",
    body: "Kadıköy'de 30 metrekarelik küçük bir mutfakla başladık. Raflara dayalı tezgahlar, 5 tabure, bir adet taş fırın.",
  },
  {
    year: "2017",
    title: "Beşiktaş Açılışı",
    body: "İkinci şubemizle birlikte smash burger anlayışımızı tanıttık. İlk haftada kuyruk kapıya uzandı.",
  },
  {
    year: "2019",
    title: "İzmir'e Geçiş",
    body: "Alsancak'taki şubemizle markamızı İstanbul dışına taşıdık. Aynı ateş, farklı şehir enerjisi.",
  },
  {
    year: "2021",
    title: "Bodrum Sezonu",
    body: "Yalıkavak Marina'da deniz kenarı şubemizi açtık. Yaz lezzetlerini marina atmosferiyle buluşturduk.",
  },
  {
    year: "2024",
    title: "7 Şube",
    body: "İstanbul, İzmir ve Bodrum'da toplam 7 aktif şubeyle Türkiye'nin güçlü bağımsız burger-pizza markalarından biriyiz.",
  },
]

const VALUES = [
  {
    num: "01",
    title: "Malzeme Dürüstlüğü",
    body: "Hazır dondurulmuş ürün kullanmıyoruz. Dana etlerimiz yerel kasaplardan taze gelir. Hamurlarımız 48 saat dinlendirilir.",
  },
  {
    num: "02",
    title: "Ateş Üzerine Pişirme",
    body: "Her burger açık alevde hazırlanır. Taş fırınımız 450°C'de çalışır. Isı, lezzetin en büyük bileşenidir.",
  },
  {
    num: "03",
    title: "Basitlik ve Derinlik",
    body: "Menümüz kasıtlı olarak kısa. Her ürün kendi içinde mükemmel olana kadar geliştirilir, sonra servis edilir.",
  },
  {
    num: "04",
    title: "Mekan Karakteri",
    body: "Her şubemiz kendi mahallesinin karakterini yansıtır. Aynı marka kimliği, farklı ruh.",
  },
]

export default function HakkimizdaPage() {
  return (
    <>
      <Header />
      <main>
        <PageBanner
          eyebrow="Hakkımızda"
          title={"Ateş 2015'te\nKadıköy'de\ntutuştu."}
          subtitle="O günden bu yana ısı aynı, yalnızca şehirler değişti."
        />

        <section className="bg-background py-20 md:py-28 border-b border-border overflow-hidden">
          <div className="max-w-7xl mx-auto px-5 md:px-8 grid md:grid-cols-2 gap-12 xl:gap-24 items-start">
            <ScrollReveal direction="right">
              <div className="relative">
                <div className="relative aspect-[4/5] overflow-hidden border border-border/60">
                  <Image
                    src="/images/about-kitchen.jpg"
                    alt="ATEŞ mutfağı — şef ateş üzerinde çalışıyor"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-5 -right-5 w-28 h-28 bg-primary flex flex-col items-center justify-center text-primary-foreground">
                  <span className="font-display text-3xl leading-none">9+</span>
                  <span className="text-[8px] font-bold tracking-[0.15em] uppercase mt-1">Yıldır</span>
                  <span className="text-[8px] font-bold tracking-[0.15em] uppercase">Yanıyoruz</span>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left" className="md:pt-4 flex flex-col gap-7">
              <div className="flex items-center gap-3">
                <div className="w-8 h-px bg-primary" />
                <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-primary">Kurucu Notu</span>
              </div>

              <h2 className="font-display text-4xl md:text-6xl text-foreground leading-[0.95] tracking-tight text-balance">
                İyi bir burger yapmak
                <br />
                <span className="text-primary">sanat değil, karardır.</span>
              </h2>

              <div className="flex flex-col gap-5 text-foreground/70 leading-relaxed">
                <p>
                  2015 yılında Kadıköy'de küçük bir tezgah kiraladık. Tek hedefimiz vardı:
                  hazır hiçbir şey kullanmadan, sıfırdan yapılan bir burger arayanlar için
                  gerçek bir adres olmak.
                </p>
                <p>
                  O yıl Türkiye'de smash burger henüz yaygın bir kavram değildi.
                  Taş fırında pizza da zincirlerin gölgesindeydi.
                  Biz ikisini de kendi anlayışımızla yeniden yorumladık.
                </p>
                <p>
                  Bugün 7 şubeyiz, ama hâlâ her sabah aynı soruyu soruyoruz:
                  “Bugün dünden daha iyi miyiz?”
                </p>
              </div>

              <div className="pt-2 border-t border-border">
                <p className="font-semibold text-xl text-foreground">Murat Demir</p>
                <p className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mt-1">
                  Kurucu ve Genel Müdür
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        <section className="bg-muted py-20 md:py-28 border-b border-border overflow-hidden">
          <div className="max-w-7xl mx-auto px-5 md:px-8">
            <ScrollReveal direction="left">
              <div className="flex items-center gap-3 mb-14">
                <div className="w-8 h-px bg-primary" />
                <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-primary">Yolculuğumuz</span>
              </div>
            </ScrollReveal>

            <div className="flex flex-col gap-0">
              {TIMELINE.map((item, i) => (
                <ScrollReveal key={item.year} direction={i % 2 === 0 ? "left" : "right"} delay={i * 70}>
                  <div className="group grid grid-cols-[80px_1fr] md:grid-cols-[120px_1fr] gap-8 py-8 border-t border-border last:border-b">
                    <div className="flex flex-col items-start gap-1 pt-1">
                      <span className="font-display text-3xl md:text-5xl text-primary leading-none tracking-tight">
                        {item.year}
                      </span>
                      <span className="text-[9px] font-bold tracking-widest uppercase text-muted-foreground">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-display text-2xl md:text-3xl text-foreground mb-2 group-hover:text-primary transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-foreground/60 leading-relaxed max-w-lg text-sm md:text-base">{item.body}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-background border-b border-border overflow-hidden">
          <div className="max-w-7xl mx-auto px-5 md:px-8 py-20 md:py-28">
            <div className="grid md:grid-cols-2 gap-8 xl:gap-16 items-center">
              <ScrollReveal direction="left" className="flex flex-col gap-7">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-px bg-primary" />
                  <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-primary">Malzeme Felsefesi</span>
                </div>
                <h2 className="font-display text-4xl md:text-6xl text-foreground leading-[0.95] tracking-tight text-balance">
                  İçindekiler listesi
                  <br />
                  kısa olduğunda
                  <br />
                  <span className="text-primary">lezzet konuşur.</span>
                </h2>
                <p className="text-foreground/65 leading-relaxed">
                  Dana etlerimiz günlük teslim alınır, dondurulmaz. Ekmekler her sabah fırından çıkar.
                  Soslar kendi tariflerimizle hazırlanır; hiçbiri endüstriyel değil.
                  Bu sadece bir ilke değil, her servisin standardı.
                </p>
                <div className="grid grid-cols-3 gap-0 border border-border mt-2">
                  {[
                    { n: "0", label: "Hazır Ürün" },
                    { n: "100%", label: "Taze Et" },
                    { n: "48h", label: "Hamur Dinlenmesi" },
                  ].map((s, i) => (
                    <ScrollReveal key={s.label} direction="up" delay={i * 80}>
                      <div className={`py-6 px-4 text-center ${i < 2 ? "border-r border-border" : ""}`}>
                        <p className="font-display text-3xl md:text-4xl text-primary tracking-tight">{s.n}</p>
                        <p className="text-[9px] font-bold tracking-widest uppercase text-muted-foreground mt-1">{s.label}</p>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              </ScrollReveal>

              <ScrollReveal direction="right">
                <div className="relative aspect-square overflow-hidden border border-border/60">
                  <Image src="/images/about-ingredients.jpg" alt="ATEŞ malzemeleri" fill className="object-cover" />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        <section className="bg-foreground noise py-20 md:py-28 border-b border-border overflow-hidden">
          <div className="max-w-7xl mx-auto px-5 md:px-8">
            <ScrollReveal direction="left">
              <div className="flex items-center gap-3 mb-14">
                <div className="w-8 h-px bg-secondary" />
                <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-secondary">Değerlerimiz</span>
              </div>
            </ScrollReveal>
            <div className="grid md:grid-cols-2 gap-0">
              {VALUES.map((v, i) => (
                <ScrollReveal key={v.num} direction={i % 2 === 0 ? "left" : "right"} delay={i * 70}>
                  <div
                    className={`p-8 md:p-10 border-border/20 ${i % 2 === 0 ? "border-r" : ""} ${i < 2 ? "border-b" : ""}`}
                  >
                    <span className="font-display text-5xl text-background/12 leading-none block mb-4">{v.num}</span>
                    <h3 className="font-display text-2xl md:text-3xl text-background mb-3">{v.title}</h3>
                    <p className="text-background/55 leading-relaxed text-sm">{v.body}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-secondary noise py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <ScrollReveal direction="left">
              <p className="font-display text-3xl md:text-5xl text-secondary-foreground text-balance tracking-tight">
                Hikâyeyi tatmak için
                <br />
                menüye bir göz atın.
              </p>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <Link
                href="/menu"
                className="shrink-0 inline-flex items-center gap-2.5 px-8 py-4 bg-primary text-primary-foreground text-sm font-semibold tracking-[0.08em] uppercase hover:bg-primary/90 transition-colors"
              >
                Menüyü Gör <span aria-hidden>→</span>
              </Link>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
