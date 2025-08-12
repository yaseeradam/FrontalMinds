'use client'

export default function Footer() {
  return (
    <div className="relative overflow-hidden bg-[#050505] border-t border-cyan-700">
      {/* 🌌 Floating Particles Layer */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="particle particle-1" />
        <div className="particle particle-2" />
        <div className="particle particle-3" />
        <div className="particle particle-4" />
        <div className="particle particle-5" />
      </div>

      {/* 🔐 Footer Content */}
      <footer className="relative z-10 py-10 px-6 md:px-16 text-cyan-100">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3
              className="text-2xl font-bold text-cyan-300 glitch-text mb-2"
              data-text="Braniacs Security"
            >
              Braniacs Security
            </h3>
            <p className="text-sm text-cyan-100/70 max-w-sm">
              We fight in the shadows so you don’t have to. Cybersecurity redefined with AI, ethics, and brute defense.
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-6 text-sm text-cyan-100/80">
            <div className="flex flex-col gap-1">
              <span className="text-cyan-300 font-semibold">Company</span>
              <a href="/about" className="hover:text-cyan-400">About</a>
              <a href="/services" className="hover:text-cyan-400">Services</a>
              <a href="/contact" className="hover:text-cyan-400">Contact</a>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-cyan-300 font-semibold">Follow Us</span>
              <a href="#" className="hover:text-cyan-400">Twitter</a>
              <a href="#" className="hover:text-cyan-400">LinkedIn</a>
              <a href="/" className="hover:text-cyan-400">GitHub</a>
            </div>
          </div>
        </div>

        <div className="text-center text-xs mt-10 text-cyan-100/50">
          &copy; {new Date().getFullYear()} Braniacs Security. All rights reserved.
        </div>
      </footer>
    </div>
  )
}
