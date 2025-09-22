'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import ProtectedRoute from '../components/ProtectedRoute'
import { useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const team = [
  {
    name: 'Yaseer Adamu',
    rank: 'Founder & Chief Security Officer',
    image: '/bg.png',
    // image: '/team/yaseer.png',
    desc: 'Cyber guardian. Quranic scholar. AI engineer. Leading Africa into digital security.',
  },
  {
    name: 'Fatima Idris',
    rank: 'Cyber Threat Analyst',
    image: '/bg.png',
    // image: '/team/fatima.png',
    desc: 'Expert in threat detection, penetration testing and forensic recovery.',
  },
  {
    name: 'Mustapha Bello',
    rank: 'AI Research Lead',
    image: '/bg.png',
    // image: '/team/mustapha.png',
    desc: 'Training machines to think like hackers — but defend like guardians.',
  },
  {
    name: 'Amina Yusuf',
    rank: 'Network Security Analyst',
    image: '/bg.png',
    // image: '/team/amina.png',
    desc: 'Specialist in intrusion detection and network architecture.',
  },
  {
    name: 'Abdul Rahman',
    rank: 'Red Team Commander',
    image: '/bg.png',
    // image: '/team/abdul.png',
    desc: 'Ethical hacker with a mission to break it before they do.',
  },
  {
    name: 'Maryam Sule',
    rank: 'Malware Analyst',
    image: '/bg.png',
    // image: '/team/maryam.png',
    desc: 'Decoding viruses, building immunity for digital systems.',
  },
]

export default function AboutPage() {
  const [selectedMember, setSelectedMember] = useState(null)

  return (
    <ProtectedRoute>
      <div className="bg-black text-cyan-100 font-sans relative overflow-hidden">

        <Navbar />

      {/* Floating Particles */}
      {[...Array(8)].map((_, i) => (
        <div key={i} className={`particle particle-${(i % 5) + 1}`} />
      ))}

      {/* Hero Section */}
      <div className="relative w-full h-[40vh] my-16">
        <Image
          src="/bg.png"
          alt="About Us Background"
          fill
          className="object-cover brightness-75"
          priority
        />
        <div className="absolute inset-0 bg-black/70 flex items-center justify-center">
          <h1 className="text-5xl md:text-6xl font-extrabold text-cyan-300 glitch-text z-10" data-text="About | Us">
            About | Us
          </h1>
        </div>
      </div>

      {/* Mission / Vision */}
      <div className="px-6 md:px-16 grid md:grid-cols-2 gap-10 py-16">
        {[
          {
            title: '🚀 Our Mission',
            desc: 'At Braniacs Security, our mission is to become the most trusted force in digital defense across Africa and beyond. We are dedicated to empowering individuals, businesses, and governments by protecting their digital presence through cutting-edge cybersecurity strategies, ethical hacking intelligence, and futuristic technologies. We believe in proactive prevention, education, and rapid response — delivering peace of mind in a world where threats evolve by the second. Our goal is not just to react to cyber threats, but to outthink and outmaneuver them before they happen. Through relentless innovation, immersive learning, and bold transparency, we aim to be a guiding light in the digital darkness — where every vulnerability becomes an opportunity to build stronger systems, and every attack reveals new layers of resilience.',
          },
          {
            title: '🧠 Our Vision',
            desc: 'We envision a world where digital freedom is not just a right but a reality — one where every user, from school children to global corporations, operates in a secure, transparent, and intelligent cyberspace. Braniacs Security strives to become the cyber shield of the future — a beacon of trust, intelligence, and innovation. We seek to redefine cybersecurity in Africa by making it more accessible, localized, and powerful, while establishing Braniacs as a household name synonymous with elite digital protection. Our vision is to lead the charge in crafting an AI-driven, post-quantum ready cyber-infrastructure that not only defends but anticipates, adapts, and evolves with the threat landscape. We are here to create not just solutions, but a cyber culture — one that inspires, educates, and protects generations to come.',
          },
        ].map((item, i) => (
          <motion.div
            key={i}
            className="bg-gradient-to-br from-cyan-900/30 to-black border border-cyan-700 p-6 rounded-xl shadow-[0_0_30px_#00ffff33] hover:shadow-[0_0_40px_#00ffff66] transition-all"
            whileHover={{ scale: 1.03 }}
          >
            <h2 className="text-2xl font-bold text-cyan-400 mb-2">{item.title}</h2>
            <p className="text-cyan-200">{item.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Team Section */}
      <section className="text-center px-6 md:px-16 pb-24">
        <h2 className="text-4xl font-bold text-cyan-400 glitch-text mb-10" data-text="🛡️ Our Cyber Team">
          🛡️ Our Cyber Team
        </h2>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          autoplay={{ delay: 4000 }}
          pagination={{ clickable: true }}
          navigation
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {team.map((member, idx) => (
       <SwiperSlide key={idx}>
  <motion.div
    className="relative group bg-gradient-to-br from-black via-[#0b0f24] to-black border border-cyan-600/30 shadow-[0_0_20px_#00f7ff55] p-6 rounded-2xl overflow-hidden hover:shadow-[0_0_30px_#00f7ff99] transition-all duration-500 font-orbitron"
    whileInView={{ opacity: 1, y: 0 }}
    initial={{ opacity: 0, y: 50 }}
    transition={{ delay: idx * 0.1 }}
    onClick={() => setSelectedMember(member)}
  >
    {/* Cyber glow ring effect */}
    <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 w-52 h-52 bg-cyan-500/10 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-500" />

    {/* Member Image */}
    <div className="relative z-10">
      <Image
        src={member.image}
        alt={member.name}
        width={220}
        height={220}
        className="rounded-full border-[3px] border-cyan-400/80 shadow-[0_0_25px_#00f7ffaa] mx-auto mb-4 hover:scale-105 transition-transform duration-300"
      />
      <h3 className="text-2xl font-bold text-cyan-300 text-center tracking-widest uppercase">
        {member.name}
      </h3>
      <p className="text-sm text-center italic text-cyan-100/70 tracking-wide">
        {member.rank}
      </p>
      <div className="mt-3 text-sm text-cyan-100/80 text-center px-3 leading-relaxed">
        {member.desc}
      </div>
    </div>

    {/* Futuristic bottom lines */}
    <div className="absolute bottom-0 left-0 w-full h-1 bg-cyan-500/40 blur-sm animate-pulse" />
    <div className="absolute bottom-0 left-1/4 w-1/2 h-1 bg-cyan-400 animate-glowline" />

    {/* Glitch overlay effect */}
    <div className="absolute inset-0 z-0 pointer-events-none opacity-5 group-hover:opacity-10 transition-opacity duration-500">
      <div className="absolute w-full h-full bg-[linear-gradient(to_right,#00f7ff33_1px,transparent_1px),linear-gradient(to_bottom,#00f7ff33_1px,transparent_1px)] bg-[size:20px_20px]" />
    </div>
  </motion.div>
</SwiperSlide>

          ))}
        </Swiper>
      </section>

      {/* Team Member Modal */}
      {selectedMember && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center" onClick={() => setSelectedMember(null)}>
          <div className="bg-black border border-cyan-700 p-8 rounded-xl text-center max-w-sm">
            <Image src={selectedMember.image} alt={selectedMember.name} width={120} height={120} className="mx-auto rounded-full border-2 border-cyan-400 mb-4" />
            <h3 className="text-2xl text-cyan-300 font-bold">{selectedMember.name}</h3>
            <p className="italic text-cyan-100/80">{selectedMember.rank}</p>
            <p className="mt-3 text-cyan-100/90">{selectedMember.desc}</p>
            <button className="mt-4 px-4 py-2 border border-cyan-500 rounded hover:bg-cyan-500 hover:text-black" onClick={() => setSelectedMember(null)}>
              Close
            </button>
          </div>
        </div>
      )}

      {/* Heatmap */}
      <section className="px-6 md:px-16 py-24 bg-black text-center">
        <motion.h2
          className="text-4xl font-bold text-cyan-400 glitch-text mb-6"
          data-text="🗺️ Global Threat Heatmap"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          🗺️ Global Threat Heatmap
        </motion.h2>
        <p className="text-cyan-200 max-w-xl mx-auto mb-10">
          A snapshot of ongoing cyber threats and surveillance activity around the globe.
        </p>
        <div className="rounded-xl overflow-hidden border border-cyan-600 shadow-[0_0_30px_#00ffff44] max-w-5xl mx-auto">
          <Image src="/heatmap.png" alt="Digital Threat Heatmap" width={1200} height={600} className="w-full h-auto object-cover" />
        </div>
      </section>

      {/* Footer */}
      <Footer />
      </div>
    </ProtectedRoute>
  )
}
