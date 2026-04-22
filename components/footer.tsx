import Link from "next/link"

const pages = [
  { href: "/", label: "Anasayfa" },
  { href: "/menu", label: "Menü" },
  { href: "/subeler", label: "Şubeler" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/franchise", label: "Franchise" },
  { href: "/iletisim", label: "İletişim" },
]

const categories = [
  { href: "/menu#burgerler", label: "Burgerler" },
  { href: "/menu#pizzalar", label: "Pizzalar" },
  { href: "/menu#atistirmaliklar", label: "Atıştırmalıklar" },
  { href: "/menu#icecekler", label: "İçecekler" },
  { href: "/menu#tatlilar", label: "Tatlılar" },
]

const branches = [
  "Kadıköy / İstanbul",
  "Beşiktaş / İstanbul",
  "Nişantaşı / İstanbul",
  "Ataşehir / İstanbul",
  "Alsancak / İzmir",
  "Yalıkavak / Bodrum",
]

export function Footer() {
  return (
    <footer className="bg-foreground text-background/75">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        {/* Main grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 py-16 border-b border-background/10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1 flex flex-col gap-5">
            <div>
              <p className="font-black text-background text-4xl tracking-tight leading-none">ATEŞ</p>
              <p className="text-[9px] font-bold tracking-[0.3em] uppercase text-background/40 mt-1">
                Burger &amp; Pizza
              </p>
            </div>
            <p className="text-sm leading-relaxed text-background/55 max-w-64">
              2015&apos;ten beri ateşte pişirmenin ustalığını ve samimi lezzetini
              İstanbul&apos;dan Bodrum&apos;a taşıyoruz.
            </p>
            <div className="flex gap-2 mt-1">
              {["IG", "FB", "TW"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-9 h-9 border border-background/15 flex items-center justify-center text-[10px] font-bold text-background/40 hover:border-background/40 hover:text-background/70 transition-colors"
                  aria-label={s}
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Sayfalar */}
          <div>
            <p className="text-[9px] font-bold tracking-[0.22em] uppercase text-background/35 mb-5">Sayfalar</p>
            <ul className="flex flex-col gap-2.5">
              {pages.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-background/55 hover:text-background transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Menü */}
          <div>
            <p className="text-[9px] font-bold tracking-[0.22em] uppercase text-background/35 mb-5">Menü</p>
            <ul className="flex flex-col gap-2.5">
              {categories.map((c) => (
                <li key={c.href}>
                  <Link href={c.href} className="text-sm text-background/55 hover:text-background transition-colors">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Şubeler */}
          <div>
            <p className="text-[9px] font-bold tracking-[0.22em] uppercase text-background/35 mb-5">Şubeler</p>
            <ul className="flex flex-col gap-2.5">
              {branches.map((b) => (
                <li key={b} className="text-sm text-background/55">{b}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 py-6">
          <p className="text-xs text-background/35">
            &copy; {new Date().getFullYear()} ATEŞ Burger &amp; Pizza. Tüm hakları saklıdır.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-xs text-background/35 hover:text-background/60 transition-colors">
              Gizlilik Politikası
            </Link>
            <Link href="#" className="text-xs text-background/35 hover:text-background/60 transition-colors">
              Kullanım Şartları
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
