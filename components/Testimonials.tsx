'use client'

import { useInView } from 'react-intersection-observer'
import { useState } from 'react'

const testimonials = [
  {
    id: 1,
    name: 'Adya Rahmat Perdana',
    role: 'Supervisor, Telkomsel Regional Bali Nusra',
    avatar: null,
    initials: 'AR',
    text: "Okta consistently delivered beyond expectations during his time as Desktop Support Engineer. His handling of the MDE onboarding project was exceptional — he achieved 100% deployment across 200+ endpoints with zero compliance gaps. A reliable, detail-oriented engineer who takes full ownership of every task.",
    stars: 5,
    company: 'Telkomsel',
  },
  {
    id: 2,
    name: 'Wildan Maulana Yusuf',
    role: 'Supervisor, Telkomsel Regional Bali Nusra',
    avatar: null,
    initials: 'WM',
    text: "The Wi-Fi modernization project Okta led across our office floors was executed seamlessly from heatmap design to final device onboarding. He coordinated vendors, performed thorough network testing, and ensured secure certificate-based authentication was in place. Highly professional and technically sharp.",
    stars: 5,
    company: 'Telkomsel',
  },
  {
    id: 3,
    name: 'Rismat Gumilar',
    role: 'Internship Mentor, PT Surya Citra Media Tbk',
    avatar: null,
    initials: 'RG',
    text: "Okta stood out as an intern who needed minimal supervision. He quickly grasped our broadcast and NOC systems, handled real-time incident response during live national events, and contributed directly to our 40% reduction in system downtime. A fast learner with a strong engineering mindset.",
    stars: 5,
    company: 'PT Surya Citra Media Tbk',
  },
]

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < count ? 'text-neon-blue' : 'text-slate-700'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true })
  const [active, setActive] = useState(0)

  return (
    <section id="testimonials" className="relative py-32 overflow-hidden" ref={ref}>
      <div
        className="orb w-96 h-96 left-1/2 -translate-x-1/2 top-0 opacity-5"
        style={{ background: 'radial-gradient(circle, #7B2FFF 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-6 relative">
        <div
          className={`mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <p className="section-label mb-3">Social Proof</p>
          <h2
            className="text-4xl md:text-5xl font-bold text-white"
            style={{ fontFamily: 'var(--font-orbitron)' }}
          >
            What People <span className="text-gradient">Say</span>
          </h2>
          <div className="mt-4 w-16 h-0.5 bg-gradient-to-r from-neon-blue to-transparent" />
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {testimonials.map((t, i) => (
            <div
              key={t.id}
              onClick={() => setActive(i)}
              className={`neon-border rounded-2xl p-8 cursor-pointer transition-all duration-500 ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              } ${active === i ? 'bg-dark-800/70 shadow-neon-sm' : 'bg-dark-900/50 hover:bg-dark-800/40'}`}
              style={{ transitionDelay: `${i * 150 + 200}ms` }}
            >
              <div className="text-5xl leading-none neon-text opacity-30 mb-4 font-serif">
                &ldquo;
              </div>

              <p className="text-slate-400 text-sm leading-relaxed mb-6 font-light italic">
                {t.text}
              </p>

              <StarRating count={t.stars} />

              <div className="flex items-center gap-3 mt-5 pt-5 border-t border-neon-blue/10">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold neon-text"
                  style={{
                    background: 'rgba(0,212,255,0.1)',
                    border: '1px solid rgba(0,212,255,0.3)',
                    fontFamily: 'var(--font-orbitron)',
                  }}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="text-white text-sm font-semibold">{t.name}</div>
                  <div className="text-slate-500 text-xs">{t.role}</div>
                  <div
                    className="text-neon-blue/60 text-xs mt-0.5"
                    style={{ fontFamily: 'var(--font-jetbrains)' }}
                  >
                    {t.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                active === i ? 'w-8 bg-neon-blue shadow-neon-sm' : 'w-2 bg-slate-700'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
