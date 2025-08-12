'use client'

import Image from 'next/image'
import Link from 'next/link'
import Logo from './logo.jpg'

export default function Header() {
  return (
    <div className="relative w-full h-[400px] overflow-hidden">
      {/* 🌌 Animated Background Image */}
      <div
        className="absolute top-0 left-0 w-[200%] h-full bg-[url('/bg.jpg')] bg-repeat-x bg-cover animate-pan"
        style={{ animation: 'pan 30s linear infinite' }}
      />

      {/* 🔒 Dark Overlay */}
      <div className="absolute inset-0 bg-black/60 z-10" />

      {/* 🔐 Header Content */}
      <header className="relative z-20 flex items-center justify-between p-4 border-b border-cyan-700 backdrop-blur-md">
        <div className="flex items-center gap-3">
         <Link href="/about">
          <Image
            src={Logo}
            alt="Braniacs Security Logo"
            width={40}
            height={40}
            className="rounded drop-shadow-[0_0_10px_#00ffff]"
            />
            </Link> 
          <h1
            className="text-2xl md:text-3xl font-extrabold text-cyan-400 glitch-text"
            data-text="Braniacs SECURITY"
          >
            Braniacs
            <span className="block text-[0.7em] tracking-widest font-light text-cyan-100">
              SECURITY
            </span>
          </h1>
        </div>
        <nav className="space-x-4">
          <Link href="/" className="text-white hover:text-cyan-400">Home</Link>
          <Link href="/about" className="text-white hover:text-cyan-400">About</Link>
          <Link href="/services" className="text-white hover:text-cyan-400">Services</Link>
          <Link href="/contact" className="text-white hover:text-cyan-400">Contact</Link>
        </nav>
      </header>
    </div>
  )
}
