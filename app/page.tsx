import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { MarqueeBand } from "@/components/marquee-band"
import { BrandStory } from "@/components/brand-story"
import { SignatureMenu } from "@/components/signature-menu"
import { Experience } from "@/components/experience"
import { HomeBranchesPreview } from "@/components/home-branches-preview"
import { MarqueeBand as BrandBand } from "@/components/marquee-band"
import { HomeFranchiseCta } from "@/components/home-franchise-cta"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />

        <MarqueeBand
          text="ATEŞTEN ÇIKAN LEZZET • BURGER & PIZZA • TAŞ FIRINDAN • IZGARADAN"
          variant="primary"
          speed="normal"
        />

        <BrandStory />

        <BrandBand
          text="ÇOK SEVİLEN MENÜLER • İMZA LEZZETLER • YENİ KAMPANYA"
          variant="secondary"
          speed="slow"
        />

        <SignatureMenu />

        <Experience />

        <MarqueeBand
          text="7 ŞUBEDEYİZ • İSTANBUL • İZMİR • BODRUM"
          variant="accent"
          speed="fast"
        />

        <HomeBranchesPreview />
        <HomeFranchiseCta />
      </main>
      <Footer />
    </>
  )
}
