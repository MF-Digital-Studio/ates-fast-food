import Image from "next/image"
import Link from "next/link"
import { ScrollReveal } from "@/components/scroll-reveal"

export function BrandStory() {
  return (
    <section className="bg-background py-24 md:py-32 overflow-hidden relative">
      <div className="absolute top-20 right-0 w-96 h-96 bg-primary/5 rounded-full -z-10 blur-3xl" />

      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <ScrollReveal direction="left">
          <div className="flex items-center gap-3 mb-16">
            <div className="w-8 h-px bg-primary" />
            <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-primary">Markamız Hakkında</span>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 items-center">
          <ScrollReveal direction="right" className="relative lg:col-span-1 order-2 lg:order-1">
            <div className="relative aspect-[3/4] overflow-hidden border-4 border-primary">
              <Image
                src="/images/about-kitchen.jpg"
                alt="ATEŞ mutfağı — ızgarada burger"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-3/4 h-2/3 border-4 border-secondary pointer-events-none" />
            <div className="absolute -top-8 -left-6 md:-left-12 bg-secondary text-secondary-foreground p-6 md:p-8 max-w-[240px] shadow-2xl border-2 border-secondary">
              <p className="text-base md:text-lg font-black italic leading-snug">
                &ldquo;İyi et, iyi hamur, iyi sos. Gerisi hikâye.&rdquo;
              </p>
              <p className="text-[10px] font-black tracking-widest uppercase text-secondary-foreground/70 mt-4">— Kurucu Şef</p>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="left" className="order-1 lg:order-2 lg:col-span-2 flex flex-col gap-8">
            <h2 className="font-display text-5xl md:text-6xl xl:text-7xl text-foreground leading-tight tracking-tight">
              Lezzet bir
              <br />
              <span className="text-primary">karakter</span>
              <br />
              meselesidir.
            </h2>

            <div className="flex flex-col gap-6 text-foreground/75 leading-relaxed text-base md:text-lg">
              <p className="font-medium">
                2015 yılında İstanbul&apos;un kalbinde açtığımız küçük bir dükkânla başladık.
                Hedefimiz basitti: En doğru malzemeyle, en iyi eti ızgarada, en iyi hamuru
                taş fırında pişirmek.
              </p>
              <p>
                Şef burger anlayışımız hiç değişmedi. Köfteler günlük hazırlanır, soslar
                kendi mutfağımızda yapılır, ekmekler taze gelir. Pizza hamurunuz en az
                48 saat dinlenir, acele olmaz.
              </p>
              <p>
                Bugün 7 şubemizle İstanbul&apos;dan İzmir&apos;e, Bodrum&apos;a uzanıyoruz.
                Her şubede aynı felsefe, aynı kalite disiplini.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4">
              {[
                "Günlük taze et",
                "Taş fırın pizza",
                "Kendi soslarımız",
                "Sıfır hazır ürün",
              ].map((v, index) => (
                <ScrollReveal
                  key={v}
                  direction={index % 2 === 0 ? "left" : "right"}
                  delay={index * 70}
                >
                  <div className="flex items-center gap-3 py-3 px-4 border-2 border-primary/30 hover:border-primary/70 bg-primary/5 hover:bg-primary/10 transition-all">
                    <div className="w-2 h-2 bg-primary shrink-0 rounded-full" />
                    <span className="text-sm font-black text-foreground uppercase tracking-wide">{v}</span>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <Link
              href="/hakkimizda"
              className="self-start inline-flex items-center gap-2.5 mt-4 px-7 py-4 bg-primary text-primary-foreground text-sm font-black tracking-[0.08em] uppercase hover:bg-primary/90 transition-all hover:shadow-lg"
            >
              Hikâyemizi Keşfet
              <span aria-hidden>→</span>
            </Link>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
