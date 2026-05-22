'use client'

import { useInView } from 'react-intersection-observer'
import { useState } from 'react'

const projects = [
  {
    id: 1,
    title: 'Wi-Fi Network Modernization',
    category: 'Network Architecture',
    tags: ['Wi-Fi', 'Heatmap Analysis', 'Network Migration', 'Certificate Auth'],
    description:
      'Contributed to Wi-Fi network design using heatmap analysis, improving signal coverage across 3 floors and successfully connecting 200+ office devices. Supervised vendor installation, coordinated project execution end-to-end, and supported certificate-based authentication for enhanced security.',
    metrics: ['3 Floors Covered', '200+ Devices', 'On-Time Delivery'],
    gradient: 'from-blue-600/30 to-cyan-500/20',
    accent: '#00D4FF',
    image: null,
    emoji: '📶',
    link: '#',
    github: '#',
    company: 'Telkomsel',
    period: 'Feb – Mar 2026',
  },
  {
    id: 2,
    title: 'Endpoint Security Deployment (MDE)',
    category: 'Cybersecurity',
    tags: ['Microsoft Intune', 'Microsoft Defender', 'CMD Scripting', 'Endpoint Security'],
    description:
      'Achieved 100% onboarding success for 200+ laptops across Telkomsel Regional Bali Nusra to Microsoft Defender for Endpoint, ensuring full security compliance and centralized server integration. Troubleshot and tested devices using scripting to resolve deployment blockers.',
    metrics: ['200+ Laptops', '100% Onboarding Rate', 'Full Compliance'],
    gradient: 'from-emerald-600/30 to-cyan-600/20',
    accent: '#00FFF0',
    image: null,
    emoji: '🛡️',
    link: '#',
    github: '#',
    company: 'Telkomsel',
    period: 'Dec 2025 – Apr 2026',
  },
  {
    id: 3,
    title: 'Road Damage Detection And Reporting System',
    category: 'Cloud & IoT',
    tags: ['Python', 'YOLOv8', 'Flask', 'Firebase', 'GCP', '4G LTE', 'Raspberry Pi', 'Hailo-8L'],
    description:
      'Designed and optimized secure data flow from edge devices to cloud and web service, ensuring real-time, low-latency (≤2s) transmission via 4G LTE. Implemented API-level security, data validation, and layered protection against GPS spoofing, data loss, and unauthorized access.',
    metrics: ['≤2s Latency', '4G LTE', 'API Security'],
    gradient: 'from-violet-600/30 to-fuchsia-500/20',
    accent: '#C084FC',
    image: null,
    emoji: '🤖',
    link: '#',
    github: '#',
    company: 'Universitas Udayana',
    period: 'Sep 2024 – May 2025',
  },
  {
    id: 4,
    title: 'Paris 2024 Olympic Broadcast System',
    category: 'Network & Broadcast Operations',
    tags: ['Satellite Downlink', 'Encoder/IRD', 'Multiplexing', 'HD/4K Broadcast', 'Fiber'],
    description:
      'Installed, configured, and maintained end-to-end satellite signal reception and multi-channel broadcast delivery systems for SCTV, INDOSIAR, MOJI TV, and Vidio.com. Managed real-time encoding, multiplexing, and synchronization for HD and 4K outputs. Successfully processed live satellite feeds from over 20 diverse Olympic sporting events while ensuring 100% uninterrupted broadcast continuity through cross-functional technical collaboration.',
    metrics: ['20+ Sporting Events', '4 Major Networks', 'HD/4K Live Feeds'],
    gradient: 'from-orange-600/30 to-rose-500/20',
    accent: '#FF6B35',
    image: null,
    emoji: '📡',
    link: '#',
    github: '#',
    company: 'PT Surya Citra Media Tbk',
    period: 'Jul – Aug 2024',
  },
  {
    id: 5,
    title: 'Wheeled Soccer Robot (KRSBI)',
    category: 'Robotics & AI',
    tags: ['AI Navigation', 'Control Systems', 'Electronics', 'Mechanical Design'],
    description:
      'Led a 15-member team in developing wheeled soccer robots for national competition, overseeing end-to-end development across mechanical, electronics, control systems, and AI navigation. Managed project strategy, testing cycles, and deadlines at national level.',
    metrics: ['15-Member Team', 'National Finalist', 'Full-Stack Robot'],
    gradient: 'from-sky-600/30 to-indigo-500/20',
    accent: '#38BDF8',
    image: null,
    emoji: '🤖',
    link: '#',
    github: '#',
    company: 'Universitas Udayana',
    period: 'Dec 2021 – Oct 2024',
  },
  {
    id: 5,
    title: 'Smart IoT Fiber Bokor Drying System',
    category: 'IoT & Embedded Systems',
    tags: ['Arduino', 'Blynk IoT', 'Automation', 'Sensors', 'Hardware Design'],
    description:
      'Led a cross-functional team in designing and deploying an automated paint drying system for handcrafted Balinese bokor using IoT and electric heating. Spearheaded embedded systems development, microcontroller programming, and real-time monitoring via the Blynk app. Engineered an auto-cutoff mechanism to prevent overheating, accelerating drying time and boosting local artisan productivity sixfold.',
    metrics: ['6x Productivity Boost', '170 Daily Unit Output', '100% Automated Cutoff'],
    gradient: 'from-amber-500/30 to-orange-600/20',
    accent: '#F59E0B',
    image: null,
    emoji: '🔥',
    link: '#',
    github: '#',
    company: 'Udayana University',
    period: 'Mar – Nov 2023',
  },
]

