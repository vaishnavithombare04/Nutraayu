import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Poppins, Lora } from 'next/font/google'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import './globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
})

const lora = Lora({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-lora',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Nutraayu | Herbal & Ayurvedic Products',
  description:
    'Nutraayu Private Limited offers pure, natural and trusted Ayurvedic powders, oils, ointments, medicinal plants and more. Nature\u2019s goodness, crafted for a healthy life.',
  generator: 'v0.app',
  keywords: [
    'Ayurvedic products',
    'herbal powders',
    'Ashwagandha',
    'Neem',
    'Tulsi',
    'Ayurvedic hair oil',
    'Nutraayu',
  ],
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#3f7a4e',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`light bg-background ${poppins.variable} ${lora.variable}`}>
      <body className="font-sans antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
