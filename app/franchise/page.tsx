import type { Metadata } from "next"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageBanner } from "@/components/page-banner"
import { ContactForm } from "@/components/contact"
import { ScrollReveal } from "@/components/scroll-reveal"

export const metadata: Metadata = {
  title: "Franchise",
  description:
    "Kanıtlanmış konsept, güçlü marka. ATEŞ Burger & Pizza franchise fırsatı hakkında bilgi alın ve başvurun.",
}

const STEPS = [
  {
    num: "01",
    title: "Başvuru",
    body: "Aşağıdaki formu doldurun. Genel bir tanışma görüşmesi için sizi arayalım.",
  },
  {
    num: "02",
    title: "Fizibilite",
    body: "Seçtiğiniz lokasyon ve yatırım planı için birlikte fizibilite çalışması yapıyoruz.",
  },
  {
    num: "03",
    title: "Sözleşme",
    body: "Franchise sözleşmesi imzalandıktan sonra konsept ve operasyon eğitimi başlar.",
  },
  {
    num: "04",
    title: "Açılış",
    body: "Ekibimiz açılış gününe kadar sizinle. İlk ayda da yanınızdayız.",
  },
]

const STATS = [
  { n: "7", label: "Aktif Şube" },
  { n: "%94", label: "Müşteri Memnuniyeti" },
  { n: "9+", label: "Yıl Deneyim" },
  { n: "3", label: "Şehir" },
]

const INCLUDES = [
  "Tam marka kimliği ve kullanım hakkı",
  "Operasyonel eğitim programı (4 hafta)",
  "Menü ve tarif portföyü",
  "Tedarik zinciri desteği",
  "Pazarlama materyalleri ve kampanyalar",
  "Açılış öncesi ve sonrası sürekli destek",
  "Online ve sosyal medya varlığı yönetimi",
  "Yıllık şube denetimleri ve geri bildirim",
]

export default function FranchisePage() {
  return (
    <>
      <Header />
      <main>
        <PageBanner
          eyebrow="Franchise"
          title={"ATEŞ ailesinin\nbir parçası\nolun."}
          subtitle="Güçlü marka kimliği, kanıtlanmış konsept, tam operasyonel destek."
        />

        <section className="bg-secondary noise border-b border-border overflow-hidden">
          <div className="max-w-7xl mx-auto px-5 md:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-0 divide-x divide-secondary-foreground/15">
              {STATS.map((s, i) => (
                <ScrollReveal key={s.label} direction="up" delay={i * 80}>
                  <div className="py-10 px-6 text-center">
                    <p className="font-display text-5xl md:text-6xl text-secondary-foreground leading-none tracking-tight">{s.n}</p>
                    <p className="text-[9px] font-bold tracking-[0.18em] uppercase text-secondary-foreground/55 mt-2">{s.label}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-background py-20 md:py-28 border-b border-border overflow-hidden">
          <div className="max-w-7xl mx-auto px-5 md:px-8 grid md:grid-cols-2 gap-12 xl:gap-20 items-center">
            <ScrollReveal direction="left" className="flex flex-col gap-7">
              <div className="flex items-center gap-3">
                <div className="w-8 h-px bg-primary" />
                <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-primary">Neden ATEŞ?</span>
              </div>
              <h2 className="font-display text-4xl md:text-6xl text-foreground leading-[0.95] tracking-tight text-balance">
                Sıfırdan başlamanın
                <br />
                <span className="text-primary">riski yok.</span>
              </h2>
              <p className="text-foreground/65 leading-relaxed">
                9 yılda test edilmiş bir konsepti, hazır tedarik altyapısını ve güçlü bir marka kimliğini
                devralıyorsunuz. Sizin göreviniz doğru lokasyonu bulmak ve ekibinizi yönetmek.
                Gerisini birlikte hallederiz.
              </p>

              <div className="flex flex-col gap-0 border border-border mt-2">
                <p className="px-5 py-3.5 bg-muted border-b border-border text-[10px] font-black tracking-[0.18em] uppercase text-muted-foreground">
                  Franchise Paketi İçeriği
                </p>
                {INCLUDES.map((item, i) => (
                  <ScrollReveal key={item} direction="up" delay={i * 40}>
                    <div className="flex items-center gap-4 px-5 py-3.5 border-b border-border last:border-0">
                      <div className="w-4 h-4 bg-primary shrink-0 flex items-center justify-center">
                        <svg className="w-2.5 h-2.5 text-primary-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-sm text-foreground/75">{item}</span>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="relative aspect-[4/5] overflow-hidden border border-border/60">
                <Image src="/images/franchise-store.jpg" alt="ATEŞ şubesi dışarıdan" fill className="object-cover" />
                <div className="absolute inset-0 bg-foreground/12" />
              </div>
            </ScrollReveal>
          </div>
        </section>

        <section className="bg-muted py-20 md:py-28 border-b border-border overflow-hidden">
          <div className="max-w-7xl mx-auto px-5 md:px-8">
            <ScrollReveal direction="left">
              <div className="flex items-center gap-3 mb-14">
                <div className="w-8 h-px bg-primary" />
                <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-primary">Süreç</span>
              </div>
            </ScrollReveal>

            <div className="grid md:grid-cols-4 gap-0 border border-border">
              {STEPS.map((s, i) => (
                <ScrollReveal key={s.num} direction={i % 2 === 0 ? "left" : "right"} delay={i * 70}>
                  <div className={`p-8 flex flex-col gap-4 ${i < 3 ? "border-b md:border-b-0 md:border-r border-border" : ""}`}>
                    <span className="font-display text-5xl text-primary/24 leading-none">{s.num}</span>
                    <div>
                      <h3 className="font-display text-2xl text-foreground mb-2">{s.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{s.body}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-background py-20 md:py-28" id="basvuru">
          <div className="max-w-7xl mx-auto px-5 md:px-8">
            <div className="grid md:grid-cols-2 gap-14 xl:gap-24">
              <ScrollReveal direction="left" className="flex flex-col gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-px bg-primary" />
                  <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-primary">Başvuru Formu</span>
                </div>
                <h2 className="font-display text-4xl md:text-6xl text-foreground leading-[0.95] tracking-tight text-balance">
                  İlk adımı
                  <br />
                  siz atın.
                </h2>
                <p className="text-foreground/65 leading-relaxed">
                  Formu doldurun, ekibimiz 2 iş günü içinde sizi arayacak.
                  Franchise sorularınızı yanıtlayalım, birlikte değerlendirelim.
                </p>

                <div className="flex flex-col gap-4 mt-2">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-primary/10 flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs font-bold tracking-widest uppercase text-muted-foreground mb-0.5">Telefon</p>
                      <p className="text-sm text-foreground">+90 212 000 00 00</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-primary/10 flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs font-bold tracking-widest uppercase text-muted-foreground mb-0.5">E-posta</p>
                      <p className="text-sm text-foreground">franchise@atesburgerpizza.com</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="right" className="rounded-xl border border-border bg-muted/40 p-5 md:p-6">
                <ContactForm
                  subjects={[
                    "Franchise Başvurusu",
                    "Franchise Hakkında Bilgi",
                    "Lokasyon Değerlendirmesi",
                    "Diğer",
                  ]}
                />
              </ScrollReveal>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
