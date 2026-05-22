'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'

const roles = [
  'Desktop Engineer',
  'Telecom Engineer',
  'Cybersecurity Enthusiast',
]

export default function Hero() {
  const [displayText, setDisplayText] = useState('')
  const [roleIndex, setRoleIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
  const currentRole = roles[roleIndex]
  const speed = isDeleting ? 70 : 100

  const timer = setTimeout(() => {
    if (!isDeleting) {
      const nextText = currentRole.slice(0, displayText.length + 1)

      setDisplayText(nextText)

      // Finished typing
      if (nextText === currentRole) {
        setTimeout(() => {
          setIsDeleting(true)
        }, 1800)
      }
    } else {
      const nextText = currentRole.slice(0, displayText.length - 1)

      setDisplayText(nextText)

      // Finished deleting
      if (nextText === '') {
        setIsDeleting(false)
        setRoleIndex((prev) => (prev + 1) % roles.length)
      }
    }
  }, speed)

  return () => clearTimeout(timer)
}, [displayText, isDeleting, roleIndex])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg"
    >
      {/* Background Orbs */}
      <div
        className="orb w-96 h-96 top-1/4 -left-24 opacity-20"
        style={{ background: 'radial-gradient(circle, #00D4FF 0%, transparent 90%)' }}
      />
      <div
        className="orb w-80 h-80 bottom-1/4 -right-20 opacity-15"
        style={{ background: 'radial-gradient(circle, #7B2FFF 0%, transparent 70%)' }}
      />
      <div
        className="orb w-64 h-64 top-10 right-1/3 opacity-10"
        style={{ background: 'radial-gradient(circle, #00FFF0 0%, transparent 70%)' }}
      />

      {/* Diagonal accent line */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top- left-0 w-full h-full opacity-5"
          style={{
            background: 'linear-gradient(135deg, transparent 45%, rgba(0,212,255,0.3) 50%, transparent 55%)',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-32 grid lg:grid-cols-2 gap-16 items-center w-full">
        {/* Text Content */}
        <div className="order-2 lg:order-1">
          <p
            className="section-label mb-4 flex items-center gap-3"
            style={{ fontFamily: 'var(--font-jetbrains)' }}
          >
            <span className="inline-block w-12 h-px bg-neon-blue shadow-neon-sm" />
            Available for hire
          </p>

          <h1
            className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight mb-2"
            style={{ fontFamily: 'var(--font-orbitron)' }}
          >
            <span className="text-white">Okta</span>
            <br />
            <span className="text-gradient">Arianta</span>
          </h1>

          <div className="flex items-center gap-2 text-xl md:text-2xl mb-6 h-10" style={{ fontFamily: 'var(--font-sora)' }}>
            <span className="text-slate-400 font-light">I am a</span>
            <span className="neon-text-sm font-semibold">{displayText}</span>
            <span className="cursor-blink" />
          </div>

          <p className="text-slate-400 text-base md:text-lg leading-relaxed max-w-lg mb-10 font-light">
            Electrical Engineering graduate (Specializing in Telecommunication) with 1+ year of professional experience and 3+ years of hands-on work in telecommunications, network operations, and enterprise IT infrastructure.
          </p>

          {/* Stats row */}
          <div className="flex flex-wrap gap-6 mb-10">
            {[
              { value: '3+', label: 'Years Exp.' },
              { value: '6+', label: 'Projects' },
              { value: '3', label: 'Certifications' },
              { value: '2', label: 'Companies' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div
                  className="text-2xl font-bold neon-text"
                  style={{ fontFamily: 'var(--font-orbitron)' }}
                >
                  {stat.value}
                </div>
                <div className="text-xs text-slate-500 uppercase tracking-widest mt-1" style={{ fontFamily: 'var(--font-jetbrains)' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="relative px-8 py-3 bg-neon-blue text-dark-950 font-bold rounded text-sm tracking-wider overflow-hidden group transition-all duration-300 hover:shadow-neon"
              style={{ fontFamily: 'var(--font-orbitron)' }}
            >
              <span className="relative z-10">View Projects</span>
              <div className="absolute inset-0 bg-neon-cyan translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
            </button>

            <button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3 neon-border text-neon-blue font-semibold rounded text-sm tracking-wider hover:bg-neon-blue/10 transition-all duration-300"
              style={{ fontFamily: 'var(--font-orbitron)' }}
            >
              Get in Touch
            </button>
          </div>
        </div>

        {/* Profile Photo */}
        <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
          <div className="relative">
            {/* Hexagon glow ring */}
            <div
              className="absolute inset-0 scale-110 clip-hex animate-pulse-neon"
              style={{
                background: 'linear-gradient(135deg, rgba(0,212,255,0.3) 0%, rgba(123,47,255,0.3) 100%)',
              }}
            />
            {/* Rotating border */}
            <div
              className="absolute inset-0 scale-105 rounded-full border border-neon-blue/30 animate-spin"
              style={{ animationDuration: '20s' }}
            />
            <div
              className="absolute inset-0 scale-110 rounded-full border border-neon-blue/10 animate-spin"
              style={{ animationDuration: '15s', animationDirection: 'reverse' }}
            />

            {/* Photo container */}
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden neon-border">
              <Image
                src="/profile.jpg"
                alt="Okta Arianta"
                fill
                className="object-cover"
                priority
              />
              {/* Overlay shimmer */}
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  background: 'linear-gradient(155deg, transparent 30%, rgba(0,212,255,0.4) 50%, transparent 70%)',
                }}
              />
            </div>

            {/* Floating badges — matched to CV */}
            <div
              className="absolute -bottom-2 -right-4 px-3 py-2 rounded neon-border text-xs neon-text-sm backdrop-blur-sm"
              style={{
                background: 'rgba(5,13,21,0.9)',
                fontFamily: 'var(--font-jetbrains)',
              }}
            >
              ◉ Cybersecurity
            </div>
            <div
              className="absolute -top-3 -left-4 px-3 py-2 rounded neon-border text-xs text-slate-400 backdrop-blur-sm"
              style={{
                background: 'rgba(5,13,21,0.9)',
                fontFamily: 'var(--font-jetbrains)',
              }}
            >
              ◉ Telecommunication
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs text-slate-600 tracking-widest" style={{ fontFamily: 'var(--font-jetbrains)' }}>
          SCROLL
        </span>
        <div className="w-px h-10 bg-gradient-to-b from-neon-blue/60 to-transparent" />
      </div>
    </section>
  )
}
