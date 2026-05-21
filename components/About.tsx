'use client'

import { useInView } from 'react-intersection-observer'

const highlights = [
  { icon: '🔐', label: 'Endpoint Security', desc: 'Microsoft Intune & Defender for Endpoint, incident response, vulnerability management' },
  { icon: '📡', label: 'Network Operations', desc: 'Network configuration, monitoring, broadcast & satellite transmission systems' },
  { icon: '📶', label: '5G & LTE', desc: 'Real-time data transmission via 4G LTE, Wi-Fi network design and heatmap analysis' },
  { icon: '☁️', label: 'Cloud & Scripting', desc: 'Google Cloud Platform, Firebase, Python, CMD/Bash scripting for automation' },
]

const timeline = [
  { year: 'Jul 2025–Now', role: 'Desktop Support Engineer', company: 'PT Astra Graphia IT (for Telkomsel)' },
  { year: 'Feb–Jun 2024', role: 'NOC & Technical Support — Broadcast Support 1', company: 'PT Surya Citra Media Tbk' },
  { year: 'Sep 2022–Jul 2023', role: 'Laboratory Assistant — Telecommunications & Multimedia', company: 'Universitas Udayana' },
]

export default function About() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="about" className="relative py-32 overflow-hidden" ref={ref}>
      {/* Subtle BG orb */}
      <div
        className="orb w-[500px] h-[500px] -right-40 top-0 opacity-5"
        style={{ background: 'radial-gradient(circle, #00D4FF 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div
          className={`mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <p className="section-label mb-3">Who I Am</p>
          <h2
            className="text-4xl md:text-5xl font-bold text-white"
            style={{ fontFamily: 'var(--font-orbitron)' }}
          >
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="mt-4 w-16 h-0.5 bg-gradient-to-r from-neon-blue to-transparent" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Bio */}
          <div
            className={`transition-all duration-700 delay-200 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}
          >
            <p className="text-slate-400 text-lg leading-relaxed mb-6 font-light">
              I'm a <span className="text-neon-blue font-medium">Desktop Support Engineer</span> based
              in Bali, Indonesia, with 1+ year of professional experience and 3+ years of hands-on
              work in telecommunications, network operations, and enterprise IT infrastructure.
            </p>
            <p className="text-slate-400 leading-relaxed mb-6 font-light">
              I hold a Bachelor of Engineering in Electrical Engineering (Telecommunication &
              Multimedia) from Universitas Udayana, graduating Cum Laude with a GPA of 3.95/4.00.
              My work spans endpoint security via Microsoft Intune & Defender, incident response,
              broadcast network operations, and cloud-connected IoT systems.
            </p>
            <p className="text-slate-400 leading-relaxed mb-10 font-light">
              Beyond engineering, I led a 15-member robotics team at national competitions and
              have spoken at multiple university seminars on PKM, engineering, and industrial training.
            </p>

            {/* Timeline */}
            <div className="relative pl-6 border-l border-neon-blue/20">
              {timeline.map((item, i) => (
                <div key={i} className="mb-8 relative">
                  <div className="absolute -left-[25px] w-3 h-3 rounded-full bg-dark-950 border-2 border-neon-blue shadow-neon-sm" />
                  <span
                    className="text-xs text-neon-blue tracking-widest"
                    style={{ fontFamily: 'var(--font-jetbrains)' }}
                  >
                    {item.year}
                  </span>
                  <div className="text-white font-semibold mt-1">{item.role}</div>
                  <div className="text-slate-500 text-sm">{item.company}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Highlight Cards */}
          <div
            className={`grid grid-cols-1 sm:grid-cols-2 gap-4 transition-all duration-700 delay-400 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}
          >
            {highlights.map((item, i) => (
              <div
                key={i}
                className="neon-border rounded-lg p-6 bg-dark-900/50 backdrop-blur-sm cursor-default transition-all duration-400 hover:bg-dark-800/50 group"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3
                  className="text-white font-semibold text-sm mb-2 group-hover:text-neon-blue transition-colors duration-300"
                  style={{ fontFamily: 'var(--font-orbitron)' }}
                >
                  {item.label}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed font-light">{item.desc}</p>
              </div>
            ))}

            {/* Certifications panel */}
            <div
              className="sm:col-span-2 neon-border rounded-lg p-6 bg-dark-900/50"
              style={{ background: 'linear-gradient(135deg, rgba(8,21,37,0.8), rgba(12,30,53,0.8))' }}
            >
              <p
                className="section-label mb-4"
                style={{ fontFamily: 'var(--font-jetbrains)' }}
              >
                Certifications
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  'Google Cybersecurity Certificate',
                  'Web Penetration Testing & Bug Bounty',
                  'CCNA',
                ].map((cert) => (
                  <span
                    key={cert}
                    className="px-3 py-1 text-xs rounded-full neon-border text-neon-blue/80 hover:text-neon-blue hover:bg-neon-blue/10 transition-all duration-200 cursor-default"
                    style={{ fontFamily: 'var(--font-jetbrains)' }}
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
