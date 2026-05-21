import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Okta Arianta | Telecom IT Engineer',
  description: 'Senior IT & Telecommunications Engineer — Network Architecture, 5G Infrastructure, Cybersecurity',
  keywords: ['telecommunications', 'network engineer', 'IT portfolio', '5G', 'fiber optic'],
  openGraph: {
    title: 'Okta Arianta | Telecom IT Engineer',
    description: 'Senior IT & Telecommunications Engineer',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700;900&family=Sora:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
