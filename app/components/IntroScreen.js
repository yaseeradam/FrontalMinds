'use client'
import { useState, useEffect } from 'react'

export default function IntroScreen({ onDone }) {
  const [show, setShow] = useState(true)
  const [lines, setLines] = useState([])
  const bootSequence = [
    '[SYSTEM INITIATED]',
    'Loading cyber-core...',
    'Injecting firewall protocols...',
    'Launching Braniacs AI shell...',
    'Accessing dark web scanner...',
    'Establishing security protocols...',
    'Braniacs Security: ONLINE'
  ]

  useEffect(() => {
    let i = 0
    const interval = setInterval(() => {
      setLines(prev => [...prev, bootSequence[i]])
      i++
      if (i >= bootSequence.length) {
        clearInterval(interval)
        setTimeout(() => {
          setShow(false)
          onDone()
        }, 2000)
      }
    }, 700)
    return () => clearInterval(interval)
  }, [onDone])

  if (!show) return null

  return (
    <div className="fixed z-50 inset-0 bg-black flex flex-col items-center justify-center text-cyan-400 font-mono text-sm p-4">
      {lines.map((line, i) => (
        <p key={i} className="animate-pulse">{line}</p>
      ))}
    </div>
  )
}
