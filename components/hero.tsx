"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import Image from "next/image"
import Link from "next/link"

const DURATION = 5600
const DRAG_THRESHOLD = 48
const INTRO_TOTAL = 1700

const SLIDES = [
  {
    id: 1,
    bg: "/images/burger-campaign.png",
    eyebrow: "Şefin Seçimi",
    headline: "Burgerde güçlü tat, şehrin yeni favorisi.",
    copy: "Özenle seçilmiş malzeme, güçlü ızgara karakteri ve imza dokunuşlarla hazırlanan yeni nesil burger deneyimi.",
    cta1: { href: "/menu", label: "Menüyü İncele" },
    cta2: { href: "/hakkimizda", label: "Hikayemizi Keşfet" },
  },
  {
    id: 2,
    bg: "/images/pizza-campaign.png",
    eyebrow: "Taş Fırından",
    headline: "Her dilimde daha cesur, daha karakterli bir lezzet.",
    copy: "Yüksek ısıda pişen hamur, güçlü sos dengesi ve özenli malzemelerle hazırlanan imza pizzalarımızla tanışın.",
    cta1: { href: "/menu", label: "Menüyü İncele" },
    cta2: { href: "/subeler", label: "Şubeleri Gör" },
  },
  {
    id: 3,
    bg: "/images/campaign.png",
    eyebrow: "Yeni Lezzet",
    headline: "Ateşten çıkan lezzet, sofrada unutulmaz bir an.",
    copy: "Yeni ürünler, mevsim seçkileri ve imza reçetelerle yenilenen kampanyalarımızı keşfedin.",
    cta1: { href: "/menu", label: "Menüyü İncele" },
    cta2: { href: "/subeler", label: "Şubeleri Gör" },
  },
]

