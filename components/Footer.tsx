export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative py-10 border-t border-neon-blue/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div
          className="text-xl font-bold neon-text-sm tracking-widest"
          style={{ fontFamily: 'var(--font-orbitron)' }}
        >
          OA<span className="text-white/20">_</span>
        </div>

        <p
          className="text-slate-600 text-xs text-center"
          style={{ fontFamily: 'var(--font-jetbrains)' }}
        >
          © {year} Okta Arianta · Built with Next.js &amp; Tailwind CSS
        </p>

        <div className="flex gap-6">
          {['#about', '#skills', '#projects', '#contact'].map((href) => (
            <a
              key={href}
              href={href}
              className="text-xs text-slate-600 hover:text-neon-blue transition-colors duration-200"
              style={{ fontFamily: 'var(--font-jetbrains)' }}
            >
              {href.replace('#', '')}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
