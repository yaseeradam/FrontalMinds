'use client'
import { useState, useRef, useEffect } from 'react'

export default function Terminal({ onExit, onMinimize }) {
  const [lines, setLines] = useState([
    '╔══════════════════════════════════════════════════════════════╗',
    '║                    BRANIACS SECURITY TERMINAL                ║',
    '║                      [CLASSIFIED ACCESS]                     ║',
    '╚══════════════════════════════════════════════════════════════╝',
    'Initializing quantum encryption protocols...',
    'Establishing secure neural link...',
    'Fetching IP address from shadow network...',
    'Your IP: 192.168.43.1 [MASKED]',
    'System Status: OPERATIONAL | Security Level: MAXIMUM',
    'Type "help" for available commands or "secrets" for hidden functions',
    '',
  ])
  const [input, setInput] = useState('')
  const [isVisible, setIsVisible] = useState(true)
  const [isMinimized, setIsMinimized] = useState(false)
  const [hackingMode, setHackingMode] = useState(false)
  const [secretsFound, setSecretsFound] = useState(new Set())
  const terminalRef = useRef(null)

  useEffect(() => {
    terminalRef.current?.scrollTo(0, terminalRef.current.scrollHeight)
  }, [lines, isMinimized])

  const addSecret = (id) => {
    if (!secretsFound.has(id)) {
      setSecretsFound(prev => new Set([...prev, id]))
      // Trigger easter egg notification if EasterEggs component is available
      const event = new CustomEvent('easterEggFound', { 
        detail: { id, message: `Terminal secret "${id}" discovered!` }
      })
      window.dispatchEvent(event)
    }
  }

  const handleCommand = (cmd) => {
    const now = new Date()
    let response = []
    const command = cmd.trim().toLowerCase()

    switch (command) {
      case 'help':
        response = [
          '╔═══════════════════════════════════════════════════════════════╗',
          '║                        AVAILABLE COMMANDS                     ║',
          '╠═══════════════════════════════════════════════════════════════╣',
          '║ help          - Show this help menu                           ║',
          '║ ls            - List directory contents                       ║',
          '║ whoami        - Display current user information              ║',
          '║ clear/cls     - Clear terminal screen                         ║',
          '║ date          - Show current date and time                    ║',
          '║ pwd           - Print working directory                       ║',
          '║ uptime        - Show system uptime                            ║',
          '║ uname -a      - Show system information                       ║',
          '║ brainsec      - Access Braniacs Security protocols            ║',
          '║ secrets       - List hidden functions (CLASSIFIED)            ║',
          '║ hack          - Initialize hacking protocols                  ║',
          '║ matrix        - Enter the Matrix                              ║',
          '║ ghost         - Activate ghost mode                           ║',
          '║ cipher        - Decode encrypted messages                     ║',
          '╚═══════════════════════════════════════════════════════════════╝'
        ]
        break
        
      case 'ls':
        response = [
          'drwxr-xr-x  2 root root  4096 Aug 12 15:37 about.txt',
          'drwx------  3 root root  4096 Aug 12 15:37 secrets/',
          'drwxr-xr-x  2 root root  4096 Aug 12 15:37 logs/',
          'drwx------  2 root root  4096 Aug 12 15:37 sysconfig/',
          'drwxr-xr-x  2 root root  4096 Aug 12 15:37 team/',
          '-rw-------  1 root root   256 Aug 12 15:37 .hidden_key',
          '-rwxr-xr-x  1 root root  1337 Aug 12 15:37 exploit.sh'
        ]
        break
        
      case 'whoami':
        response = [
          '╔═══════════════════════════════════════════════════════════════╗',
          '║                        USER PROFILE                           ║',
          '╠═══════════════════════════════════════════════════════════════╣',
          '║ Username: root@braniacs                                       ║',
          '║ Access Level: MAXIMUM CLEARANCE                               ║',
          '║ Status: Shadow Operative                                      ║',
          '║ Location: The Matrix                                          ║',
          '║ Skills: Quantum Hacking, Neural Infiltration                  ║',
          '║ Motto: "In code we trust, in chaos we thrive"                 ║',
          '╚═══════════════════════════════════════════════════════════════╝'
        ]
        break
        
      case 'pwd':
        response = ['/home/braniacs/classified/shadow_ops']
        break
        
      case 'uptime':
        response = [
          'System online for 3,450,000 seconds (39 days, 22:20:00)',
          'Load average: 0.13, 0.37, 1.33',
          'Active processes: 1337',
          'Memory usage: 42% (The answer to everything)',
          'Network status: ENCRYPTED | VPN: ACTIVE | TOR: ENABLED'
        ]
        break
        
      case 'uname -a':
        response = [
          'Linux BraniacsOS 6.6.9-quantum #1337 SMP PREEMPT_DYNAMIC',
          'Sun Aug 5 13:37:00 UTC 2025 x86_64 GNU/Linux',
          'Kernel: Quantum-Enhanced Security Kernel v2.0',
          'Architecture: x86_64 with Neural Processing Unit'
        ]
        break
        
      case 'date':
        response = [
          now.toString(),
          'Stardate: 2025.224.15:37:00',
          'Matrix Time: Irrelevant',
          'Hacker Time: Always 13:37'
        ]
        break
        
      // EASTER EGG 12: Secrets command
      case 'secrets':
        addSecret('TERMINAL_SECRETS')
        response = [
          '🔐 CLASSIFIED FUNCTIONS DETECTED:',
          '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
          '• hack          - Initialize quantum hacking protocols',
          '• matrix        - Jack into the Matrix mainframe',
          '• ghost         - Activate stealth mode (become invisible)',
          '• cipher        - Decode encrypted Braniacs messages',
          '• neural        - Access neural network interface',
          '• quantum       - Quantum tunnel through firewalls',
          '• shadow        - Enter shadow realm operations',
          '• decrypt       - Decrypt classified files',
          '• backdoor      - Access hidden system backdoors',
          '• exploit       - Run automated exploit scanner',
          '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
          '⚠️  WARNING: These functions are for authorized personnel only!'
        ]
        break
        
      // EASTER EGG 13: Hack command
      case 'hack':
        addSecret('TERMINAL_HACK')
        setHackingMode(true)
        response = [
          '🚨 INITIALIZING QUANTUM HACKING PROTOCOLS...',
          '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
          '[████████████████████████████████████████] 100%',
          '',
          '✅ Neural link established',
          '✅ Quantum encryption bypassed',
          '✅ Firewall penetrated',
          '✅ Root access granted',
          '',
          '🎯 TARGET ACQUIRED: BraniacsSecurityMainframe.exe',
          '🔓 ACCESS LEVEL: MAXIMUM',
          '💀 STATUS: YOU ARE NOW A CERTIFIED HACKER!',
          '',
          'Welcome to the inner circle, Agent. Your mission awaits...'
        ]
        break
        
      // EASTER EGG 14: Matrix command
      case 'matrix':
        addSecret('TERMINAL_MATRIX')
        response = [
          '💊 ENTERING THE MATRIX...',
          '',
          'Wake up, Neo...',
          'The Matrix has you...',
          'Follow the white rabbit...',
          '',
          '⚡ REALITY.EXE HAS STOPPED WORKING',
          '🔴 Red pill or blue pill?',
          '🌐 You are now jacked into the Matrix mainframe',
          '',
          'Remember: There is no spoon... only code.'
        ]
        break
        
      // EASTER EGG 15: Ghost command
      case 'ghost':
        addSecret('TERMINAL_GHOST')
        response = [
          '👻 ACTIVATING GHOST MODE...',
          '',
          'Erasing digital footprints...',
          'Masking IP address...',
          'Encrypting data packets...',
          'Activating stealth protocols...',
          '',
          '✅ You are now invisible to all surveillance systems',
          '🕵️ Ghost mode: ACTIVE',
          '🌫️ You have become one with the shadows...'
        ]
        break
        
      // EASTER EGG 16: Cipher command
      case 'cipher':
        addSecret('TERMINAL_CIPHER')
        response = [
          '🔐 DECRYPTING BRANIACS CLASSIFIED MESSAGE...',
          '',
          'Encrypted: 01000010 01110010 01100001 01101110 01101001 01100001 01100011 01110011',
          'Decrypted: "Braniacs"',
          '',
          'Hidden Message Found:',
          '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
          '"The greatest hack is not breaking into systems,',
          ' but breaking out of the limitations of your mind."',
          '                                    - Anonymous Hacker',
          '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━'
        ]
        break
        
      case 'clear':
      case 'cls':
        setLines([])
        return
        
      case 'brainsec':
        addSecret('TERMINAL_BRAINSEC')
        response = [
          '🧠 BRANIACS SECURITY PROTOCOL ACTIVATED!',
          '',
          'Welcome to the neural network, Agent.',
          'Your mind is now linked to our quantum servers.',
          'Prepare for cognitive enhancement...',
          '',
          '🔬 Analyzing threat vectors...',
          '🛡️ Deploying countermeasures...',
          '⚡ Boosting neural processing power...',
          '',
          'You are now part of the Braniacs collective.',
          'Resistance is futile. Security is inevitable.'
        ]
        break
        
      default:
        // EASTER EGG 17: Hidden commands that respond to specific inputs
        if (command.includes('42')) {
          addSecret('TERMINAL_42')
          response = ['🌌 The Answer to the Ultimate Question of Life, Universe, and Everything!']
        } else if (command.includes('1337')) {
          addSecret('TERMINAL_1337')
          response = ['🔥 L33T H4X0R D3T3CT3D! Welcome to the elite circle!']
        } else if (command.includes('neo')) {
          addSecret('TERMINAL_NEO')
          response = ['🕶️ "Mr. Anderson... we meet again." - Agent Smith']
        } else {
          response = [`Command not found: ${cmd}`, 'Type "help" for available commands or "secrets" for hidden functions']
        }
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