export function Hero() {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)
  const [tick, setTick] = useState(0)
  const [introReady, setIntroReady] = useState(false)
  const [introDone, setIntroDone] = useState(false)
  const touchStartX = useRef(0)
  const touchEndX = useRef(0)

  const goTo = useCallback((idx: number) => {
    setCurrent(idx)
    setTick((t) => t + 1)
  }, [])

  const next = useCallback(() => {
    setCurrent((c) => {
      const n = (c + 1) % SLIDES.length
      setTick((t) => t + 1)
      return n
    })
  }, [])

  const prev = useCallback(() => {
    setCurrent((c) => {
      const n = (c - 1 + SLIDES.length) % SLIDES.length
      setTick((t) => t + 1)
      return n
    })
  }, [])

  useEffect(() => {
    const raf = requestAnimationFrame(() => setIntroReady(true))
    const timer = setTimeout(() => setIntroDone(true), INTRO_TOTAL)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(timer)
    }
  }, [])

  useEffect(() => {
    if (paused) return
    const timer = setTimeout(next, DURATION)
    return () => clearTimeout(timer)
  }, [current, paused, next])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev()
      else if (e.key === "ArrowRight") next()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [next, prev])

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
    touchEndX.current = e.touches[0].clientX
  }

  const onTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX
  }

  const onTouchEnd = (e: React.TouchEvent) => {
    const endingX = touchEndX.current || e.changedTouches[0].clientX
    const dx = touchStartX.current - endingX
    if (Math.abs(dx) > DRAG_THRESHOLD) dx > 0 ? next() : prev()
  }

  return (
    <section
      className="relative min-h-screen bg-foreground overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      aria-label="Kampanya slaytları"
    >
      {SLIDES.map((s, i) => (
        <div
          key={s.id}
          className="absolute inset-0"
          style={{
            zIndex: 0,
            opacity: i === current ? (introDone ? 1 : introReady ? 1 : 0) : 0,
            transition: introDone
              ? "opacity 900ms cubic-bezier(0.22,1,0.36,1)"
              : "opacity 1200ms cubic-bezier(0.22,1,0.36,1)",
          }}
          aria-hidden
        >
          <Image
            src={s.bg}
            alt=""
            fill
            className="object-cover object-center"
            priority={i === 0}
            sizes="100vw"
          />
        </div>
      ))}

      <div
        className="absolute inset-0 bg-foreground/50 md:hidden pointer-events-none"
        style={{ zIndex: 1 }}
        aria-hidden
      />
      <div
        className="absolute inset-0 hidden md:block bg-linear-to-r from-foreground/82 via-foreground/50 to-foreground/10 pointer-events-none"
        style={{ zIndex: 1 }}
        aria-hidden
      />
      <div
        className="absolute bottom-0 inset-x-0 h-52 bg-linear-to-t from-foreground/70 to-transparent pointer-events-none"
        style={{ zIndex: 2 }}
        aria-hidden
      />

      {SLIDES.map((s, i) => {
        const active = i === current
        const introAnimating = !introDone
        return (
          <div
            key={s.id}
            className="absolute inset-0 flex flex-col justify-center"
            style={{
              zIndex: active ? 12 : 10,
              opacity: active ? 1 : 0,
              transform: active ? "none" : "translateY(18px)",
              transition:
                "opacity 700ms cubic-bezier(0.22,1,0.36,1), transform 700ms cubic-bezier(0.22,1,0.36,1)",
              pointerEvents: active ? "auto" : "none",
            }}
            aria-hidden={!active}
          >
            <div className="max-w-7xl mx-auto w-full px-5 md:px-8 pt-32 pb-32 grid md:grid-cols-2 gap-8 items-center">
              <div className="flex flex-col gap-8">
                <div className="flex items-center gap-3">
                  <div className="h-px w-8 bg-secondary shrink-0" />
                  <span
                    className="text-[10px] md:text-[11px] font-bold tracking-[0.3em] uppercase text-secondary"
                    style={
                      introAnimating
                        ? {
                            opacity: introReady && active ? 1 : 0,
                            transform: introReady && active ? "translateY(0)" : "translateY(10px)",
                            transition: "opacity 650ms cubic-bezier(0.22,1,0.36,1), transform 650ms cubic-bezier(0.22,1,0.36,1)",
                            transitionDelay: "120ms",
                          }
                        : undefined
                    }
                  >
                    {s.eyebrow}
                  </span>
                </div>

                <h1
                  className="font-display text-background leading-tight tracking-tighter text-5xl sm:text-6xl md:text-7xl lg:text-8xl"
                  style={
                    introAnimating
                      ? {
                          opacity: introReady && active ? 1 : 0,
                          transform: introReady && active ? "translateY(0)" : "translateY(22px)",
                          transition: "opacity 760ms cubic-bezier(0.22,1,0.36,1), transform 760ms cubic-bezier(0.22,1,0.36,1)",
                          transitionDelay: "220ms",
                        }
                      : undefined
                  }
                >
                  {s.headline}
                </h1>

                <p
                  className="text-background/70 text-base md:text-lg leading-relaxed max-w-xl"
                  style={
                    introAnimating
                      ? {
                          opacity: introReady && active ? 1 : 0,
                          transform: introReady && active ? "translateY(0)" : "translateY(16px)",
                          transition: "opacity 700ms cubic-bezier(0.22,1,0.36,1), transform 700ms cubic-bezier(0.22,1,0.36,1)",
                          transitionDelay: "360ms",
                        }
                      : undefined
                  }
                >
                  {s.copy}
                </p>

                <div
                  className="flex flex-wrap gap-3 pt-4"
                  style={
                    introAnimating
                      ? {
                          opacity: introReady && active ? 1 : 0,
                          transform: introReady && active ? "translateY(0)" : "translateY(14px)",
                          transition: "opacity 700ms cubic-bezier(0.22,1,0.36,1), transform 700ms cubic-bezier(0.22,1,0.36,1)",
                          transitionDelay: "520ms",
                        }
                      : undefined
                  }
                >
                  <Link
                    href={s.cta1.href}
                    className="inline-flex items-center gap-2.5 px-8 py-5 bg-secondary text-secondary-foreground text-sm font-black tracking-[0.08em] uppercase hover:bg-secondary/90 transition-all hover:shadow-lg"
                  >
                    {s.cta1.label}
                    <span aria-hidden>→</span>
                  </Link>
                  <Link
                    href={s.cta2.href}
                    className="inline-flex items-center gap-2.5 px-8 py-5 border-2 border-background text-background text-sm font-black tracking-[0.08em] uppercase hover:bg-background/15 transition-all"
                  >
                    {s.cta2.label}
                  </Link>
                </div>
              </div>

              <div
                className="hidden md:flex justify-center items-center"
                style={
                  introAnimating
                    ? {
                        opacity: introReady && active ? 1 : 0,
                        transform: introReady && active ? "translateY(0) scale(1)" : "translateY(10px) scale(0.98)",
                        transition: "opacity 760ms cubic-bezier(0.22,1,0.36,1), transform 760ms cubic-bezier(0.22,1,0.36,1)",
                        transitionDelay: "700ms",
                      }
                    : undefined
                }
              >
                <div className="relative w-64 h-64 flex flex-col items-center justify-center rounded-full bg-secondary/20 border-2 border-secondary text-background text-center p-8 backdrop-blur-sm">
                  <div className="absolute top-4 left-4 w-3 h-3 rounded-full bg-secondary opacity-60" />
                  <div className="absolute bottom-6 right-4 w-2 h-2 rounded-full bg-secondary opacity-40" />
                  <span className="text-[10px] font-bold tracking-[0.2em] uppercase mb-2 opacity-80">ATEŞTEN ÇIKAN</span>
                  <span className="text-3xl font-display leading-tight">LEZZET</span>
                  <span className="text-[10px] font-semibold tracking-[0.15em] uppercase mt-3 opacity-70">KAMPANYASI</span>
                </div>
              </div>
            </div>
          </div>
        )
      })}

      <div className="absolute bottom-0 inset-x-0 pb-7 md:pb-9" style={{ zIndex: 20 }}>
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-end justify-between gap-4">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-bold tabular-nums tracking-[0.12em] text-background/40">
                {String(current + 1).padStart(2, "0")}
              </span>
              <span className="text-[11px] text-background/20">/</span>
              <span className="text-[11px] font-medium tabular-nums tracking-[0.08em] text-background/30">
                {String(SLIDES.length).padStart(2, "0")}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              {SLIDES.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => goTo(i)}
                  aria-label={`Slayt ${i + 1}`}
                  className="relative h-0.5 bg-background/20 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-background/50 overflow-hidden"
                  style={{
                    width: i === current ? 52 : 18,
                    transition: "width 0.4s cubic-bezier(0.22,1,0.36,1)",
                  }}
                >
                  {i === current ? (
                    <span
                      key={`prog-${tick}`}
                      className="absolute inset-0 bg-background/70 origin-left"
                      style={{
                        animation: `heroProgressFill ${DURATION}ms linear forwards`,
                        animationPlayState: paused ? "paused" : "running",
                      }}
                    />
                  ) : (
                    <span className="absolute inset-0 bg-background/30" />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={prev}
              aria-label="Önceki slayt"
              className="w-10 h-10 border border-background/20 flex items-center justify-center text-background/45 hover:border-background/50 hover:text-background/85 transition-colors"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="M9 2.5L5 7l4 4.5" />
              </svg>
            </button>
            <button
              onClick={next}
              aria-label="Sonraki slayt"
              className="w-10 h-10 border border-background/20 flex items-center justify-center text-background/45 hover:border-background/50 hover:text-background/85 transition-colors"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="M5 2.5L9 7l-4 4.5" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
