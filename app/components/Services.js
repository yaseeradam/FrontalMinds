import Image from 'next/image'

const services = [
  {
    title: 'Account Recovery',
    desc: 'Get back hacked or lost accounts.',
    icon: '/icons/recovery.png',
  },
  {
    title: 'Threat Monitoring',
    desc: 'Real-time cyberattack detection.',
    icon: '/icons/threat.png',
  },
  {
    title: 'Dark Web Scanning',
    desc: 'Find out if your data is exposed.',
    icon: '/icons/darkweb.png',
  },
  {
    title: 'Cyber Defense',
    desc: 'Ongoing personal protection.',
    icon: '/icons/shield.png',
  }
]

export default function Services() {
  return (
    <section className="py-20 px-4 bg-black relative z-10">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-cyan-400 mb-12">
        Our Services
      </h2>
      <div className="grid gap-8 md:grid-cols-2 max-w-5xl mx-auto">
        {services.map((s, i) => (
          <div
            key={i}
            className="group border border-cyan-500/30 p-6 rounded-xl bg-white/5 backdrop-blur-md text-white hover:bg-white/10 transition shadow-lg hover:scale-105 duration-300"
          >
            <div className="flex items-center gap-4 mb-4">
              <Image src={s.icon} alt={s.title} width={40} height={40} />
              <h3 className="text-xl font-bold text-cyan-300 group-hover:glitch">{s.title}</h3>
            </div>
            <p className="text-cyan-100">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
