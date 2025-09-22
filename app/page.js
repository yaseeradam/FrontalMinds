'use client'
import { useState, useEffect } from 'react'
import ProtectedRoute from './components/ProtectedRoute'
import AnimatedText from './components/AnimatedText'
import BackgroundFX from './components/BackgroundFX'
import IntroScreen from './components/IntroScreen'
import WhySection from './components/Why'
import Services from './components/Services'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'
import EasterEggs from './components/EasterEggs'
import Image from 'next/image'
import Logo from '../public/logo.jpg'
import Navbar from './components/Navbar'
import ProjectsSection from './components/Projects'

export default function Home() {
  const [booted, setBooted] = useState(false)

  return (
    <ProtectedRoute>
      <main className="relative overflow-hidden min-h-screen bg-black text-white">
        <EasterEggs />
        <IntroScreen onDone={() => setBooted(true)} />
        <BackgroundFX />
        <Navbar/>
        {booted && (
          <section className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-4">
            {/* EASTER EGG 9: Hidden clickable logo */}
            <div 
              className="relative group cursor-pointer"
              onClick={() => {
                const logo = document.querySelector('.logo-secret')
                if (logo) {
                  logo.classList.add('animate-spin')
                  setTimeout(() => logo.classList.remove('animate-spin'), 2000)
                }
              }}
            >
              <Image
                src={Logo}
                width={80}
                height={80}
                alt="Braniacs Logo"
                className="logo-secret mb-6 drop-shadow-[0_0_20px_#00f0ff] transition-all duration-300 group-hover:drop-shadow-[0_0_40px_#ff00ff]"
              />
              {/* EASTER EGG 10: Hidden text that appears on logo hover */}
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-xs text-cyan-400 font-mono glitch-hover">
                  [CLASSIFIED]
                </span>
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-extrabold text-cyan-400 drop-shadow-[0_0_15px_#00ffff] glitch-hover">
              Braniacs Security
            </h1>
            <AnimatedText text="Digital Defense. Reinvented." />
            
            {/* EASTER EGG 11: Hidden ASCII art that appears after 10 seconds */}
            <div className="mt-8 opacity-0 animate-fade-in-up" style={{animationDelay: '10s', animationFillMode: 'forwards'}}>
              <pre className="text-xs text-cyan-600 font-mono leading-tight">
{`    ╔══════════════════════════════════════╗
    ║  ██████╗ ██████╗  █████╗ ██╗███╗   ██║
    ║  ██╔══██╗██╔══██╗██╔══██╗██║████╗  ██║
    ║  ██████╔╝██████╔╝███████║██║██╔██╗ ██║
    ║  ██╔══██╗██╔══██╗██╔══██║██║██║╚██╗██║
    ║  ██████╔╝██║  ██║██║  ██║██║██║ ╚████║
    ║  ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝╚═╝  ╚═══╝
    ╚══════════════════════════════════════╝`}
              </pre>
            </div>
          </section>
        )}
        <ProjectsSection/>
        <Services />
        <WhySection/>
        <Testimonials/>
        <Footer/>
      </main>
    </ProtectedRoute>
  )
}
