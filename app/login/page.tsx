'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      // TODO: Ganti dengan API call ke backend kamu
      // Contoh dengan fetch:
      // const res = await fetch('/api/auth/login', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ email, password }),
      // })
      // if (!res.ok) throw new Error('Login gagal')
      // const data = await res.json()
      // Simpan token: localStorage.setItem('token', data.token)
      // Redirect ke cart: router.push('/cart/dashboard')

      // Sementara: simulasi login berhasil
      await new Promise(resolve => setTimeout(resolve, 1000))
      console.log('Login with:', email, password)
      
      // Redirect ke dashboard cart setelah login
      window.location.href = '/cart/dashboard'
    } catch (err) {
      setError('Email atau password salah. Coba lagi.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-brand-black flex flex-col overflow-hidden">
      {/* Blood splatter background */}
      <div
        className="absolute inset-0 bg-cover bg-center pointer-events-none"
        style={{
          backgroundImage: "url('/images/brand/splatter-bg.png')",
          opacity: 0.3,
        }}
      />

      {/* "Login Dlu Brow" heading */}
      <div className="relative z-10 pt-28 pb-10 text-center">
        <h1 className="heading-display text-[clamp(3rem,10vw,7rem)] text-white">
          LOGIN DLU BROW
        </h1>
      </div>

      {/* Login card */}
      <div className="relative z-10 flex-1 flex items-start justify-center px-6">
        <div className="w-full max-w-3xl overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2">
            
            {/* Left: Logo panel */}
            <div className="bg-white flex items-center justify-center p-16 min-h-[350px]">
              <span className="logo-text text-6xl text-black">K-SHOP</span>
            </div>

            {/* Right: Form panel */}
            <div className="bg-brand-blood p-10 flex flex-col justify-center gap-5">
              <form onSubmit={handleLogin} className="flex flex-col gap-4">
                <input
                  type="email"
                  placeholder="YOUR EMAIL"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="input-field uppercase placeholder:uppercase placeholder:tracking-widest placeholder:text-xs"
                />
                <input
                  type="password"
                  placeholder="YOUR PASSWORD"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="input-field uppercase placeholder:uppercase placeholder:tracking-widest placeholder:text-xs"
                />

                {error && (
                  <p className="text-red-300 text-xs text-center uppercase tracking-wide">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="btn-primary mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'LOADING...' : 'LOGIN'}
                </button>
              </form>

              <p className="text-center text-xs text-white/60 uppercase tracking-widest">
                Belum punya akun?{' '}
                <Link
                  href="/register"
                  className="text-blue-400 hover:text-blue-300 underline transition-colors"
                >
                  SIGN-UP
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}