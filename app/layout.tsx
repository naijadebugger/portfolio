import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Instrument_Serif } from 'next/font/google'
import Script from 'next/script'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })
const instrument = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument',
})

export const metadata: Metadata = {
  title: 'Chibuikem Victor Ugwu - NaijaDebugger · Frontend Developer',
  description:
    'Portfolio of Chibuikem Victor Ugwu (NaijaDebugger), a frontend developer and Computer Science undergraduate at the University of Nigeria, Nsukka, expanding into backend development and AI/ML.',
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/naijadebugger_brand_logo.svg?v=3', type: 'image/svg+xml' },
    ],
    // JPG/PNG for apple-touch-icon since iOS generally doesn't render SVGs there
    apple: '/naijadebugger_brand_logo.jpg',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark light',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F7F5F0' },
    { media: '(prefers-color-scheme: dark)', color: '#121211' },
  ],
}

const themeScript = `
  (function() {
    try {
      var saved = localStorage.getItem('nd-theme');
      if (saved === 'light') {
        document.documentElement.classList.remove('dark');
      } else if (saved === 'dark') {
        document.documentElement.classList.add('dark');
      } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
        document.documentElement.classList.remove('dark');
      }
    } catch (e) {}
  })();
`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${instrument.variable} dark bg-background`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased">
        <Script id="theme-init" strategy="beforeInteractive">
          {themeScript}
        </Script>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}