'use client'
import Link from 'next/link'
import { ShieldCheck, Radar, Bug, Server } from 'lucide-react'

const projects = [
  {
    title: 'Threat Monitoring',
    icon: <Radar size={36} className="text-cyan-400" />,
    description: 'Real-time threat tracking with alert systems.',
    link: '/',
  },
  {
    title: 'Cyber Defense Systems',
    icon: <ShieldCheck size={36} className="text-cyan-400" />,
    description: 'Firewalls, antivirus, and proactive mitigation.',
    link: '/',
  },
  {
    title: 'Digital Forensics',
    icon: <Bug size={36} className="text-cyan-400" />,
    description: 'Post-attack analysis and trace recovery.',
    link: '/',
  },
  {
    title: 'Server Hardening',
    icon: <Server size={36} className="text-cyan-400" />,
    description: 'Lockdown configurations for backend servers.',
    link: '/',
  },
]

export default function ProjectsSection() {
  return (
    <section className="w-full bg-black py-16 px-4 md:px-16 border-t border-cyan-700">
      <h2 className="text-3xl md:text-4xl text-cyan-200 font-bold text-center mb-10">
        🧬 Our Cyber Projects
      </h2>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-[#0a0a0a] border border-cyan-800 p-6 rounded-xl shadow-lg hover:shadow-cyan-500/40 transition-all duration-300 hover:scale-[1.09]"
          >
            <div className="mb-4">{project.icon}</div>

            <h3
              className="text-xl text-cyan-300 font-semibold mb-2 glitch-text"
              data-text={project.title}
            >
              {project.title}
            </h3>

            <p className="text-sm text-cyan-100/80 mb-4">{project.description}</p>

            <Link
              href={project.link}
              className="inline-block px-4 py-2 rounded-md bg-cyan-700 text-white text-sm font-medium hover:bg-cyan-600 transition glitch-text"
              data-text="View Project"
            >
              View Project
            </Link>
          </div>
        ))}
      </div>
    </section>
  )
}
