'use client'

import { useState } from 'react'
import { Trash2, Plus, Minus } from 'lucide-react'
import Link from 'next/link'
import { formatPrice } from '@/lib/config'
import Navbar from '@/components/layout/navbar'

// Tipe untuk item cart
interface CartItem {
  id: string
  productId: string
  name: string
  size: string
  price: number
  quantity: number
  image: string
}

// Mock data cart - nanti diganti dengan data dari backend/state management
const mockCartItems: CartItem[] = [
  {
    id: '1',
    productId: 'mcr-black-parade',
    name: 'MCR - Black Parade',
    size: 'L',
    price: 185000,
    quantity: 1,
    image: '/images/shirts/mcr-black-parade-front.jpg',
  },
]

export default function CartDashboard() {
  const [items, setItems] = useState<CartItem[]>(mockCartItems)

  const updateQuantity = (id: string, delta: number) => {
    setItems(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    )
  }

  const removeItem = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id))
  }

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <div className="min-h-screen bg-brand-black">
      <Navbar />
      <div className="pt-40 max-w-4xl mx-auto px-6 py-12">
        <h1 className="heading-display text-5xl text-white mb-10">YOUR CART</h1>

        {items.length === 0 ? (
          <div className="text-center py-20">
            <p className="logo-text text-3xl text-white/40 mb-6">Cart kosong, bro</p>
            <Link href="/menu" className="btn-primary">SHOP NOW</Link>
          </div>
        ) : (
          <>
            {/* Cart items */}
            <div className="flex flex-col gap-4 mb-10">
              {items.map(item => (
                <div key={item.id} className="flex items-center gap-4 bg-brand-dark border border-white/10 rounded-xl p-4">
                  <div className="w-20 h-20 bg-white rounded-lg overflow-hidden shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <p className="heading-display text-xl text-white">{item.name}</p>
                    <p className="text-white/50 text-sm uppercase tracking-widest">Size: {item.size}</p>
                    <p className="text-white font-semibold mt-1">{formatPrice(item.price)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => updateQuantity(item.id, -1)} className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20">
                      <Minus size={12} className="text-white" />
                    </button>
                    <span className="text-white w-6 text-center">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)} className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20">
                      <Plus size={12} className="text-white" />
                    </button>
                  </div>
                  <button onClick={() => removeItem(item.id)} className="text-white/30 hover:text-red-400 transition-colors ml-4">
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="bg-brand-blood rounded-xl p-6 flex items-center justify-between">
              <div>
                <p className="text-white/70 text-sm uppercase tracking-widest">Total</p>
                <p className="heading-display text-3xl text-white">{formatPrice(total)}</p>
              </div>
              <button className="btn-primary text-base px-8 py-3">
                CHECKOUT
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}