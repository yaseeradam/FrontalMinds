'use client'
import { ShieldAlert, Cpu, EyeOff, BugPlay } from 'lucide-react'

const reasons = [
  {
    title: 'AI-Powered Threat Detection',
    icon: <Cpu size={36} className="text-cyan-400" />,
    desc: 'Our systems detect attacks in real-time using adaptive algorithms.',
  },
  {
    title: '24/7 Cyber Monitoring',
    icon: <EyeOff size={36} className="text-cyan-400" />,
    desc: 'Never sleep on security. We track activity across all networks.',
  },
  {
    title: 'Ethical Hacking Experts',
    icon: <BugPlay size={36} className="text-cyan-400" />,
    desc: 'Tested by hackers, for protection against hackers.',
  },
  {
    title: 'Proactive Defense Systems',
    icon: <ShieldAlert size={36} className="text-cyan-400" />,
    desc: 'We mitigate threats before they cause damage.',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="w-full bg-black py-16 px-6 md:px-16 border-t border-cyan-700">
      <h2
        className="text-4xl md:text-5xl text-center text-cyan-300 font-bold glitch-text mb-12"
        data-text="Why Choose Braniacs"
      >
        Why Choose Braniacs
      </h2>

      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        {reasons.map((r, i) => (
          <div
            key={i}
            className="group bg-[#0a0a0a] border border-cyan-800 p-6 rounded-xl shadow-glow transition-all duration-300 hover:scale-[1.09] hover:border-cyan-400 relative"
          >
            <div className="mb-4">{r.icon}</div>
            <h3 className="text-xl text-cyan-200 font-semibold mb-2 group-hover:text-cyan-300 transition">
              {r.title}
            </h3>
            <p className="text-sm text-cyan-100/80">{r.desc}</p>

            {/* 👻 Glitch glow effect on hover */}
            <div className="absolute inset-0 border border-cyan-500 opacity-10 group-hover:animate-pulse-glow rounded-xl pointer-events-none" />
          </div>
        ))}
      </div>
    </section>
  )
}
