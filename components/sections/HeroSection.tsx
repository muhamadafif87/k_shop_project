'use client'

import { useRef } from 'react'
import { ShoppingCart } from 'lucide-react'
import { siteContent } from '@/lib/config'

const dummyProducts = [
  { id: 1, name: 'My Chemical Romance', image: '/images/products/shirt-1.png' },
  { id: 2, name: 'Avenged Sevenfold', image: '/images/products/shirt-2.png' },
  { id: 3, name: 'Use Your Illusion', image: '/images/products/shirt-3.png' },
  { id: 4, name: 'Nirvana', image: '/images/products/shirt-4.png' },
]

export default function HeroSection() {
  const exploreRef = useRef<HTMLDivElement>(null)

  const scrollToExplore = () => {
    exploreRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      {/* ==============================
          SECTION 1: HERO & PRODUCT GRID
          ============================== */}
      <section className="relative min-h-screen flex flex-col items-center justify-between pt-32 pb-12 overflow-hidden bg-black">
        
        {/* Background Splatter */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
          <div
            className="w-[120%] h-[120%] max-w-5xl bg-center bg-no-repeat opacity-80"
            style={{
              backgroundImage: "url('/images/brand/splatter-bg.png')",
              backgroundSize: 'contain',
            }}
          />
        </div>

        {/* Main Content Wrapper */}
        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 flex flex-col items-center flex-1 justify-center mt-12">
          
          <h1 className="text-white text-[clamp(2.5rem,6vw,5rem)] font-bold tracking-wide uppercase mb-16 text-center drop-shadow-2xl font-display">
            {siteContent?.hero?.headline || 'WEAR YOUR IDENTITY'}
          </h1>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-6xl mb-16">
            {dummyProducts.map((product) => (
              <div 
                key={product.id} 
                className="bg-white rounded-2xl p-6 flex flex-col justify-between aspect-[3/4] relative group shadow-2xl transition-transform duration-300 hover:-translate-y-2 cursor-pointer"
              >
                <div className="flex-1 w-full flex items-center justify-center mb-4">
                  <div className="w-full h-full bg-gray-100/50 rounded-lg flex items-center justify-center text-gray-400 text-sm italic">
                    Image: {product.name}
                  </div>
                </div>

                <div className="flex justify-end items-center gap-2 mt-auto">
                  <button className="bg-[#4A4A4A] hover:bg-black text-white text-[10px] sm:text-xs font-bold px-4 py-2 rounded-sm transition-colors uppercase">
                    Detail
                  </button>
                  <button className="border-2 border-black p-1.5 rounded-sm hover:bg-black hover:text-white transition-colors group/cart">
                    <ShoppingCart size={16} className="text-black group-hover/cart:text-white transition-colors" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll CTA */}
        <div className="relative z-10 flex flex-col items-center mt-auto pt-8">
          <button
            onClick={scrollToExplore}
            className="flex flex-col items-center gap-2 group cursor-pointer"
          >
            <span className="font-body text-sm font-bold text-white uppercase tracking-widest group-hover:text-red-600 transition-colors">
              Explore More
            </span>
            <div className="relative w-8 h-12 mt-1">
              <svg viewBox="0 0 32 50" fill="none" className="w-full h-full">
                <path
                  d="M16 2 C16 15, 14 30, 16 45"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="group-hover:stroke-red-600 transition-colors"
                />
                <path
                  d="M10 38 L16 46 L22 38"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="group-hover:stroke-red-600 transition-colors"
                />
              </svg>
            </div>
          </button>
        </div>
      </section>

      {/* ==============================
          SECTION 2: BRAND IDENTITY 
          ============================== */}
      <section
        ref={exploreRef}
        className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden py-20"
      >
        {/* Splatter Background - Lebih dominan di sebelah kanan */}
        <div
          className="absolute right-0 top-0 bottom-0 w-full lg:w-2/3 bg-no-repeat pointer-events-none z-0"
          style={{
            backgroundImage: "url('/images/brand/splatter-bg.png')",
            backgroundPosition: 'center right',
            backgroundSize: 'cover',
            opacity: 0.6,
          }}
        />

        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-16">
          
          {/* Kiri: White Card Besar */}
          <div className="w-full max-w-[500px] aspect-square bg-white rounded-xl flex items-center justify-center p-12 shadow-2xl shrink-0">
             <span className="logo-text text-[clamp(4rem,10vw,8rem)] text-black select-none transform -rotate-3">
               K-SHOP
             </span>
          </div>

          {/* Tengah: Panah (Hanya muncul di desktop/layar besar) */}
          <div className="hidden lg:block w-32 shrink-0">
            <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
              <path 
                d="M10,80 C10,50 40,20 90,30" 
                fill="none" 
                stroke="white" 
                strokeWidth="3" 
                strokeLinecap="round" 
              />
              <path 
                d="M75,15 L92,30 L75,45" 
                fill="none" 
                stroke="white" 
                strokeWidth="3" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
              />
            </svg>
          </div>

          {/* Kanan: Teks Langsung di Atas Background */}
          <div className="w-full max-w-[600px] text-white">
            <p className="font-body text-base lg:text-xl font-bold leading-[2.2] uppercase tracking-wider text-left drop-shadow-md">
              "Kami percaya setiap kaos bukan sekadar kain, tapi medium ekspresi. 
              Dari desain sederhana hingga statement berani, setiap potongan 
              adalah cerita yang bisa dikenakan. Brand ini lahir dari semangat 
              untuk menghadirkan gaya yang autentik, nyaman, dan penuh karakter. 
              Kami ingin setiap orang merasa: kaos ini bukan hanya pakaian, 
              tapi bagian dari identitas mereka."
            </p>
          </div>

        </div>
      </section>
    </>
  )
}