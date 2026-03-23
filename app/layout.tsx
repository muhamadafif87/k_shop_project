import type { Metadata } from 'next'
import { Bebas_Neue, Permanent_Marker, Barlow_Condensed } from 'next/font/google'
import './globals.css'

/* ==============================================
   FONT SETUP
   Ganti font di sini dan di tailwind.config.js
   ============================================== */

// Font 1: Display/Heading (jargon besar, judul)
const fontDisplay = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

// Font 2: Brand/Logo (gaya handwritten K-SHOP)
const fontBrand = Permanent_Marker({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-brand',
  display: 'swap',
})

// Font 3: Body/UI (navigasi, deskripsi, tombol)
const fontBody = Barlow_Condensed({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

/* ==============================================
   METADATA - SEO & Social Share
   ============================================== */
export const metadata: Metadata = {
  title: 'K-SHOP | Wear Your Identity',
  description: 'Brand kaos dengan karakter. Dari desain sederhana hingga statement berani, setiap potongan adalah cerita yang bisa dikenakan.',
  keywords: ['kaos', 'band tee', 'merchandise', 'streetwear', 'K-SHOP'],
  
  // Open Graph (untuk share di WhatsApp, FB, Twitter)
  openGraph: {
    title: 'K-SHOP | Wear Your Identity',
    description: 'Kaos bukan sekadar pakaian — ini identitasmu.',
    // Tambahkan gambar preview saat share:
    // images: ['/images/brand/og-preview.jpg'],
    type: 'website',
  },
  
  // Favicon - letakkan file di /public/favicon.ico
  icons: {
    icon: '/favicon.ico',
    // apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html 
      lang="id" 
      className={`${fontDisplay.variable} ${fontBrand.variable} ${fontBody.variable}`}
    >
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}