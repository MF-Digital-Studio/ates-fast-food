import Link from "next/link"
import { ScrollReveal } from "@/components/scroll-reveal"

export function HomeFranchiseCta() {
  return (
    <section className="bg-secondary py-24 md:py-32 noise relative overflow-hidden">
      <div className="absolute inset-0 stripe-bg opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          <ScrollReveal direction="left" className="flex flex-col gap-8">
            <div className="flex items-center gap-3">
              <div className="w-8 h-px bg-secondary-foreground/50" />
              <span className="text-[10px] font-black tracking-[0.3em] uppercase text-secondary-foreground/70">
                İşletmeci Arıyoruz
              </span>
            </div>
            <h2 className="font-display text-5xl md:text-6xl xl:text-7xl text-secondary-foreground leading-tight text-balance tracking-tight">
              ATEŞ ailesinin
              <br />
              bir parçası ol.
            </h2>
            <p className="text-lg text-secondary-foreground/80 leading-relaxed max-w-xl font-medium">
              Güçlü marka kimliği, kanıtlanmış konsept ve tam operasyonel destek.
              Kendi ATEŞ şubenizi açmak için şimdi başvurun.
            </p>

            <div className="flex flex-col gap-3 pt-2">
              {[
                "Sektörde kanıtlanmış model",
                "Baştan sona eğitim desteği",
                "Pazarlama ve operasyonel rehberlik",
              ].map((point, i) => (
                <ScrollReveal key={point} direction="left" delay={i * 70}>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-secondary-foreground/70 mt-2 flex-shrink-0 rounded-full" />
                    <span className="text-sm font-semibold text-secondary-foreground/80">{point}</span>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" className="flex flex-col gap-8 bg-secondary-foreground/10 p-8 md:p-12 border-2 border-secondary-foreground/30">
            <div className="grid grid-cols-3 gap-4">
              {[
                { n: "7", label: "Aktif Şube" },
                { n: "%94", label: "Memnuniyet" },
                { n: "9+", label: "Yıl Tecrübe" },
              ].map((s, i) => (
                <ScrollReveal key={s.label} direction="up" delay={i * 80}>
                  <div className="flex flex-col items-center gap-2 py-4 px-3 bg-secondary-foreground/5 border border-secondary-foreground/20">
                    <p className="font-display text-3xl md:text-4xl text-secondary-foreground">{s.n}</p>
                    <p className="text-[9px] font-black tracking-[0.12em] uppercase text-secondary-foreground/60 text-center leading-tight">
                      {s.label}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <Link
              href="/franchise"
              className="w-full inline-flex items-center justify-center gap-2.5 px-8 py-5 bg-primary text-primary-foreground text-sm font-black tracking-[0.1em] uppercase hover:bg-primary/90 transition-all hover:shadow-lg border-2 border-primary"
            >
              Hemen Başvur
              <span aria-hidden>→</span>
            </Link>

            <p className="text-center text-[11px] font-medium text-secondary-foreground/60">
              Yatırım hakkında danışmak ister misin?{" "}
              <Link href="/iletisim" className="underline font-black hover:text-secondary-foreground">
                Bize Yaz
              </Link>
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
