"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"

const NAV = [
  { href: "/", label: "Anasayfa" },
  { href: "/menu", label: "Menü" },
  { href: "/subeler", label: "Şubeler" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/franchise", label: "Franchise" },
  { href: "/iletisim", label: "İletişim" },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const isHome = pathname === "/"

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false)
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [open])

  // On inner pages always show solid header
  const solid = !isHome || scrolled

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${solid
          ? "bg-background/97 backdrop-blur-sm border-b border-border shadow-sm py-3"
          : "bg-transparent py-5"
          }`}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-0 group flex-col leading-none">
            <span
              className={`font-black tracking-tight text-2xl md:text-3xl transition-colors ${solid ? "text-primary" : "text-background"
                }`}
            >
              ATEŞ
            </span>
            <span
              className={`text-[9px] font-sans font-semibold tracking-[0.25em] uppercase transition-colors ${solid ? "text-muted-foreground" : "text-background/70"
                }`}
            >
              Burger &amp; Pizza
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-6">
            {NAV.map((link) => {
              const active = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-[11px] font-medium tracking-[0.14em] uppercase transition-colors duration-200 ${active
                    ? "text-primary border-b-2 border-primary pb-0.5"
                    : solid
                      ? "text-foreground/70 hover:text-primary"
                      : "text-background/80 hover:text-background"
                    }`}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>

          <Link
            href="/subeler"
            className={`hidden lg:inline-flex items-center px-5 py-2.5 text-[11px] font-semibold tracking-[0.14em] uppercase transition-all duration-200 ${solid
              ? "bg-primary text-primary-foreground hover:bg-primary/90"
              : "bg-background/15 text-background border border-background/30 hover:bg-background/25"
              }`}
          >
            Şubeleri Bul
          </Link>

          <button
            onClick={() => setOpen((value) => !value)}
            className={`lg:hidden p-2 transition-colors ${solid ? "text-foreground" : "text-background"
              }`}
            aria-label="Menüyü aç/kapat"
            aria-expanded={open}
            aria-controls="mobile-menu-panel"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <DialogContent
        showCloseButton={false}
        className="!fixed !inset-0 !top-0 !left-0 !z-[110] !h-[100dvh] !w-[100vw] !max-w-none !translate-x-0 !translate-y-0 !gap-0 !rounded-none !border-0 !p-0 !shadow-none data-[state=open]:zoom-in-100 data-[state=closed]:zoom-out-100"
        id="mobile-menu-panel"
      >
        <DialogTitle className="sr-only">Mobil menü</DialogTitle>
        <div className="flex h-full flex-col bg-background">
          <div className="bg-primary px-5 pb-5 pt-[calc(env(safe-area-inset-top)+16px)] text-primary-foreground">
            <div className="mx-auto flex max-w-7xl items-center justify-between">
              <Link href="/" onClick={() => setOpen(false)} className="flex flex-col leading-none">
                <span className="text-2xl font-black tracking-tight md:text-3xl">ATEŞ</span>
                <span className="text-[9px] font-semibold tracking-[0.25em] uppercase text-primary-foreground/80">
                  Burger &amp; Pizza
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground transition-colors hover:bg-primary-foreground/15"
                aria-label="Menüyü kapat"
              >
                <X size={22} />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto bg-background">
            <div className="mx-auto flex h-full max-w-7xl flex-col px-5 pb-[calc(env(safe-area-inset-bottom)+20px)] pt-8 md:px-8">
              <nav className="flex-1">
                <div className="mb-4 text-[10px] font-black tracking-[0.22em] uppercase text-muted-foreground">
                  Navigation
                </div>
                <div className="border-t border-border">
                  {NAV.map((link) => {
                    const active = pathname === link.href
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className={`flex items-center justify-between border-b border-border py-5 text-[15px] font-semibold tracking-[0.08em] uppercase transition-colors ${active ? "text-primary" : "text-foreground hover:text-primary"
                          }`}
                      >
                        <span>{link.label}</span>
                        <span className="text-xs text-muted-foreground/70">→</span>
                      </Link>
                    )
                  })}
                </div>
              </nav>

              <div className="pt-6">
                <Link
                  href="/subeler"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center bg-primary px-6 py-4 text-sm font-semibold tracking-[0.12em] uppercase text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Şubeleri Bul
                </Link>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
