'use client'

import { useInView } from 'react-intersection-observer'

const skillCategories = [
  {
    category: 'Security & Endpoint',
    icon: '🔐',
    skills: [
      { name: 'Microsoft Intune & Defender for Endpoint', level: 90 },
      { name: 'Incident Response & Threat Management', level: 85 },
      { name: 'Penetration Testing & Bug Bounty', level: 78 },
      { name: 'SIEM Tools & Vulnerability Management', level: 80 },
    ],
  },
  {
    category: 'Network & Infrastructure',
    icon: '🌐',
    skills: [
      { name: 'Network Configuration & Monitoring', level: 85 },
      { name: 'Wi-Fi Design & Heatmap Analysis', level: 82 },
      { name: 'Broadcast Systems (Encoder/IRD/Satellite)', level: 80 },
      { name: 'IT Asset Management & Troubleshooting', level: 88 },
    ],
  },
  {
    category: 'Cloud & IoT',
    icon: '☁️',
    skills: [
      { name: 'Google Cloud Platform & Firebase', level: 78 },
      { name: '4G LTE & Real-Time Data Transmission', level: 80 },
      { name: 'Flask & REST API Development', level: 75 },
      { name: 'Raspberry Pi & Edge Devices', level: 77 },
    ],
  },
  {
    category: 'Scripting & AI',
    icon: '🤖',
    skills: [
      { name: 'Python', level: 85 },
      { name: 'CMD / Bash Scripting', level: 82 },
      { name: 'YOLOv8 (Object Detection)', level: 75 },
      { name: 'Robotics & Control Systems', level: 80 },
    ],
  },
]

// ─── SOFT SKILLS DATA ────────────────────────────────────────────────────────

const softSkills = [
  {
    icon: '🧠',
    title: 'Analytical Thinking',
    description: 'Breaking down complex technical problems into structured, solvable steps with clarity and precision.',
    accent: '#00D4FF',
    level: 92,
  },
  {
    icon: '🤝',
    title: 'Team Collaboration',
    description: 'Working cross-functionally with developers, designers, and stakeholders to deliver unified outcomes.',
    accent: '#7B2FFF',
    level: 88,
  },
  {
    icon: '🗣️',
    title: 'Technical Communication',
    description: 'Translating dense technical concepts into clear documentation, presentations, and conversations for any audience.',
    accent: '#00FFF0',
    level: 85,
  },
  {
    icon: '⚡',
    title: 'Adaptability',
    description: 'Quickly pivoting between technologies, roles, and environments — from field deployments to remote incident response.',
    accent: '#FF6B35',
    level: 90,
  },
  {
    icon: '🎯',
    title: 'Problem Solving Under Pressure',
    description: 'Maintaining systematic, calm decision-making during live incidents, outages, and high-stakes competition scenarios.',
    accent: '#FFD700',
    level: 87,
  },
  {
    icon: '📐',
    title: 'Attention to Detail',
    description: 'Meticulous approach to configurations, documentation, and code review — catching issues before they become incidents.',
    accent: '#00D4FF',
    level: 91,
  },
  {
    icon: '🚀',
    title: 'Self-Driven Learning',
    description: 'Proactively acquiring new skills, certifications, and tools without waiting to be directed. Constant upskilling mindset.',
    accent: '#A855F7',
    level: 94,
  },
  {
    icon: '🌐',
    title: 'Cross-Cultural Teamwork',
    description: 'Experienced collaborating in diverse, multilingual environments across academic, competitive, and professional settings.',
    accent: '#00FFF0',
    level: 83,
  },
]

// ─── SKILL BAR ───────────────────────────────────────────────────────────────

function SkillBar({ name, level, delay, inView }: { name: string; level: number; delay: number; inView: boolean }) {
  return (
    <div className="mb-5">
      <div className="flex justify-between items-center mb-2">
        <span className="text-slate-300 text-sm font-light">{name}</span>
        <span className="text-xs neon-text-sm" style={{ fontFamily: 'var(--font-jetbrains)' }}>
          {level}%
        </span>
      </div>
      <div className="h-1.5 bg-dark-700 rounded-full overflow-visible relative">
        <div
          className="skill-bar-fill rounded-full"
          style={{ width: inView ? `${level}%` : '0%', transitionDelay: `${delay}ms` }}
        />
      </div>
    </div>
  )
}

