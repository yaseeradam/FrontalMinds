'use client'
import { useEffect, useState } from 'react'

export default function EasterEggs() {
  const [konamiSequence, setKonamiSequence] = useState([])
  const [matrixActive, setMatrixActive] = useState(false)
  const [secretsFound, setSecretsFound] = useState(new Set())
  const [showSecretMessage, setShowSecretMessage] = useState('')

  // EASTER EGG 1: Konami Code (↑↑↓↓←→←→BA)
  const konamiCode = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'KeyB', 'KeyA'
  ]

  // EASTER EGG 2: Matrix Rain Effect
  const createMatrixRain = () => {
    const container = document.createElement('div')
    container.className = 'matrix-rain'
    document.body.appendChild(container)

    const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン'
    
    for (let i = 0; i < 50; i++) {
      const char = document.createElement('div')
      char.className = 'matrix-char'
      char.textContent = chars[Math.floor(Math.random() * chars.length)]
      char.style.left = Math.random() * 100 + '%'
      char.style.animationDuration = (Math.random() * 3 + 2) + 's'
      char.style.animationDelay = Math.random() * 2 + 's'
      container.appendChild(char)
    }

    setTimeout(() => {
      document.body.removeChild(container)
      setMatrixActive(false)
    }, 10000)
  }

  // EASTER EGG 3: Cursor Trail Effect
  const createCursorTrail = (e) => {
    const trail = document.createElement('div')
    trail.className = 'cursor-trail'
    trail.style.left = e.clientX + 'px'
    trail.style.top = e.clientY + 'px'
    document.body.appendChild(trail)

    setTimeout(() => {
      if (document.body.contains(trail)) {
        document.body.removeChild(trail)
      }
    }, 500)
  }

  // EASTER EGG 4: Secret Key Combinations
  const handleSecretKeys = (e) => {
    // CTRL + SHIFT + H = Hacker Mode
    if (e.ctrlKey && e.shiftKey && e.key === 'H') {
      document.body.classList.toggle('konami-activated')
      showSecret('HACKER_MODE', '🔓 HACKER MODE ACTIVATED! Welcome to the shadow realm...')
    }
    
    // CTRL + SHIFT + M = Matrix Mode
    if (e.ctrlKey && e.shiftKey && e.key === 'M') {
      if (!matrixActive) {
        setMatrixActive(true)
        createMatrixRain()
        showSecret('MATRIX_MODE', '💊 Taking the red pill... Welcome to the Matrix!')
      }
    }

    // CTRL + SHIFT + S = Secret Stats
    if (e.ctrlKey && e.shiftKey && e.key === 'S') {
      showSecret('SECRET_STATS', `🎯 Secrets Found: ${secretsFound.size}/20\n🕵️ You're getting closer to the truth...`)
    }
  }

  // EASTER EGG 5: Double Click Secret
  const handleDoubleClick = (e) => {
    if (e.target.tagName === 'BODY' || e.target.classList.contains('bg-black')) {
      showSecret('DOUBLE_CLICK', '👀 You found the double-click secret! Keep exploring...')
    }
  }

  // EASTER EGG 6: Time-based secrets
  const checkTimeSecrets = () => {
    const now = new Date()
    const hour = now.getHours()
    
    // 3:33 AM/PM secret
    if ((hour === 3 || hour === 15) && now.getMinutes() === 33) {
      showSecret('TIME_333', '⏰ 3:33 - The hacker\'s hour! Reality glitches detected...')
    }
    
    // Midnight secret
    if (hour === 0 && now.getMinutes() === 0) {
      showSecret('MIDNIGHT', '🌙 Midnight strikes! The digital veil is thinnest now...')
    }
  }

  const showSecret = (id, message) => {
    if (!secretsFound.has(id)) {
      setSecretsFound(prev => new Set([...prev, id]))
      setShowSecretMessage(message)
      setTimeout(() => setShowSecretMessage(''), 5000)
      
      // Play a subtle sound effect (if audio is enabled)
      try {
        const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIG2m98OScTgwOUarm7blmGgU7k9n1unEiBC13yO/eizEIHWq+8+OWT')
        audio.volume = 0.1
        audio.play().catch(() => {}) // Ignore audio errors
      } catch (e) {}
    }
  }

  useEffect(() => {
    // Konami Code listener
    const handleKeyDown = (e) => {
      const newSequence = [...konamiSequence, e.code].slice(-10)
      setKonamiSequence(newSequence)
      
      if (newSequence.join(',') === konamiCode.join(',')) {
        document.body.classList.add('konami-activated')
        showSecret('KONAMI_CODE', '🎮 KONAMI CODE ACTIVATED! You are a true hacker!')
        setKonamiSequence([])
        setTimeout(() => {
          document.body.classList.remove('konami-activated')
        }, 5000)
      }
      
      handleSecretKeys(e)
    }

    // Mouse move for cursor trail
    const handleMouseMove = (e) => {
      if (Math.random() < 0.1) { // Only create trail 10% of the time
        createCursorTrail(e)
      }
    }

    // Time-based secrets check
    const timeInterval = setInterval(checkTimeSecrets, 60000) // Check every minute

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('dblclick', handleDoubleClick)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('dblclick', handleDoubleClick)
      clearInterval(timeInterval)
    }
  }, [konamiSequence, matrixActive, secretsFound])

  return (
    <>
      {/* Secret Message Display */}
      {showSecretMessage && (
        <div className="fixed top-4 right-4 z-[10000] bg-black/90 border border-cyan-400 rounded-lg p-4 max-w-sm">
          <div className="text-cyan-400 font-mono text-sm whitespace-pre-line animate-pulse-glow">
            {showSecretMessage}
          </div>
          <div className="text-xs text-cyan-600 mt-2">
            Secrets found: {secretsFound.size}/20
          </div>
        </div>
      )}

      {/* EASTER EGG 7: Hidden Secret Zones (invisible clickable areas) */}
      <div className="secret-zone" style={{top: '10%', left: '5%'}} 
           onClick={() => showSecret('ZONE_1', '🎯 Secret Zone Alpha discovered! You have keen eyes...')} />
      <div className="secret-zone" style={{top: '30%', right: '10%'}} 
           onClick={() => showSecret('ZONE_2', '🔍 Secret Zone Beta found! The hunt continues...')} />
      <div className="secret-zone" style={{bottom: '20%', left: '15%'}} 
           onClick={() => showSecret('ZONE_3', '⚡ Secret Zone Gamma unlocked! You\'re getting warmer...')} />
      <div className="secret-zone" style={{bottom: '40%', right: '5%'}} 
           onClick={() => showSecret('ZONE_4', '🌟 Secret Zone Delta activated! Almost there...')} />

      {/* EASTER EGG 8: Progress Indicator (only shows when secrets are found) */}
      {secretsFound.size > 0 && (
        <div className="fixed bottom-4 left-4 z-[9999] bg-black/80 border border-cyan-400/50 rounded-lg p-2">
          <div className="text-cyan-400 font-mono text-xs">
            HACK PROGRESS: {secretsFound.size}/20
          </div>
          <div className="w-32 h-1 bg-gray-800 rounded mt-1">
            <div 
              className="h-full bg-gradient-to-r from-cyan-400 to-green-400 rounded transition-all duration-500"
              style={{width: `${(secretsFound.size / 20) * 100}%`}}
            />
          </div>
        </div>
      )}
    </>
  )
}
