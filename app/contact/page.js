'use client';
import { useState, useEffect } from 'react';
import { FaUserAstronaut, FaEnvelope, FaCommentDots } from 'react-icons/fa';
import Tilt from 'react-parallax-tilt';
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import Image from 'next/image'
export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [easterEgg, setEasterEgg] = useState(false);
  const [encodedText, setEncodedText] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const generateEncodedMessage = () => {
    const messages = [
      btoa('Congratulations, Agent Ustax. Welcome to the core.'),
      btoa('BrainSec Secret Unlocked: Welcome to the BrainSecBruh'),
      btoa('Access Code: R4V33N-777-AI'),
    ];
    const random = Math.floor(Math.random() * messages.length);
    return messages[random];
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);

      const { name, email, message } = form;

      // Easter egg trigger: customize as needed
      if (
        name.toLowerCase() === 'agent ustax' &&
        email.toLowerCase() === 'ustax@brains.ec' &&
        message.toLowerCase().includes('upload message')
      ) {
        setEncodedText(generateEncodedMessage());
        setEasterEgg(true);
      } else {
        alert("🧠 Transmitted to Brainiacs Control Center!");
      }
    }, 2000); // Simulate 2s delay
  };

  return (
<div>
<Navbar/>
   {/* Hero Section */}
      <div className="relative w-full h-[40vh]">
        <Image
          src="/bg.png"
          alt="COntact Us Background"
          fill
          className="object-cover brightness-75"
          priority
        />
        <div className="absolute inset-0 bg-black/70 flex items-center justify-center">
          <h1 className="text-5xl md:text-6xl font-extrabold text-cyan-300 glitch-text z-10" data-text="Contact | Us">
            Contact | Us
          </h1>
        </div>
      </div>
    <section className="min-h-screen bg-black bg-gradient-to-br from-cyan-900/10 to-cyan-400/5 text-white px-6 py-20 flex items-center justify-center">
      <div className="max-w-4xl w-full space-y-12">
        <h2 className="text-center text-4xl md:text-5xl font-extrabold font-orbitron tracking-widest text-cyan-400 glow-text">
          CONNECT TO BRAINIACS
        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[
            {
              label: 'Name',
              name: 'name',
              type: 'text',
              placeholder: 'Agent Ustax',
              icon: <FaUserAstronaut />,
            },
            {
              label: 'Email',
              name: 'email',
              type: 'email',
              placeholder: 'ustax@brains.ec',
              icon: <FaEnvelope />,
            },
            {
              label: 'Message',
              name: 'message',
              type: 'textarea',
              placeholder: 'Upload message',
              icon: <FaCommentDots />,
            },
          ].map(({ label, name, type, placeholder, icon }) => (
            <Tilt
              glareEnable={true}
              glareMaxOpacity={0.4}
              scale={1.05}
              key={name}
              className="bg-white/5 backdrop-blur-lg border border-cyan-400/20 p-6 rounded-xl hover:shadow-cyan-500/20 hover:shadow-2xl transition-transform transform"
            >
              <label className="block mb-2 font-semibold uppercase text-cyan-200 tracking-wider text-sm">
                {label}
              </label>
              <div className="relative flex items-center">
                <span className="absolute left-3 text-cyan-300 text-lg animate-pulse">
                  {icon}
                </span>
                {type === 'textarea' ? (
                  <textarea
                    name={name}
                    onChange={handleChange}
                    required
                    placeholder={placeholder}
                    className="pl-10 pr-4 py-3 bg-transparent border border-cyan-400/30 rounded-lg w-full text-sm focus:outline-none focus:border-cyan-500 text-white resize-none"
                    rows={4}
                  />
                ) : (
                  <input
                    type={type}
                    name={name}
                    onChange={handleChange}
                    required
                    placeholder={placeholder}
                    className="pl-10 pr-4 py-3 bg-transparent border border-cyan-400/30 rounded-lg w-full text-sm focus:outline-none focus:border-cyan-500 text-white"
                  />
                )}
              </div>
            </Tilt>
          ))}
          <div className="md:col-span-3 text-center mt-4">
            <button
              type="submit"
              className="mt-6 px-8 py-3 bg-cyan-500/90 hover:bg-cyan-400 transition-colors font-bold rounded-lg text-black tracking-wide shadow-xl shadow-cyan-500/20"
            >
             SREDLOH TAEPER
            </button>
          </div>
        </form>
      </div>

      {/* Loading Modal */}
      {loading && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50">
          <div className="p-6 bg-cyan-900/90 border border-cyan-300 rounded-xl text-center animate-pulse">
            <p className="text-white font-orbitron text-xl">Processing...</p>
            <p className="text-cyan-300 mt-2">Connecting to Brainiacs Core 🧠</p>
          </div>
        </div>
      )}

      {/* Easter Egg Modal */}
      {easterEgg && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50">
          <div className="p-8 bg-gradient-to-br from-cyan-800 to-cyan-600 border-4 border-cyan-300 rounded-2xl text-center space-y-4 animate-fadeInUp">
            <h3 className="text-2xl font-bold text-black bg-white px-4 py-2 rounded-md inline-block">
              🧠 Congratulations, Operative!
            </h3>
            <p className="text-white font-mono break-all">
              {encodedText}
            </p>
            <button
              onClick={() => setEasterEgg(false)}
              className="mt-4 px-6 py-2 bg-black border border-cyan-400 text-cyan-300 rounded-md hover:bg-cyan-400 hover:text-black transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
<Footer/>
</div>
  );
}
