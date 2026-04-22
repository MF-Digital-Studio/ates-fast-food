import type { Metadata } from 'next'
import { Anton, Manrope } from 'next/font/google'
import './globals.css'

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
})

const anton = Anton({
  subsets: ['latin-ext'],
  weight: '400',
  variable: '--font-anton',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'ATEŞ Burger & Pizza',
    template: '%s | ATEŞ Burger & Pizza',
  },
  description: 'İstanbul ve İzmir\'de 7 şube. İmza burgerler, taş fırından pizzalar. Ateşten çıkan lezzet, şehrin yeni klasiği.',
  keywords: ['burger', 'pizza', 'restoran', 'türkiye', 'istanbul', 'izmir', 'fast food', 'lezzet', 'ateş'],
  openGraph: {
    siteName: 'ATEŞ Burger & Pizza',
    locale: 'tr_TR',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${manrope.variable} ${anton.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
