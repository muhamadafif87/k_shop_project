import Navbar from '@/components/layout/navbar'
// import ShopSection from '@/components/sections/ShopSection'
import { products } from '@/lib/config'

export default function MenuPage() {
  return (
    <div className="min-h-screen bg-brand-black">
      <Navbar />
      <div className="pt-[var(--nav-height)]">
        {/* <ShopSection products={products} /> */}
      </div>
    </div>
  )
}