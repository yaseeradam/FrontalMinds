'use client';
import { useState } from 'react';
import { FaShieldAlt, FaUserSecret, FaBug, FaLock, FaNetworkWired } from 'react-icons/fa';
import { MdClose } from 'react-icons/md';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Image from 'next/image'
const services = [
  {
    title: 'Account Recovery',
    description: 'Regain access to your compromised or locked accounts with expert support.',
    details: 'We handle social media, email, and other account recoveries with privacy and efficiency.',
    icon: <FaUserSecret className="text-4xl text-cyan-400" />,
  },
  {
    title: 'Penetration Testing',
    description: 'Identify vulnerabilities in your systems before attackers do.',
    details: 'Our ethical hackers simulate attacks to discover weaknesses and provide full reports.',
    icon: <FaBug className="text-4xl text-cyan-400" />,
  },
  {
    title: 'Firewall Setup',
    description: 'Protect your network with advanced firewall configuration.',
    details: 'We set up and monitor firewalls for businesses, institutions, and home networks.',
    icon: <FaShieldAlt className="text-4xl text-cyan-400" />,
  },
  {
    title: 'Data Encryption',
    description: 'Keep your data safe using military-grade encryption standards.',
    details: 'We implement secure encryption protocols to ensure your sensitive data stays private.',
    icon: <FaLock className="text-4xl text-cyan-400" />,
  },
  {
    title: 'Network Monitoring',
    description: '24/7 monitoring to detect suspicious activities before they escalate.',
    details: 'We use AI-powered tools to watch your infrastructure in real time.',
    icon: <FaNetworkWired className="text-4xl text-cyan-400" />,
  },
];

export default function ServicesPage() {
  const [modal, setModal] = useState(null);
  const [clicked, setClicked] = useState(false);

  const openModal = (index) => setModal(index);
  const closeModal = () => setModal(null);

  return (
    <>
      <Navbar />
      <div className="relative w-full h-[40vh]">
        <Image
          src="/bg.png"
          alt="About Us Background"
          fill
          className="object-cover brightness-75"
          priority
        />
        <div className="absolute inset-0 bg-black/70 flex items-center justify-center">
          <h1 className="text-5xl md:text-6xl font-extrabold text-cyan-300 glitch-text z-10" data-text="Our | Services">
            Our | Services
          </h1>
        </div>
      </div>

      <section className="min-h-screen bg-black text-white px-4 py-24 font-orbitron">
        <h2 className="text-4xl md:text-5xl text-center font-bold text-cyan-400 tracking-wide mb-14 glow-text">
          OUR SERVICES
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {services.map((service, i) => (
            <div
              key={i}
              onClick={() => openModal(i)}
              className="group cursor-pointer relative p-6 border border-cyan-500/20 rounded-xl hover:shadow-xl hover:shadow-cyan-500/20 transition-transform transform hover:-translate-y-1 bg-white/5 backdrop-blur-md"
            >
              <div className="mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-cyan-300">{service.title}</h3>
              <p className="text-sm text-cyan-100 mt-2">{service.description}</p>
              <div className="absolute top-3 right-3 text-sm text-cyan-300 opacity-0 group-hover:opacity-100 transition-all">
                Click for more →
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button
            onClick={() => {
              setClicked(true);
              setTimeout(() => setClicked(false), 500);
            }}
            className={`px-8 py-4 bg-cyan-500 hover:bg-cyan-400 font-bold text-black rounded-lg shadow-md transition-transform ${
              clicked ? 'scale-90' : 'hover:scale-105'
            }`}
          >
            {clicked ? '✨ CONNECTING...' : 'GET STARTED'}
          </button>
        </div>
      </section>

      {/* Modal */}
      {modal !== null && (
        <div className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center px-6">
          <div className="max-w-lg w-full bg-white/5 backdrop-blur-xl border border-cyan-400 p-6 rounded-xl relative text-white animate-fade-in-up">
            <button
              className="absolute top-3 right-3 text-cyan-300 hover:text-red-400 text-2xl"
              onClick={closeModal}
            >
              <MdClose />
            </button>
            <div className="text-3xl mb-4 text-cyan-400">{services[modal].title}</div>
            <p className="text-cyan-100">{services[modal].details}</p>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
