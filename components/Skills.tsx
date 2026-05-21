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

function SkillBar({ name, level, delay, inView }: { name: string; level: number; delay: number; inView: boolean }) {
  return (
    <div className="mb-5">
      <div className="flex justify-between items-center mb-2">
        <span className="text-slate-300 text-sm font-light">{name}</span>
        <span
          className="text-xs neon-text-sm"
          style={{ fontFamily: 'var(--font-jetbrains)' }}
        >
          {level}%
        </span>
      </div>
      <div className="h-1.5 bg-dark-700 rounded-full overflow-visible relative">
        <div
          className="skill-bar-fill rounded-full"
          style={{
            width: inView ? `${level}%` : '0%',
            transitionDelay: `${delay}ms`,
          }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true })

  return (
    <section id="skills" className="relative py-32 overflow-hidden" ref={ref}>
      {/* BG */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: 'linear-gradient(180deg, transparent, rgba(8,21,37,0.5) 50%, transparent)',
        }}
      />
      <div
        className="orb w-96 h-96 -left-32 bottom-0 opacity-5"
        style={{ background: 'radial-gradient(circle, #7B2FFF 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Header */}
        <div
          className={`mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <p className="section-label mb-3">Technical Expertise</p>
          <h2
            className="text-4xl md:text-5xl font-bold text-white"
            style={{ fontFamily: 'var(--font-orbitron)' }}
          >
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
                <h3
                  className="text-white font-semibold text-sm tracking-wider"
                  style={{ fontFamily: 'var(--font-orbitron)' }}
                >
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
          <p
            className="section-label mb-6 text-center"
            style={{ fontFamily: 'var(--font-jetbrains)' }}
          >
            Tools & Platforms
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'Microsoft Intune',
              'Microsoft Defender for Endpoint',
              'Company Portal',
              'Python',
              'CMD / Bash',
              'YOLOv8',
              'Flask',
              'Firebase',
              'Google Cloud Platform',
              'Raspberry Pi',
              'Wireshark',
              'SIEM Tools',
              'Cisco Packet Tracer',
              'Microsoft 365',
              'Google Workspace'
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
  )
}
