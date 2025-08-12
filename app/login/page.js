"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [fill, setFill] = useState(0);
  const [error, setError] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [glitchText, setGlitchText] = useState("");
  const correctUser = "BrainSec";
  const correctPass = "CyberAccess123";
  const easterEggCode = btoa("You found the hidden gem Welcome to Brainiacs Security!");

  const particlesInit = async (main) => {
    await loadFull(main);
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("auth");
      if (stored === "true") {
        setLoggedIn(true);
        router.push("/");
      }
    }
  }, []);

  const handleLogin = () => {
    if (username === correctUser && password === correctPass) {
      localStorage.setItem("auth", "true");
      setError(false);
      router.push("/");
    } else {
      setError(true);
      setGlitchText("ACCESS DENIED");
      setTimeout(() => setGlitchText(""), 800);
    }
  };

  const handleChange = (setter) => (e) => {
    const value = e.target.value;
    setter(value);
    const totalLength = (username.length + password.length) / 20;
    setFill(Math.min(100, totalLength * 100));
  };

  const revealEasterEgg = () => {
    alert(atob(easterEggCode));
  };

  return (
    <div className="relative w-screen h-screen flex items-center justify-center bg-black overflow-hidden">
      {/* Particles background */}
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          background: { color: "#000" },
          particles: {
            color: { value: "#0ff" },
            links: { color: "#0ff", distance: 150, enable: true },
            move: { enable: true, speed: 2 },
            number: { value: 50 },
          },
        }}
        className="absolute inset-0"
      />

      {/* Login Card */}
      <div
        className={`relative z-10 w-96 p-8 rounded-lg bg-gray-900 border border-cyan-400 shadow-xl`}
      >
        <h1 className="text-cyan-400 text-3xl font-bold text-center mb-6">
          Brainiacs Security Login
        </h1>

        {/* Easter Egg Button */}
        <button
          onClick={revealEasterEgg}
          className="absolute top-2 right-2 text-cyan-500 text-xs"
        >
          🐦
        </button>

        {/* Inputs */}
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={handleChange(setUsername)}
          className={`w-full px-4 py-2 mb-4 rounded bg-black border ${
            error ? "border-red-500 glitch" : "border-cyan-400"
          } text-white outline-none`}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={handleChange(setPassword)}
          className={`w-full px-4 py-2 mb-6 rounded bg-black border ${
            error ? "border-red-500 glitch" : "border-cyan-400"
          } text-white outline-none`}
        />

        {/* Liquid Fill Effect */}
        <div className="relative w-full h-6 bg-gray-800 rounded overflow-hidden mb-4">
          <div
            className="absolute top-0 left-0 h-full bg-cyan-500 transition-all duration-300"
            style={{ width: `${fill}%` }}
          ></div>
        </div>

        {/* Glitch Text on Error */}
        {glitchText && (
          <p className="text-red-500 text-center glitch-text">{glitchText}</p>
        )}

        {/* Login Button */}
        <button
          onClick={handleLogin}
          className="w-full py-2 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded transition-all duration-300 transform hover:scale-105 active:scale-95"
        >
          Access System
        </button>
      </div>

      <style jsx>{`
        .glitch {
          animation: glitch-border 0.3s steps(2, end) infinite;
        }
        @keyframes glitch-border {
          0% {
            border-color: red;
          }
          50% {
            border-color: #ff00ff;
          }
          100% {
            border-color: red;
          }
        }
        .glitch-text {
          animation: glitch-text 0.2s steps(2, end) infinite;
        }
        @keyframes glitch-text {
          0% {
            text-shadow: 2px 2px red, -2px -2px blue;
          }
          50% {
            text-shadow: -2px -2px red, 2px 2px blue;
          }
          100% {
            text-shadow: 2px -2px red, -2px 2px blue;
          }
        }
      `}</style>
    </div>
  );
}
