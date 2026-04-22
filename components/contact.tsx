"use client"

import { useState } from "react"

export function ContactForm({ subjects }: { subjects: string[] }) {
  const [sent, setSent] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSent(true)
  }

  if (sent) {
    return (
      <div className="border border-border bg-card p-10 text-center flex flex-col items-center gap-4">
        <div className="w-12 h-12 bg-primary flex items-center justify-center">
          <svg className="w-6 h-6 text-primary-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <p className="font-display text-2xl text-foreground">Mesajınız iletildi.</p>
        <p className="text-muted-foreground text-sm">En kısa sürede size dönüş yapacağız.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid md:grid-cols-2 gap-5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="cf-name" className="text-[11px] font-medium tracking-[0.15em] uppercase text-muted-foreground">
            Ad Soyad *
          </label>
          <input
            id="cf-name"
            type="text"
            required
            placeholder="Adınız Soyadınız"
            className="px-4 py-3 bg-background border border-border text-sm focus:outline-none focus:border-primary transition-colors"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="cf-email" className="text-[11px] font-medium tracking-[0.15em] uppercase text-muted-foreground">
            E-posta *
          </label>
          <input
            id="cf-email"
            type="email"
            required
            placeholder="ornek@email.com"
            className="px-4 py-3 bg-background border border-border text-sm focus:outline-none focus:border-primary transition-colors"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="cf-phone" className="text-[11px] font-medium tracking-[0.15em] uppercase text-muted-foreground">
            Telefon
          </label>
          <input
            id="cf-phone"
            type="tel"
            placeholder="+90 5XX XXX XX XX"
            className="px-4 py-3 bg-background border border-border text-sm focus:outline-none focus:border-primary transition-colors"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="cf-subject" className="text-[11px] font-medium tracking-[0.15em] uppercase text-muted-foreground">
            Konu *
          </label>
          <select
            id="cf-subject"
            required
            className="px-4 py-3 bg-background border border-border text-sm focus:outline-none focus:border-primary transition-colors"
          >
            {subjects.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="cf-message" className="text-[11px] font-medium tracking-[0.15em] uppercase text-muted-foreground">
          Mesajınız *
        </label>
        <textarea
          id="cf-message"
          required
          rows={5}
          placeholder="Mesajınızı buraya yazın..."
          className="px-4 py-3 bg-background border border-border text-sm focus:outline-none focus:border-primary transition-colors resize-none"
        />
      </div>

      <button
        type="submit"
        className="self-start px-8 py-4 bg-primary text-primary-foreground text-sm font-semibold tracking-[0.1em] uppercase hover:bg-primary/90 transition-colors"
      >
        Gönder
      </button>
    </form>
  )
}

export function Contact() {
  return null
}
