'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import clsx from 'clsx'

const navLinks = [
  { label: 'MENU', href: '/menu' },
  { label: 'DISCOVER', href: '/discover' },
  { label: 'RECOMMENDATION', href: '/recommendation' },
  { label: 'EVENT', href: '/event' },
]

export default function Navbar() {
  const pathname = usePathname()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 lg:px-12 py-6">
      
      {/* Kiri: Navigasi Menu - Single Pill Container */}
      <nav className="hidden lg:flex items-center bg-[#D9D9D9] rounded-full px-2 py-1 shadow-md">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={clsx(
              'px-5 py-2.5 rounded-full font-body text-sm font-bold text-black uppercase tracking-wide transition-colors duration-200',
              pathname === link.href
                ? 'bg-black/10' // Active state (sedikit lebih gelap)
                : 'hover:bg-black/5'
            )}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      {/* Tengah: Logo Brand */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <Link 
          href="/" 
          className="logo-text text-3xl md:text-5xl text-white hover:text-gray-300 transition-colors duration-300 drop-shadow-md"
        >
          K-SHOP
        </Link>
      </div>

      {/* Kanan: Action Buttons - Separate Pills */}
      <div className="flex items-center gap-4 ml-auto lg:ml-0">
        <Link
          href="/contact"
          className="hidden md:flex items-center justify-center bg-[#D9D9D9] text-black font-body text-sm font-bold uppercase tracking-wide rounded-full px-8 py-3 shadow-md hover:bg-white hover:-translate-y-0.5 transition-all duration-200"
        >
          CONTACT US
        </Link>
        <Link
          href="/cart"
          className="flex items-center justify-center bg-[#D9D9D9] text-black font-body text-sm font-bold uppercase tracking-wide rounded-full px-8 py-3 shadow-md hover:bg-white hover:-translate-y-0.5 transition-all duration-200"
        >
          CART
        </Link>
      </div>

    </header>
  )
}