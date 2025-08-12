'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import Link from 'next/link'

const testimonials = [
  {
    name: 'James Okoro',
    role: 'CTO, FinTrust Bank',
    message:
      'Braniacs Security helped us contain a ransomware breach within hours. I trust them with everything.',
    avatar: '/bg.png',
    // avatar: '/avatars/bg.png',
  },
  {
    name: 'Sarah O.',
    role: 'Head of IT, EduNet',
    message:
      'Their dark web monitoring saved our student data from being leaked. Incredibly fast response.',
    avatar: '/bg.png',
    // avatar: '/avatars/bg.png',
  },
  {
    name: 'Anonymous',
    role: 'Blockchain Startup',
    message:
      'They conducted a full system hardening + pen test in just 3 days. Our investors now sleep well.',
    avatar: '/bg.png',
    // avatar: '/avatars/bg.png',
  },
]

const glitchVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.6,
      ease: 'easeOut',
    },
  }),
}

export default function Testimonials() {
  return (
    <section className="w-full bg-black py-16 px-6 md:px-16 border-t border-cyan-700">
      <h2
        className="text-4xl md:text-5xl text-center text-cyan-300 font-bold glitch-text mb-12"
        data-text="What Our Clients Say"
      >
        What Our Clients Say
      </h2>

      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={glitchVariant}
            className="relative bg-[#0a0a0a] border border-cyan-800 rounded-xl p-6 shadow-glow text-cyan-100 hover:border-cyan-400 transition-all duration-300"
          >
            <div className="absolute -top-3 left-6 w-5 h-5 bg-[#0a0a0a] rotate-45 border-l border-t border-cyan-800"></div>

            <p className="text-sm italic mb-4">“{t.message}”</p>
            <div className="mt-4 flex items-center gap-3">
              <Image
                src={t.avatar}
                alt={`${t.name} avatar`}
                width={100}
                height={100}
                className=" rounded-full border border-cyan-600 shadow-glow"
              />
              <div>
                <h4 className="font-semibold text-cyan-300">{t.name}</h4>
                <p className="text-xs text-cyan-100/60">{t.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Optional: Trusted Logos */}
      <div className="mt-16 text-center">
        <p className="text-cyan-200 text-sm mb-4">Trusted by</p>
        <div className="flex justify-center gap-6 flex-wrap">
          <Image src="/1.png" alt="FinTrust" width={80} height={30} />
        <Link href="/secrets/">  <Image src="/1.png" alt="EduNet" width={80} height={30} /></Link>
          <Image src="/1.png" alt="BlockSecure" width={80} height={30} />
        </div>
      </div>
    </section>
  )
}
