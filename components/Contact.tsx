'use client'

import { useInView } from 'react-intersection-observer'
import { useState } from 'react'

const contactInfo = [
  {
    icon: '📧',
    label: 'Email',
    value: 'iwayanoktaarianta@gmail.com',
    href: 'mailto:iwayanoktaarianta@gmail.com',
  },
  {
    icon: '💼',
    label: 'LinkedIn',
    value: 'linkedin.com/in/iwayanoktaarianta',
    href: 'https://www.linkedin.com/in/iwayanoktaarianta/',
  },
  {
    icon: '📍',
    label: 'Location',
    value: 'Bali, Indonesia',
    href: null,
  },
  {
    icon: '📞',
    label: 'Phone',
    value: '+62 812-3858-5254',
    href: 'tel:+6281234567890',
  },
]

export default function Contact() {
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true })

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')

    // ──────────────────────────────────────────────────────────
    //  TODO: Integrate your email service here.
    //  Options:
    //   • EmailJS  → emailjs.send(serviceId, templateId, form)
    //   • Resend   → POST /api/contact with form data
    //   • Formspree → fetch('https://formspree.io/f/YOUR_ID', ...)
    // ──────────────────────────────────────────────────────────
    await new Promise((r) => setTimeout(r, 1500)) // Remove this simulated delay
    setStatus('success')
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  const inputBase =
    'w-full bg-dark-800/50 border border-neon-blue/20 rounded-lg px-4 py-3 text-slate-300 text-sm placeholder-slate-600 form-input transition-all duration-300'

  return (
    <section id="contact" className="relative py-32 overflow-hidden" ref={ref}>
      <div
        className="orb w-96 h-96 right-0 bottom-0 opacity-5"
        style={{ background: 'radial-gradient(circle, #00D4FF 0%, transparent 70%)' }}
      />
      <div
        className="orb w-72 h-72 -left-24 top-0 opacity-5"
        style={{ background: 'radial-gradient(circle, #7B2FFF 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Header */}
        <div
          className={`mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <p className="section-label mb-3">Let's Connect</p>
          <h2
            className="text-4xl md:text-5xl font-bold text-white"
            style={{ fontFamily: 'var(--font-orbitron)' }}
          >
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <div className="mt-4 w-16 h-0.5 bg-gradient-to-r from-neon-blue to-transparent" />
        </div>

        <div className="grid lg:grid-cols-5 gap-12" ref={ref}>
          {/* Left: Info */}
          <div
            className={`lg:col-span-2 transition-all duration-700 delay-200 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}
          >
            <p className="text-slate-400 text-base leading-relaxed mb-10 font-light">
              Open to new projects, contract work, and full-time roles.
              Whether you're a startup scaling your network or an enterprise
              modernizing infrastructure — let's talk.
            </p>

            <div className="space-y-5 mb-10">
              {contactInfo.map((item) => (
                <div key={item.label} className="flex items-start gap-4 group">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 neon-border text-base transition-all duration-300 group-hover:bg-neon-blue/10"
                  >
                    {item.icon}
                  </div>
                  <div>
                    <div
                      className="text-xs text-slate-500 tracking-widest mb-1"
                      style={{ fontFamily: 'var(--font-jetbrains)' }}
                    >
                      {item.label}
                    </div>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-slate-300 text-sm hover:text-neon-blue transition-colors duration-200"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span className="text-slate-300 text-sm">{item.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social icons */}
            <div className="flex gap-3">
              {[
                { icon: 'in', href: 'https://www.linkedin.com/in/iwayanoktaarianta/', label: 'LinkedIn' },
                { icon: 'gh', href: 'https://github.com/Oktaarianta27', label: 'GitHub' },
                { icon: 'ig', href: 'https://www.instagram.com/oktaariantaa/', label: 'Instagram' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-10 h-10 rounded-lg neon-border flex items-center justify-center text-xs font-bold text-neon-blue hover:bg-neon-blue hover:text-dark-950 transition-all duration-300"
                  style={{ fontFamily: 'var(--font-jetbrains)' }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div
            className={`lg:col-span-3 transition-all duration-700 delay-400 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}
          >
            <div className="neon-border rounded-2xl p-8 bg-dark-900/50 backdrop-blur-sm">
              {status === 'success' ? (
                <div className="text-center py-16">
                  <div className="text-5xl mb-6">✅</div>
                  <h3
                    className="text-xl font-bold neon-text mb-3"
                    style={{ fontFamily: 'var(--font-orbitron)' }}
                  >
                    Message Sent!
                  </h3>
                  <p className="text-slate-400 text-sm mb-8">
                    Thanks for reaching out. I'll get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="px-6 py-2 neon-border text-neon-blue text-sm rounded hover:bg-neon-blue/10 transition-all duration-300"
                    style={{ fontFamily: 'var(--font-jetbrains)' }}
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        className="block text-xs text-slate-500 mb-2 tracking-wider"
                        style={{ fontFamily: 'var(--font-jetbrains)' }}
                      >
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                        className={inputBase}
                      />
                    </div>
                    <div>
                      <label
                        className="block text-xs text-slate-500 mb-2 tracking-wider"
                        style={{ fontFamily: 'var(--font-jetbrains)' }}
                      >
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="john@company.com"
                        className={inputBase}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      className="block text-xs text-slate-500 mb-2 tracking-wider"
                      style={{ fontFamily: 'var(--font-jetbrains)' }}
                    >
                      Subject
                    </label>
                    <select
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      className={`${inputBase} cursor-pointer`}
                    >
                      <option value="" className="bg-dark-800">Select a topic...</option>
                      <option value="project" className="bg-dark-800">Project Inquiry</option>
                      <option value="job" className="bg-dark-800">Job Opportunity</option>
                      <option value="consulting" className="bg-dark-800">Consulting</option>
                      <option value="other" className="bg-dark-800">Other</option>
                    </select>
                  </div>

                  <div>
                    <label
                      className="block text-xs text-slate-500 mb-2 tracking-wider"
                      style={{ fontFamily: 'var(--font-jetbrains)' }}
                    >
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      placeholder="Tell me about your project or how I can help..."
                      className={`${inputBase} resize-none`}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full py-3.5 bg-neon-blue text-dark-950 font-bold rounded-lg text-sm tracking-wider relative overflow-hidden group hover:shadow-neon transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                    style={{ fontFamily: 'var(--font-orbitron)' }}
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      {status === 'sending' ? (
                        <>
                          <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Sending...
                        </>
                      ) : (
                        'Send Message →'
                      )}
                    </span>
                    <div className="absolute inset-0 bg-neon-cyan translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
