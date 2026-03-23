/* ==============================================
   K-SHOP ASSET & CONTENT CONFIGURATION
   
   INI ADALAH PUSAT KONFIGURASI KONTEN.
   Edit file ini untuk mengubah:
   - Gambar produk kaos
   - Data produk (nama, harga, stok)
   - Gambar brand/identitas
   - Teks jargon & konten halaman
   ============================================== */

// ================================================
// 1. KONFIGURASI GAMBAR BRAND
//    Letakkan file di: /public/images/brand/
// ================================================
export const brandAssets = {
  // Logo putih (untuk di atas background gelap)
  logoLight: '/images/brand/logo-light.png',
  // Logo hitam (untuk di atas background putih/card)
  logoDark: '/images/brand/logo-dark.png',
  // Background splatter effect (PNG dengan transparansi)
  splatterBg: '/images/brand/splatter-bg.png',
  // Noise texture overlay (opsional, untuk efek grain)
  noiseBg: '/images/brand/noise.png',
  // Gambar untuk section "About/Discover" (foto brand, workshop, dll)
  aboutImage: '/images/brand/about-image.jpg',
  // OG image untuk social share (1200x630px)
  ogImage: '/images/brand/og-preview.jpg',
}

// ================================================
// 2. KONFIGURASI PRODUK KAOS
//    Letakkan gambar di: /public/images/shirts/
//    Format: [nama-produk].jpg atau .webp
//    Ukuran ideal: 800x800px (rasio 1:1)
// ================================================
export interface Product {
  id: string
  name: string
  price: number           // dalam Rupiah
  originalPrice?: number  // harga coret (diskon)
  description: string
  category: 'band' | 'graphic' | 'vintage' | 'limited'
  sizes: string[]
  colors?: string[]
  stock: number
  isNew?: boolean
  isFeatured?: boolean    // tampil di hero carousel
  images: {
    main: string          // gambar utama
    hover?: string        // gambar saat hover (opsional, bisa tampilkan sisi belakang)
    gallery?: string[]    // gambar tambahan untuk halaman detail
  }
  tags: string[]
}

export const products: Product[] = [
  // ---- PRODUK 1 ----
  {
    id: 'mcr-black-parade',
    name: 'MCR - Black Parade',
    price: 185000,
    description: 'Kaos band My Chemical Romance design Black Parade. Bahan premium, sablon tahan lama.',
    category: 'band',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    stock: 20,
    isFeatured: true,
    images: {
      // Ganti path ini dengan path gambar kamu
      main: '/images/shirts/mcr-black-parade-front.jpg',
      hover: '/images/shirts/mcr-black-parade-back.jpg',
      gallery: [
        '/images/shirts/mcr-black-parade-front.jpg',
        '/images/shirts/mcr-black-parade-back.jpg',
        '/images/shirts/mcr-black-parade-detail.jpg',
      ]
    },
    tags: ['MCR', 'band', 'hitam', 'rock'],
  },

  // ---- PRODUK 2 ----
  {
    id: 'a7x-vintage',
    name: 'Avenged Sevenfold - Vintage',
    price: 195000,
    originalPrice: 220000,
    description: 'Kaos Avenged Sevenfold edisi vintage wash. Tone krem natural yang unik.',
    category: 'vintage',
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 15,
    isFeatured: true,
    images: {
      main: '/images/shirts/a7x-vintage-front.jpg',
      hover: '/images/shirts/a7x-vintage-back.jpg',
    },
    tags: ['A7X', 'vintage', 'krem', 'metal'],
  },

  // ---- PRODUK 3 ----
  {
    id: 'gnr-graphic',
    name: "Guns N' Roses - Use Your Illusion",
    price: 190000,
    description: 'Kaos Guns N Roses dengan artwork Use Your Illusion yang ikonik.',
    category: 'band',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    stock: 12,
    isFeatured: true,
    images: {
      main: '/images/shirts/gnr-uyi-front.jpg',
    },
    tags: ['GNR', 'band', 'hitam', 'rock klasik'],
  },

  // ---- PRODUK 4 ----
  {
    id: 'nirvana-kurt',
    name: 'Nirvana - Kurt Cobain',
    price: 175000,
    description: 'Kaos Nirvana dengan foto ikonik Kurt Cobain. Classic rock photography print.',
    category: 'band',
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 18,
    isFeatured: true,
    images: {
      main: '/images/shirts/nirvana-kurt-front.jpg',
    },
    tags: ['Nirvana', 'grunge', 'hitam', '90s'],
  },

  // ---- TAMBAH PRODUK BARU DI SINI ----
  // Copy template di bawah dan isi datanya:
  /*
  {
    id: 'id-unik-produk',        // tanpa spasi, pakai tanda hubung
    name: 'Nama Produk',
    price: 000000,               // dalam Rupiah
    description: 'Deskripsi...',
    category: 'band',            // band | graphic | vintage | limited
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 10,
    isFeatured: false,
    images: {
      main: '/images/shirts/nama-file.jpg',
    },
    tags: ['tag1', 'tag2'],
  },
  */
]

