import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, Inter } from 'next/font/google'
import Script from 'next/script'
import '@/styles/globals.css'

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID

export const metadata: Metadata = {
  title: {
    default: 'Vasantha Advanced Systems — EMS Company in India',
    template: '%s | Vasantha Advanced Systems',
  },
  description: 'ISO 9001:2015 and IATF 16949:2016 certified Electronics Manufacturing Services. PCB Assembly, Box Build, Coil Winding, Wiring Harness — Coimbatore, India.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://vasanthasystems.net'),
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    siteName: 'Vasantha Advanced Systems',
    locale: 'en_IN',
    type: 'website',
    images: [{ url: '/images/factory-floor.jpg', width: 1200, height: 630 }],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${inter.variable}`}>
      <head>
        {GTM_ID && (
          <Script src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} strategy="afterInteractive" />
        )}
      </head>
      <body className="font-body bg-surface text-text antialiased">
        {GTM_ID && (
          <noscript>
            <iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`} height="0" width="0" style={{ display: 'none', visibility: 'hidden' }} />
          </noscript>
        )}
        {children}
      </body>
    </html>
  )
}
