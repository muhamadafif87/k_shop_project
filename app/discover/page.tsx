import Navbar from '@/components/layout/navbar'

export default function DiscoverPage() {
  return (
    <div className="min-h-screen bg-brand-black">
      <Navbar />
      <div className="pt-[var(--nav-height)] flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="heading-display text-7xl text-white mb-4">DISCOVER</h1>
          <p className="text-white/40 uppercase tracking-widest">Coming soon — segera diisi konten</p>
        </div>
      </div>
    </div>
  )
}