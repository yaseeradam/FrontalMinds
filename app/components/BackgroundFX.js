'use client'
import { useEffect } from 'react'

export default function BackgroundFX() {
  useEffect(() => {
    const stars = Array.from({ length: 100 }).map(() => {
      const el = document.createElement('div')
      el.className = 'absolute bg-cyan-300 rounded-full opacity-30'
      el.style.width = `${Math.random() * 2 + 1}px`
      el.style.height = el.style.width
      el.style.top = `${Math.random() * 100}%`
      el.style.left = `${Math.random() * 100}%`
      el.style.animation = `twinkle ${Math.random() * 5 + 2}s infinite ease-in-out`
      document.body.appendChild(el)
      return el
    })

    return () => stars.forEach(el => document.body.removeChild(el))
  }, [])

  return null
}
