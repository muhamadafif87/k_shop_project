# K-SHOP — Frontend Setup Guide

## Tech Stack
- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (animasi)
- **Vercel** (deploy)

---

## 🚀 Quick Start

```bash
npm install
npm run dev
# Buka http://localhost:3000
```

---

## 📁 Struktur Folder

```
kshop/
├── app/                        # Next.js pages (App Router)
│   ├── page.tsx                # Halaman utama (beranda)
│   ├── layout.tsx              # Root layout + font setup
│   ├── globals.css             # CSS global + variabel brand
│   ├── cart/
│   │   ├── page.tsx            # Halaman login (sebelum cart)
│   │   └── dashboard/page.tsx  # Dashboard cart (setelah login)
│   ├── menu/page.tsx           # Semua produk
│   ├── discover/page.tsx       # Halaman Discover
│   ├── recommendation/page.tsx # Halaman Recommendation
│   └── event/page.tsx          # Halaman Event
│
├── components/
│   ├── layout/
│   │   └── Navbar.tsx          # Header navigasi
│   └── sections/
│       ├── HeroSection.tsx     # Hero + brand identity
│       └── ShopSection.tsx     # Grid produk + product card
│
├── lib/
│   └── config.ts               # ⭐ PUSAT KONFIGURASI KONTEN
│
└── public/
    └── images/
        ├── brand/              # ⬅️ Letakkan gambar brand di sini
        └── shirts/             # ⬅️ Letakkan gambar kaos di sini
```

---

## 🖼️ STEP 1: Setup Gambar

### Gambar Brand (letakkan di `/public/images/brand/`)

| File | Keterangan | Ukuran |
|------|-----------|--------|
| `splatter-bg.png` | Background efek blood splatter (PNG transparan) | 1920x1080px |
| `logo-light.png` | Logo K-SHOP putih (untuk bg gelap) | min 400x200px |
| `logo-dark.png` | Logo K-SHOP hitam (untuk bg putih) | min 400x200px |
| `about-image.jpg` | Foto untuk section Discover/About | 800x800px |
| `og-preview.jpg` | Thumbnail saat share ke sosmed | 1200x630px |
| `placeholder-shirt.jpg` | Gambar fallback jika produk belum ada foto | 800x800px |

**Tip membuat splatter-bg.png:**
- Bisa buat di Photoshop/Canva dengan brush splatter
- Atau download free di: freepik.com → search "blood splatter transparent PNG"
- Export sebagai PNG dengan background transparan

### Gambar Produk (letakkan di `/public/images/shirts/`)

Format penamaan: `[nama-produk]-front.jpg`

Contoh:
```
/public/images/shirts/
├── mcr-black-parade-front.jpg
├── mcr-black-parade-back.jpg
├── a7x-vintage-front.jpg
├── gnr-uyi-front.jpg
└── nirvana-kurt-front.jpg
```

**Spesifikasi gambar produk:**
- Ukuran: **800×800px** (rasio 1:1, square)
- Format: `.jpg` atau `.webp` (lebih kecil)
- Background: Putih atau transparan
- Max file size: 500KB per gambar (gunakan https://squoosh.app untuk compress)

---

## 🎨 STEP 2: Setup Font

Buka `app/globals.css` dan `app/layout.tsx`.

### Rekomendasi Kombinasi Font

**Option A — Raw/Brutal (cocok untuk K-SHOP):**
```
Display: Bebas Neue        → heading, jargon besar
Brand:   Permanent Marker  → logo handwritten
Body:    Barlow Condensed  → navigasi, teks konten
```
Google Fonts URL: `https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Permanent+Marker&family=Barlow+Condensed:wght@300;400;500;600;700&display=swap`

**Option B — Metal/Heavy:**
```
Display: Black Ops One
Brand:   Rock Salt
Body:    Oswald
```

**Option C — Street/Skate:**
```
Display: Boogaloo
Brand:   Covered By Your Grace
Body:    Rajdhani
```

### Cara ganti font:
1. Pilih font di https://fonts.google.com
2. Ganti `@import url(...)` di `app/globals.css`
3. Ganti nama font di `app/layout.tsx` (import dari `next/font/google`)
4. Ganti `--font-display`, `--font-brand`, `--font-body` di `app/globals.css`

---

## 📦 STEP 3: Setup Produk

Edit file `lib/config.ts`:

```typescript
export const products: Product[] = [
  {
    id: 'nama-produk-unik',        // tanpa spasi
    name: 'Nama Produk Tampil',
    price: 185000,                  // dalam Rupiah
    description: 'Deskripsi produk...',
    category: 'band',               // band | graphic | vintage | limited
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 20,
    isFeatured: true,               // true = tampil di beranda
    images: {
      main: '/images/shirts/nama-file-front.jpg',
      hover: '/images/shirts/nama-file-back.jpg',  // opsional
    },
    tags: ['tag1', 'tag2'],
  },
]
```

---

## 🌐 STEP 4: Deploy ke Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Deploy production
vercel --prod
```

Atau connect GitHub repo ke Vercel dashboard di https://vercel.com

---

## 🔐 Backend (dikerjakan belakangan)

Halaman yang memerlukan backend:
- **Login/Register** → Buat API di `app/api/auth/`
- **Cart** → Simpan ke database atau localStorage sementara
- **Checkout** → Integrasi payment gateway (Midtrans/Xendit)

Untuk sementara, semua state tersimpan di React state (reset saat refresh).

---

## 🎨 Warna Brand

| Variabel | Hex | Digunakan untuk |
|---------|-----|----------------|
| `--color-bg` | `#0a0a0a` | Background utama |
| `--color-blood` | `#6b1a1a` | Panel kanan, aksen |
| `--color-blood-light` | `#8b2020` | Hover, badge |
| `--color-accent` | `#cc2222` | CTA, highlight |
| `--color-text` | `#f5f0e8` | Teks utama |

Ganti di `app/globals.css` bagian `:root`.