'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu, X, LogOut, User } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import dynamic from 'next/dynamic'
import { useAuth } from '../contexts/AuthContext'

const Terminal = dynamic(() => import('./Terminal'), { ssr: false })

export default function Navbar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [showTerminal, setShowTerminal] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const { user, logout } = useAuth()

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/services', label: 'Services' },
    { href: '/contact', label: 'Contact' },
    { href: '#terminal', label: 'Terminal', onClick: () => setShowTerminal(true) },
  ]

  const handleLogout = () => {
    logout()
    setShowUserMenu(false)
    setIsOpen(false)
  }

  const closeMenu = () => setIsOpen(false)

  return (
    <>
      {/* Navbar */}
      <header className="fixed top-0 w-full z-50 bg-black/70 backdrop-blur-md border-b border-cyan-700 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          {/* 👾 Brand - EASTER EGG 18: Triple-click brand for secret */}
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={(e) => {
              if (e.detail === 3) { // Triple click
                const event = new CustomEvent('easterEggFound', { 
                  detail: { id: 'NAVBAR_TRIPLE_CLICK', message: '🎯 Triple-click master! You found the navbar secret!' }
                })
                window.dispatchEvent(event)
                e.target.classList.add('animate-pulse')
                setTimeout(() => e.target.classList.remove('animate-pulse'), 2000)
              }
            }}
          >
            <div className="relative">
              {/* Animated circuit lines */}
              <div className="absolute -inset-2 opacity-30">
                <div className="w-full h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-pulse"></div>
                <div className="w-px h-full bg-gradient-to-b from-transparent via-cyan-400 to-transparent animate-pulse absolute top-0 right-0"></div>
              </div>
              
              <h1 className="text-2xl md:text-3xl font-black text-cyan-400 glitch-text relative z-10 group-hover:text-shadow-glow transition-all duration-300">
                <span className="inline-block group-hover:animate-pulse">B</span>
                <span className="inline-block group-hover:animate-pulse" style={{animationDelay: '0.1s'}}>r</span>
                <span className="inline-block group-hover:animate-pulse" style={{animationDelay: '0.2s'}}>a</span>
                <span className="inline-block group-hover:animate-pulse" style={{animationDelay: '0.3s'}}>n</span>
                <span className="inline-block group-hover:animate-pulse" style={{animationDelay: '0.4s'}}>i</span>
                <span className="inline-block group-hover:animate-pulse" style={{animationDelay: '0.5s'}}>a</span>
                <span className="inline-block group-hover:animate-pulse" style={{animationDelay: '0.6s'}}>c</span>
                <span className="inline-block group-hover:animate-pulse" style={{animationDelay: '0.7s'}}>s</span>
                <span className="block text-xs tracking-widest text-cyan-100 mt-1 group-hover:text-cyan-300">
                  <span className="inline-block">[</span>
                  <span className="inline-block animate-pulse">S</span>
                  <span className="inline-block animate-pulse" style={{animationDelay: '0.1s'}}>E</span>
                  <span className="inline-block animate-pulse" style={{animationDelay: '0.2s'}}>C</span>
                  <span className="inline-block animate-pulse" style={{animationDelay: '0.3s'}}>U</span>
                  <span className="inline-block animate-pulse" style={{animationDelay: '0.4s'}}>R</span>
                  <span className="inline-block animate-pulse" style={{animationDelay: '0.5s'}}>I</span>
                  <span className="inline-block animate-pulse" style={{animationDelay: '0.6s'}}>T</span>
                  <span className="inline-block animate-pulse" style={{animationDelay: '0.7s'}}>Y</span>
                  <span className="inline-block">]</span>
                </span>
              </h1>
            </div>
          </div>

          {/* 💻 Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <nav className="flex space-x-8">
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
            
            {/* User Menu */}
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-cyan-400/10 border border-cyan-400/30 hover:bg-cyan-400/20 transition-all duration-200"
              >
                <User className="w-4 h-4 text-cyan-400" />
                <span className="text-cyan-400 text-sm font-medium">{user?.username}</span>
              </button>
              
              <AnimatePresence>
                {showUserMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute right-0 mt-2 w-48 bg-gray-900 border border-cyan-400/30 rounded-lg shadow-xl z-50"
                  >
                    <div className="p-3 border-b border-gray-700">
                      <p className="text-sm text-gray-300">Signed in as</p>
                      <p className="text-cyan-400 font-medium">{user?.username}</p>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center space-x-2 px-3 py-2 text-left text-red-400 hover:bg-red-400/10 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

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
              
              {/* Mobile User Info & Logout */}
              <div className="pt-4 border-t border-cyan-700/50">
                <div className="flex items-center space-x-2 px-4 py-2 text-cyan-400">
                  <User className="w-4 h-4" />
                  <span className="text-sm">{user?.username}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center space-x-2 px-4 py-2 text-left text-red-400 hover:bg-red-400/10 rounded-md transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </div>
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
