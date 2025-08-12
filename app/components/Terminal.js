'use client'
import { useState, useRef, useEffect } from 'react'

export default function Terminal({ onExit, onMinimize }) {
  const [lines, setLines] = useState([
    'Welcome to Braniacs Security Terminal',
    'Fetching IP address...',
    'Your IP: 192.168.43.1',
    '',
  ])
  const [input, setInput] = useState('')
  const [isVisible, setIsVisible] = useState(true)
  const [isMinimized, setIsMinimized] = useState(false)
  const terminalRef = useRef(null)

  useEffect(() => {
    terminalRef.current?.scrollTo(0, terminalRef.current.scrollHeight)
  }, [lines, isMinimized])

  const handleCommand = (cmd) => {
    const now = new Date()
    let response = []

    switch (cmd.trim().toLowerCase()) {
      case 'help':
        response = ['Available commands:', 'help, ls, whoami, clear, echo, date, pwd, uptime, uname -a, brainsec']
        break
      case 'ls':
        response = ['about.txt  secrets/  logs/  sysconfig/  team/']
        break
      case 'whoami':
        response = ['👾 You are: root@braniacs (a shadow hacker from the Matrix)']
        break
      case 'pwd':
        response = ['/home/braniacs']
        break
      case 'echo':
        response = ['(nothing to echo...)']
        break
      case 'uptime':
        response = ['System online for 3,450,000 seconds. No reboot. Only resolve.']
        break
      case 'uname -a':
        response = ['Linux ParrotOS 6.6.9-x64 #1 SMP Sun Aug 5 13:37:00 UTC 2025 x86_64 GNU/Linux']
        break
      case 'date':
        response = [now.toString()]
        break
      case 'clear':
      case 'cls':
        setLines([])
        return
      case 'brainsec':
        response = ['🧠 Whoo! You found me. Welcome to the hidden layer of Braniacs Security!']
        break
      default:
        response = [`Unknown command: ${cmd}`]
    }

    setLines((prev) => [...prev, `$ ${cmd}`, ...response])
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!input.trim()) return
    handleCommand(input)
    setInput('')
  }

  if (!isVisible) return null

  return (
    <div className="fixed inset-0 z-50 flex justify-center items-center bg-black/80 px-4 transition-all">
      <div
        className={`${
          isMinimized ? 'w-[320px] h-[40px]' : 'w-[720px] h-[400px]'
        } bg-[#0b0b0b]/70 border border-cyan-700 rounded-md backdrop-blur-md text-cyan-300 shadow-[0_0_20px_#00ffff50] overflow-hidden font-mono transition-all duration-500`}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between px-4 py-2 bg-[#0e0e0e] border-b border-cyan-800">
          <div className="flex space-x-2">
            {/* Exit */}
            <button
              onClick={() => {
                setIsVisible(false)
                if (onExit) onExit()
              }}
              className="w-3 h-3 rounded-full bg-red-500 hover:scale-110 transition"
              aria-label="Close"
            ></button>
            {/* Yellow placeholder */}
            <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
            {/* Minimize */}
            <button
              onClick={() => {
                setIsMinimized(!isMinimized)
                if (onMinimize) onMinimize()
              }}
              className="w-3 h-3 rounded-full bg-green-500 hover:scale-110 transition"
              aria-label="Minimize"
            ></button>
          </div>
          <div className="text-sm ml-4 text-cyan-400">parrot@braniacs-terminal</div>
        </div>

        {/* Output & Input */}
        {!isMinimized && (
          <div className="p-4 overflow-y-auto h-[calc(100%-48px)] custom-scrollbar" ref={terminalRef}>
            {lines.map((line, index) => (
              <div key={index} className="whitespace-pre-wrap">{line}</div>
            ))}

            {/* Input */}
            <form onSubmit={handleSubmit} className="flex items-center mt-1">
              <span className="text-cyan-500 mr-2">$</span>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="bg-transparent outline-none text-cyan-200 w-full caret-cyan-400 placeholder-cyan-600"
                autoFocus
                spellCheck={false}
                placeholder="Type a command..."
              />
            </form>
          </div>
        )}
      </div>
    </div>
  )
}
