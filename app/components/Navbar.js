'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import dynamic from 'next/dynamic'


const Terminal = dynamic(() => import('./Terminal'), { ssr: false })

export default function Navbar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [showTerminal, setShowTerminal] = useState(false)

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/services', label: 'Services' },
    { href: '/contact', label: 'Contact' },
    { href: '#terminal', label: 'Terminal', onClick: () => setShowTerminal(true) },
  ]

  const closeMenu = () => setIsOpen(false)

  return (
    <>
      {/* Navbar */}
      <header className="fixed top-0 w-full z-50 bg-black/70 backdrop-blur-md border-b border-cyan-700 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          {/* 👾 Brand */}
          <div className="flex items-center gap-3">
            <h1 className="text-2xl md:text-3xl font-black text-cyan-400 glitch-text">
              Braniacs <span className="block text-xs tracking-widest text-cyan-100">SECURITY</span>
            </h1>
          </div>

          {/* 💻 Desktop Nav */}
          <nav className="hidden md:flex space-x-8">
            {navLinks.map(({ href, label, onClick }) => (
              <NavItem
                key={href}
                href={href}
                label={label}
                isActive={pathname === href}
                onClick={onClick}
              />
            ))}
          </nav>

          {/* ☰ Mobile Button */}
          <button
            className="md:hidden text-cyan-400 focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* 📱 Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="md:hidden px-4 pb-4 bg-black/90 border-t border-cyan-700 space-y-2"
            >
              {navLinks.map(({ href, label, onClick }) => (
                <NavItem
                  key={href}
                  href={href}
                  label={label}
                  isActive={pathname === href}
                  onClick={() => {
                    closeMenu()
                    if (onClick) onClick()
                  }}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Terminal Overlay */}
      <AnimatePresence>
        {showTerminal && (
          <motion.div
            key="terminal"
            initial={{ opacity: 0, scale: 0.9, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[9999] bg-black/90 backdrop-blur-sm flex items-center justify-center"
          >
            <Terminal
              onExit={() => setShowTerminal(false)}
              onMinimize={() => setShowTerminal(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function NavItem({ href, label, isActive, onClick }) {
  const isButton = href === '#terminal'

  return isButton ? (
    <button
      onClick={onClick}
      className={`block md:inline-block px-4 py-2 font-semibold tracking-wide rounded-md transition-all duration-300 ${
        isActive
          ? 'text-cyan-100 border border-cyan-400 bg-cyan-400/10 shadow-glow pulse-glow'
          : 'text-cyan-200 border-transparent hover:border-cyan-400 hover:bg-cyan-400/10 hover:text-cyan-100 hover:shadow-[0_0_15px_#00ffff]'
      }`}
    >
      {label}
    </button>
  ) : (
    <Link
      href={href}
      onClick={onClick}
      className={`block md:inline-block px-4 py-2 font-semibold tracking-wide rounded-md transition-all duration-300 ${
        isActive
          ? 'text-cyan-100 border border-cyan-400 bg-cyan-400/10 shadow-glow pulse-glow'
          : 'text-cyan-200 border-transparent hover:border-cyan-400 hover:bg-cyan-400/10 hover:text-cyan-100 hover:shadow-[0_0_15px_#00ffff]'
      }`}
    >
      {label}
    </Link>
  )
}