// ================================================
// 3. TEKS KONTEN - JARGON & COPY
//    Edit untuk mengubah teks di seluruh website
// ================================================
export const siteContent = {
  // Navigasi
  nav: {
    links: ['MENU', 'DISCOVER', 'RECOMMENDATION', 'EVENT'],
    cta: ['CONTACT US', 'CART'],
  },
  
  // Hero Section (halaman utama)
  hero: {
    // Jargon utama - tampil besar di tengah
    headline: 'WEAR YOUR IDENTITY',
    subheadline: 'KAOS BUKAN SEKADAR PAKAIAN',
    // Teks carousel looping (diulang terus)
    carouselItems: [
      'WEAR YOUR IDENTITY',
      'K-SHOP',
      'AUTHENTIC STYLE',
      'BORN FROM PASSION',
      'WEAR YOUR IDENTITY',
      'K-SHOP',
      'AUTHENTIC STYLE',
      'BORN FROM PASSION',
    ],
    // Teks tombol scroll down
    scrollCta: 'EXPLORE MORE',
  },
  
  // Section About/Discover
  about: {
    quote: '"Kami percaya setiap kaos bukan sekadar kain, tapi medium ekspresi. Dari desain sederhana hingga statement berani, setiap potongan adalah cerita yang bisa dikenakan.',
    mission: 'Brand ini lahir dari semangat untuk menghadirkan gaya yang autentik, nyaman, dan penuh karakter. Kami ingin setiap orang merasa: kaos ini bukan hanya pakaian, tapi bagian dari identitas mereka."',
  },
  
  // Section Menu/Shop
  shop: {
    title: 'WEAR YOUR IDENTITY',
    subtitle: 'Temukan kaos yang berbicara untuk kamu',
    exploreMore: 'EXPLORE MORE',
  },
  
  // Footer (tambahkan sesuai kebutuhan)
  contact: {
    instagram: '@kshop_id',         // Ganti username Instagram kamu
    whatsapp: '6281234567890',       // Ganti nomor WA (format: 62xxx)
    email: 'hello@kshop.id',
  },
}

// ================================================
// 4. KONFIGURASI REKOMENDASI
//    Pilih ID produk untuk halaman Recommendation
// ================================================
export const recommendedProductIds = [
  'mcr-black-parade',
  'a7x-vintage',
  'nirvana-kurt',
]

// Helper: Ambil produk berdasarkan ID
export function getProductById(id: string): Product | undefined {
  return products.find(p => p.id === id)
}

// Helper: Ambil produk featured untuk carousel hero
export function getFeaturedProducts(): Product[] {
  return products.filter(p => p.isFeatured)
}

// Helper: Format harga ke Rupiah
export function formatPrice(price: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(price)
}