// ─── SOFT SKILL CARD ─────────────────────────────────────────────────────────

function SoftSkillCard({
  skill,
  index,
  inView,
}: {
  skill: (typeof softSkills)[0]
  index: number
  inView: boolean
}) {
  // Hexagon-style ring fill via conic-gradient trick — pure CSS
  const pct = skill.level
  const circumference = 2 * Math.PI * 28 // r=28
  const strokeDash = (pct / 100) * circumference

  return (
    <div
      className={`group relative neon-border rounded-2xl p-6 bg-dark-900/50 backdrop-blur-sm hover:bg-dark-800/60 transition-all duration-700 flex flex-col gap-4 overflow-hidden ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${index * 90 + 400}ms` }}
    >
      {/* Accent glow blob */}
      <div
        className="absolute -top-6 -right-6 w-24 h-24 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none"
        style={{ background: `radial-gradient(circle, ${skill.accent}, transparent 70%)` }}
      />

      {/* Top row: icon + ring */}
      <div className="flex items-center justify-between">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
          style={{ background: `${skill.accent}18`, border: `1px solid ${skill.accent}40` }}
        >
          {skill.icon}
        </div>

        {/* SVG ring meter */}
        <svg width="52" height="52" viewBox="0 0 68 68" className="flex-shrink-0 -rotate-90">
          {/* track */}
          <circle cx="34" cy="34" r="28" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="5" />
          {/* fill */}
          <circle
            cx="34"
            cy="34"
            r="28"
            fill="none"
            stroke={skill.accent}
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={`${inView ? strokeDash : 0} ${circumference}`}
            style={{
              transition: 'stroke-dasharray 1.2s cubic-bezier(0.4,0,0.2,1)',
              transitionDelay: `${index * 90 + 500}ms`,
              filter: `drop-shadow(0 0 4px ${skill.accent}80)`,
            }}
          />
          {/* label in centre — compensate rotation */}
          <text
            x="34"
            y="34"
            textAnchor="middle"
            dominantBaseline="central"
            fill={skill.accent}
            fontSize="11"
            fontWeight="700"
            transform="rotate(90 34 34)"
            style={{ fontFamily: 'var(--font-jetbrains)' }}
          >
            {pct}%
          </text>
        </svg>
      </div>

      {/* Title */}
      <h4
        className="text-white font-bold text-sm leading-snug group-hover:transition-colors duration-300"
        style={{ fontFamily: 'var(--font-orbitron)', color: 'white' }}
      >
        <span className="group-hover:text-neon-blue transition-colors duration-300">{skill.title}</span>
      </h4>

      {/* Description */}
      <p className="text-slate-500 text-xs leading-relaxed">{skill.description}</p>

      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(90deg, transparent, ${skill.accent}, transparent)` }}
      />
    </div>
  )
}

// ─── RADAR CHART (pure SVG) ───────────────────────────────────────────────────

function RadarChart({ inView }: { inView: boolean }) {
  const labels = softSkills.slice(0, 6).map((s) => ({ label: s.title.split(' ')[0], value: s.level, accent: s.accent }))
  const N = labels.length
  const cx = 110
  const cy = 110
  const R = 80

  const angleStep = (2 * Math.PI) / N
  const getPoint = (i: number, r: number) => ({
    x: cx + r * Math.sin(i * angleStep),
    y: cy - r * Math.cos(i * angleStep),
  })

  const rings = [0.25, 0.5, 0.75, 1].map((f) =>
    Array.from({ length: N }, (_, i) => getPoint(i, R * f))
      .map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`)
      .join(' ') + 'Z'
  )

  const dataPath = labels
    .map((l, i) => {
      const r = (l.value / 100) * R
      const p = getPoint(i, r)
      return `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`
    })
    .join(' ') + 'Z'

  return (
    <svg viewBox="0 0 220 220" className="w-full max-w-[260px] mx-auto">
      {/* rings */}
      {rings.map((d, i) => (
        <path key={i} d={d} fill="none" stroke="rgba(0,212,255,0.12)" strokeWidth="1" />
      ))}
      {/* spokes */}
      {labels.map((_, i) => {
        const p = getPoint(i, R)
        return <line key={i} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke="rgba(0,212,255,0.15)" strokeWidth="1" />
      })}
      {/* data fill */}
      <path
        d={dataPath}
        fill="rgba(0,212,255,0.12)"
        stroke="#00D4FF"
        strokeWidth="2"
        strokeLinejoin="round"
        style={{
          filter: 'drop-shadow(0 0 6px rgba(0,212,255,0.5))',
          opacity: inView ? 1 : 0,
          transition: 'opacity 1s ease 600ms',
        }}
      />
      {/* dots */}
      {labels.map((l, i) => {
        const r = (l.value / 100) * R
        const p = getPoint(i, r)
        return (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r="4"
            fill={l.accent}
            style={{ filter: `drop-shadow(0 0 4px ${l.accent})` }}
          />
        )
      })}
      {/* labels */}
      {labels.map((l, i) => {
        const p = getPoint(i, R + 18)
        return (
          <text
            key={i}
            x={p.x}
            y={p.y}
            textAnchor="middle"
            dominantBaseline="central"
            fill="#94A3B8"
            fontSize="8"
            fontWeight="600"
          >
            {l.label}
          </text>
        )
      })}
    </svg>
  )
}

