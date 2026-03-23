/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // ============================================
      // BRAND COLORS - Sesuaikan sesuai identitas
      // ============================================
      colors: {
        brand: {
          black: '#0a0a0a',      // Background utama
          dark: '#111111',        // Card background
          blood: '#6b1a1a',       // Aksen merah darah (dari splash)
          'blood-light': '#8b2020',
          'blood-deep': '#4a1010',
          cream: '#f5f0e8',       // Text terang / logo background putih
          gray: '#2a2a2a',        // Border / divider
          'gray-light': '#888888',
        }
      },
      // ============================================
      // FONTS - Ganti setelah pilih font di Google Fonts
      // ============================================
      fontFamily: {
        // Font display/heading: karakter kuat, berat
        // Rekomendasi: 'Bebas Neue', 'Black Ops One', 'Boogaloo'
        display: ['var(--font-display)', 'Impact', 'sans-serif'],
        
        // Font brand logo / handwritten: 
        // Rekomendasi: 'Permanent Marker', 'Rock Salt', 'Covered By Your Grace'
        brand: ['var(--font-brand)', 'cursive'],
        
        // Font body: readable tapi tetap berkarakter
        // Rekomendasi: 'Oswald', 'Rajdhani', 'Barlow Condensed'
        body: ['var(--font-body)', 'sans-serif'],
      },
      // ============================================
      // ANIMASI CUSTOM
      // ============================================
      animation: {
        'carousel': 'carousel 30s linear infinite',
        'blood-drip': 'drip 3s ease-in-out infinite',
        'fade-up': 'fadeUp 0.8s ease forwards',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        carousel: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        drip: {
          '0%, 100%': { transform: 'scaleY(1)' },
          '50%': { transform: 'scaleY(1.05)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      // ============================================
      // BACKGROUND PATTERNS
      // ============================================
      backgroundImage: {
        'splatter': "url('/images/brand/splatter-bg.png')",
        'noise': "url('/images/brand/noise-texture.png')",
      },
    },
  },
  plugins: [],
}