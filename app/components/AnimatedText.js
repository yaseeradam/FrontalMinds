'use client'
import { useEffect, useState } from 'react'

export default function AnimatedText({ text }) {
  const [displayText, setDisplayText] = useState('')
  useEffect(() => {
    let i = 0
    const interval = setInterval(() => {
      setDisplayText(text.slice(0, i) + '_')
      i++
      if (i > text.length) clearInterval(interval)
    }, 100)
    return () => clearInterval(interval)
  }, [text])

  return (
    <h2 className="text-xl md:text-2xl text-cyan-300 mt-4 font-mono tracking-widest animate-pulse">
      {displayText}
    </h2>
  )
}
