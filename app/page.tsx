import Navbar from '@/components/layout/navbar'
import HeroSection from '@/components/sections/HeroSection'
// import ShopSection from '@/components/sections/ShopSection'
// import { getFeaturedProducts } from '@/lib/config'

export default function HomePage() {
  // const featuredProducts = getFeaturedProducts()

  return (
    <main>
      {/* Header tetap di atas semua halaman */}
      <Navbar />

      {/* Hero + Brand Identity */}
      <HeroSection />

      {/* Featured Products */}
      {/* <ShopSection products={featuredProducts} /> */}
    </main>
  )
}