// ─── MAIN EXPORT ─────────────────────────────────────────────────────────────

export default function Skills() {
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true })
  const { ref: softRef, inView: softInView } = useInView({ threshold: 0.05, triggerOnce: true })

  return (
    <>
      {/* ════════════════════════ TECHNICAL SKILLS ════════════════════════ */}
      <section id="skills" className="relative py-32 overflow-hidden" ref={ref}>
        <div
          className="absolute inset-0 opacity-30"
          style={{ background: 'linear-gradient(180deg, transparent, rgba(8,21,37,0.5) 50%, transparent)' }}
        />
        <div
          className="orb w-96 h-96 -left-32 bottom-0 opacity-5"
          style={{ background: 'radial-gradient(circle, #7B2FFF 0%, transparent 70%)' }}
        />

        <div className="max-w-7xl mx-auto px-6 relative">
          {/* Header */}
          <div className={`mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="section-label mb-3">Technical Expertise</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white" style={{ fontFamily: 'var(--font-orbitron)' }}>
              My <span className="text-gradient">Skills</span>
            </h2>
            <div className="mt-4 w-16 h-0.5 bg-gradient-to-r from-neon-blue to-transparent" />
          </div>

          {/* Skill Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {skillCategories.map((cat, catIdx) => (
              <div
                key={cat.category}
                className={`neon-border rounded-xl p-8 bg-dark-900/50 backdrop-blur-sm transition-all duration-700 ${
                  inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
                style={{ transitionDelay: `${catIdx * 150}ms` }}
              >
                <div className="flex items-center gap-3 mb-8">
                  <span className="text-2xl">{cat.icon}</span>
                  <h3 className="text-white font-semibold text-sm tracking-wider" style={{ fontFamily: 'var(--font-orbitron)' }}>
                    {cat.category}
                  </h3>
                </div>
                {cat.skills.map((skill, skillIdx) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    delay={catIdx * 150 + skillIdx * 100 + 300}
                    inView={inView}
                  />
                ))}
              </div>
            ))}
          </div>

          {/* Tools row */}
          <div
            className={`mt-16 p-6 neon-border rounded-xl bg-dark-900/30 transition-all duration-700 delay-700 ${
              inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <p className="section-label mb-6 text-center" style={{ fontFamily: 'var(--font-jetbrains)' }}>
              Tools & Platforms
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                'Microsoft Intune', 'Microsoft Defender for Endpoint', 'Company Portal',
                'Python', 'CMD / Bash', 'YOLOv8', 'Flask', 'Firebase',
                'Google Cloud Platform', 'Raspberry Pi', 'Wireshark',
                'SIEM Tools', 'Cisco Packet Tracer', 'Microsoft 365', 'Google Workspace',
              ].map((tool) => (
                <span
                  key={tool}
                  className="px-4 py-2 text-xs rounded-full bg-dark-800 text-slate-400 hover:text-neon-blue hover:bg-dark-700 neon-border transition-all duration-300 cursor-default"
                  style={{ fontFamily: 'var(--font-jetbrains)' }}
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════ SOFT SKILLS ════════════════════════════ */}
      <section id="soft-skills" className="relative py-32 overflow-hidden" ref={softRef}>
        {/* BG orbs */}
        <div
          className="orb w-[500px] h-[500px] right-0 top-0 opacity-4"
          style={{ background: 'radial-gradient(circle, #7B2FFF 0%, transparent 70%)' }}
        />
        <div
          className="orb w-[350px] h-[350px] -left-32 bottom-10 opacity-4"
          style={{ background: 'radial-gradient(circle, #00FFF0 0%, transparent 70%)' }}
        />

        {/* Subtle grid texture */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(rgba(0,212,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,1) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />

        <div className="max-w-7xl mx-auto px-6 relative">

          {/* Header */}
          <div className={`mb-16 transition-all duration-700 ${softInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="section-label mb-3">Beyond the Terminal</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white" style={{ fontFamily: 'var(--font-orbitron)' }}>
              Soft <span className="text-gradient">Skills</span>
            </h2>
            <div className="mt-4 w-16 h-0.5 bg-gradient-to-r from-neon-blue to-transparent" />
            <p className="mt-5 text-slate-400 max-w-2xl text-sm leading-relaxed">
              Technical mastery only goes so far. These are the human-layer abilities that make systems — and teams — actually work.
            </p>
          </div>

          {/* Main layout: cards grid + radar */}
          <div className="flex flex-col lg:flex-row gap-10 items-start">

            {/* Cards — 2-col grid */}
            <div className="flex-1 grid sm:grid-cols-2 gap-5">
              {softSkills.map((skill, i) => (
                <SoftSkillCard key={skill.title} skill={skill} index={i} inView={softInView} />
              ))}
            </div>

            {/* Radar panel */}
            <div
              className={`lg:w-72 flex-shrink-0 neon-border rounded-2xl p-8 bg-dark-900/50 backdrop-blur-sm flex flex-col items-center gap-6 transition-all duration-700 delay-500 ${
                softInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
              }`}
            >
              <h4
                className="text-white text-xs tracking-widest text-center"
                style={{ fontFamily: 'var(--font-orbitron)' }}
              >
                COMPETENCY RADAR
              </h4>
              <RadarChart inView={softInView} />
              <div className="w-full space-y-2">
                {softSkills.slice(0, 6).map((s) => (
                  <div key={s.title} className="flex items-center justify-between text-[10px]">
                    <span className="text-slate-500" style={{ fontFamily: 'var(--font-jetbrains)' }}>
                      {s.title.split(' ')[0]}
                    </span>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-0.5 bg-dark-700 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-1000"
                          style={{
                            width: softInView ? `${s.level}%` : '0%',
                            background: s.accent,
                            transitionDelay: `${softSkills.indexOf(s) * 80 + 600}ms`,
                            boxShadow: `0 0 4px ${s.accent}`,
                          }}
                        />
                      </div>
                      <span style={{ color: s.accent, fontFamily: 'var(--font-jetbrains)' }}>{s.level}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom quote */}
          <div
            className={`mt-16 text-center transition-all duration-700 delay-700 ${softInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          >
            <p
              className="text-slate-600 text-xs italic"
              style={{ fontFamily: 'var(--font-jetbrains)' }}
            >
              // &quot;The best engineers are those who can explain their work to anyone — and listen just as well.&quot;
            </p>
          </div>
        </div>
      </section>
    </>
  )
}