function ProjectCard({ project, i, inView }: { project: typeof projects[0]; i: number; inView: boolean }) {
  return (
    <div
      className={`project-card group neon-border rounded-2xl overflow-hidden bg-dark-900/60 backdrop-blur-sm flex flex-col transition-all duration-700 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
      }`}
      style={{ transitionDelay: `${i * 150 + 300}ms` }}
    >
      {/* Image / Visual area */}
      <div
        className={`relative h-52 bg-gradient-to-br ${project.gradient} overflow-hidden flex items-center justify-center`}
      >
        <div className="text-7xl group-hover:scale-110 transition-transform duration-500">
          {project.emoji}
        </div>
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(${project.accent}20 1px, transparent 1px),
              linear-gradient(90deg, ${project.accent}20 1px, transparent 1px)
            `,
            backgroundSize: '30px 30px',
          }}
        />
        {/* Category badge */}
        <div
          className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs backdrop-blur-sm"
          style={{
            background: 'rgba(5,13,21,0.7)',
            border: `1px solid ${project.accent}50`,
            color: project.accent,
            fontFamily: 'var(--font-jetbrains)',
          }}
        >
          {project.category}
        </div>
        {/* Links */}
        <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <a
            href={project.link}
            className="w-8 h-8 rounded-full bg-dark-900/80 border border-neon-blue/30 flex items-center justify-center text-neon-blue text-xs hover:bg-neon-blue hover:text-dark-950 transition-all duration-200"
            title="Live Demo"
          >
            ↗
          </a>
          <a
            href={project.github}
            className="w-8 h-8 rounded-full bg-dark-900/80 border border-neon-blue/30 flex items-center justify-center text-neon-blue text-xs hover:bg-neon-blue hover:text-dark-950 transition-all duration-200"
            title="GitHub"
          >
            ⌥
          </a>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        {/* Company & Period */}
        <div className="flex items-center justify-between mb-3">
          <span
            className="text-xs text-slate-500"
            style={{ fontFamily: 'var(--font-jetbrains)' }}
          >
            {project.company}
          </span>
          <span
            className="text-xs text-slate-600"
            style={{ fontFamily: 'var(--font-jetbrains)' }}
          >
            {project.period}
          </span>
        </div>

        <h3
          className="text-white font-bold text-lg mb-3 group-hover:text-neon-blue transition-colors duration-300"
          style={{ fontFamily: 'var(--font-orbitron)' }}
        >
          {project.title}
        </h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-5 font-light flex-1">
          {project.description}
        </p>
        {/* Metrics */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.metrics.map((m: string) => (
            <span
              key={m}
              className="text-xs px-2 py-1 rounded"
              style={{
                background: `${project.accent}15`,
                color: project.accent,
                border: `1px solid ${project.accent}30`,
                fontFamily: 'var(--font-jetbrains)',
              }}
            >
              {m}
            </span>
          ))}
        </div>
        {/* Tags */}
        <div className="flex flex-wrap gap-2 pt-5 border-t border-neon-blue/10">
          {project.tags.map((tag: string) => (
            <span
              key={tag}
              className="text-xs text-slate-500"
              style={{ fontFamily: 'var(--font-jetbrains)' }}
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true })
  const [activeFilter, setActiveFilter] = useState('All')
  const [showAll, setShowAll] = useState(false)

  const filters = [
    'All',
    'Cybersecurity',
    'Network Architecture',
    'Network Operations',
    'Cloud & IoT',
    'Robotics & AI',
  ]

  const filtered = activeFilter === 'All' ? projects : projects.filter((p) => p.category === activeFilter)
  const displayed = showAll ? filtered : filtered.slice(0, 3)

  const handleViewAll = () => setShowAll(true)
  const handleCollapse = () => {
    setShowAll(false)
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="projects" className="relative py-32 overflow-hidden" ref={ref}>
      <div
        className="orb w-[600px] h-[600px] -right-60 top-1/2 -translate-y-1/2 opacity-5"
        style={{ background: 'radial-gradient(circle, #00D4FF 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Header */}
        <div
          className={`mb-6 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <p className="section-label mb-3">What I've Built</p>
          <h2
            className="text-4xl md:text-5xl font-bold text-white"
            style={{ fontFamily: 'var(--font-orbitron)' }}
          >
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="mt-4 w-16 h-0.5 bg-gradient-to-r from-neon-blue to-transparent" />
        </div>

        {/* Filter Pills */}
        <div
          className={`flex flex-wrap gap-3 mb-14 transition-all duration-700 delay-200 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        >
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => { setActiveFilter(f); setShowAll(false) }}
              className={`px-4 py-2 text-xs rounded-full transition-all duration-300 ${
                activeFilter === f
                  ? 'bg-neon-blue text-dark-950 font-bold shadow-neon-sm'
                  : 'neon-border text-slate-400 hover:text-neon-blue hover:bg-neon-blue/10'
              }`}
              style={{ fontFamily: 'var(--font-jetbrains)' }}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Project Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayed.map((project, i) => (
            <ProjectCard key={project.id} project={project} i={i} inView={inView} />
          ))}
        </div>

        {/* CTA */}
        <div
          className={`text-center mt-16 transition-all duration-700 delay-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        >
          {!showAll && filtered.length > 3 && (
            <button
              onClick={handleViewAll}
              className="inline-flex items-center gap-3 px-8 py-3 neon-border rounded text-neon-blue text-sm font-semibold hover:bg-neon-blue/10 transition-all duration-300"
              style={{ fontFamily: 'var(--font-orbitron)' }}
            >
              View All Projects
              <span>→</span>
            </button>
          )}
          {showAll && (
            <button
              onClick={handleCollapse}
              className="inline-flex items-center gap-3 px-8 py-3 neon-border rounded text-neon-blue text-sm font-semibold hover:bg-neon-blue/10 transition-all duration-300"
              style={{ fontFamily: 'var(--font-orbitron)' }}
            >
              <span>←</span>
              Show Less
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
