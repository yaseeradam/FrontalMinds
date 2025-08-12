'use client'
import { useState } from 'react'
import AnimatedText from './components/AnimatedText'
import BackgroundFX from './components/BackgroundFX'
import IntroScreen from './components/IntroScreen'
import WhySection from './components/Why'
import Services from './components/Services'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'
import Image from 'next/image'
import Logo from '../public/logo.jpg'
import Navbar from './components/Navbar'
import ProjectsSection from './components/Projects'
export default function Home() {
  const [booted, setBooted] = useState(false)

  return (
    
    <main className="relative overflow-hidden min-h-screen bg-black text-white">
      <IntroScreen onDone={() => setBooted(true)} />
      <BackgroundFX />
      <Navbar/>
      {booted && (
        <section className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-4">
          <Image
            src={Logo}
            width={80}
            height={80}
            alt="Braniacs Logo"
            className="mb-6 drop-shadow-[0_0_20px_#00f0ff]"
          />
          <h1 className="text-5xl md:text-6xl font-extrabold text-cyan-400 drop-shadow-[0_0_15px_#00ffff]">
            Braniacs Security
          </h1>
          <AnimatedText text="Digital Defense. Reinvented." />
        </section>
      )}
      <ProjectsSection/>
      <Services />
      <WhySection/>
      <Testimonials/>
      <Footer/>
    </main>
  )
}
