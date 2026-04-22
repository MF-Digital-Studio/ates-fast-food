import Image from "next/image"
import { ScrollReveal } from "@/components/scroll-reveal"

const pillars = [
  {
    label: "Taş Fırın",
    body: "Her pizza hamurunuz 48 saat dinlenir. Yüksek ısı, kısa süre; çıtır kenar, yumuşak iç.",
  },
  {
    label: "Izgarada Ustalık",
    body: "Burgerler açık alevde pişirilir. Her köftenin kabuğu içindeki suyunu muhafaza eder.",
  },
  {
    label: "Sıfır Hazır",
    body: "Sosların tamamı, ekmekler dahil; hepsi kendi mutfağımızda, günlük hazırlanır.",
  },
  {
    label: "Şehirli Mekan",
    body: "Endüstriyel sıcaklık, samimi atmosfer. Hem hızlı öğle hem de uzun bir akşam için.",
  },
]

export function Experience() {
  return (
    <section className="bg-foreground noise overflow-hidden">
      <div className="border-b border-background/10 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <ScrollReveal direction="left">
            <p className="font-display text-4xl md:text-6xl xl:text-7xl lg:text-8xl text-background leading-tight text-balance tracking-tight">
              Lezzetin afişe çıktığı
              <br />
              <span className="text-secondary">bir mekân deneyimi.</span>
            </p>
          </ScrollReveal>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 md:px-8 py-20 md:py-32">
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-start">
          <ScrollReveal direction="right" className="flex flex-col gap-6">
            <div className="relative aspect-[16/10] overflow-hidden border-4 border-secondary">
              <Image src="/images/atmosphere.jpg" alt="ATEŞ restoran atmosferi" fill className="object-cover" />
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="relative aspect-square overflow-hidden border-2 border-background/20">
                <Image src="/images/stone-oven.jpg" alt="Taş fırın" fill className="object-cover" />
              </div>
              <div className="relative aspect-square overflow-hidden border-2 border-background/20">
                <Image src="/images/restaurant-interior.jpg" alt="İç mekan" fill className="object-cover" />
              </div>
            </div>
          </ScrollReveal>

          <div className="flex flex-col gap-2">
            <ScrollReveal direction="left">
              <p className="text-[10px] font-black tracking-[0.3em] uppercase text-secondary mb-10">
                Neden ATEŞ?
              </p>
            </ScrollReveal>

            {pillars.map((p, i) => (
              <ScrollReveal key={p.label} direction={i % 2 === 0 ? "left" : "right"} delay={i * 90}>
                <div className="flex gap-8 py-8 px-6 md:px-8 border-l-4 border-secondary/60 hover:border-secondary hover:bg-background/5 transition-all">
                  <span className="font-display text-5xl text-secondary/30 leading-none mt-1 shrink-0 w-16">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="font-display text-2xl text-background mb-3">{p.label}</p>
                    <p className="text-background/65 leading-relaxed text-base">{p.body}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-background/10 bg-secondary/5 py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col md:flex-row gap-6 md:gap-12 items-center justify-between">
          <ScrollReveal direction="left">
            <p className="text-background/70 font-semibold max-w-2xl leading-relaxed">
              7 şubemizde aynı mutfak felsefesi, aynı kalite disiplini, aynı hassasiyet.
            </p>
          </ScrollReveal>
          <div className="flex gap-4 md:gap-8 text-center md:text-left">
            {["Günlük Hazır", "Kendi Mutfak", "Açık Tat"].map((tag, i) => (
              <ScrollReveal key={tag} direction="up" delay={i * 80}>
                <div className="flex items-center gap-2 px-4 py-2 border border-background/20">
                  <div className="w-2 h-2 bg-secondary rounded-full" />
                  <span className="text-sm font-black uppercase text-background/80">{tag}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
