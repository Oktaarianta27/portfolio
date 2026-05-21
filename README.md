# 🌐 Telecom IT Portfolio — Next.js

A modern, dark-themed single-page portfolio built with **Next.js 14**, **Tailwind CSS**, and **Framer Motion** — designed for IT professionals in the Telecommunications field.

---

## ✨ Design System

| Token | Value |
|---|---|
| Primary Accent | `#00D4FF` (Neon Blue) |
| Secondary | `#00FFF0` (Neon Cyan) |
| Purple Accent | `#7B2FFF` |
| Background | `#020408` |
| Surface | `#050D15` / `#081525` |
| Display Font | Orbitron |
| Body Font | Sora |
| Mono Font | JetBrains Mono |

---

## 🗂️ Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx          # Root layout + metadata + Google Fonts
│   ├── page.tsx            # Main page (section assembly)
│   └── globals.css         # Design tokens, animations, utilities
│
├── components/
│   ├── Navbar.tsx          # Sticky nav + mobile hamburger menu
│   ├── Hero.tsx            # Typing animation + profile photo + stats
│   ├── About.tsx           # Bio + career timeline + cert badges
│   ├── Skills.tsx          # Animated progress bars (4 categories)
│   ├── Projects.tsx        # Filterable 3-card grid with hover effects
│   ├── Testimonials.tsx    # 3-column cards + dot navigation
│   ├── Contact.tsx         # Contact form + info panel
│   └── Footer.tsx          # Minimal footer with nav links
│
├── public/                 # Static assets (add profile.jpg here)
├── tailwind.config.js      # Theme extension (neon colors, animations)
├── next.config.js
├── tsconfig.json
└── package.json
```

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
open http://localhost:3000
```

---

## 🛠️ Customization Guide

### 1. Personal Info
Edit in each component:
- **Name, Title, Bio** → `components/Hero.tsx`, `components/About.tsx`
- **Years of Experience, Stats** → `components/Hero.tsx` (stats row)
- **Email, Phone, Location** → `components/Contact.tsx` (contactInfo array)

### 2. Profile Photo
In `components/Hero.tsx`, replace the placeholder `<div>` inside the photo container with:
```tsx
import Image from 'next/image'

<Image
  src="/profile.jpg"       // Add your photo to /public/profile.jpg
  alt="Your Name"
  fill
  className="object-cover"
  priority
/>
```

### 3. Skills
Edit the `skillCategories` array in `components/Skills.tsx`:
```tsx
{ name: 'Your Skill Name', level: 85 },   // 0–100
```

### 4. Projects
Edit the `projects` array in `components/Projects.tsx`. To add a real screenshot:
```tsx
// In the card visual area, replace the emoji div with:
<Image src={project.image} alt={project.title} fill className="object-cover" />

// And update the project object:
image: '/projects/your-screenshot.png',   // Add to /public/projects/
```

### 5. Testimonials
Edit the `testimonials` array in `components/Testimonials.tsx`.
Collect real quotes from LinkedIn Recommendations and paste them in.

### 6. Contact Form Integration
In `components/Contact.tsx`, replace the simulated delay with your email service:

**Option A — EmailJS (simplest, no backend):**
```bash
npm install @emailjs/browser
```
```tsx
import emailjs from '@emailjs/browser'

await emailjs.send(
  'YOUR_SERVICE_ID',
  'YOUR_TEMPLATE_ID',
  form,
  'YOUR_PUBLIC_KEY'
)
```

**Option B — Resend / Nodemailer (via API route):**
Create `app/api/contact/route.ts` and POST form data to it.

**Option C — Formspree (zero config):**
```tsx
await fetch('https://formspree.io/f/YOUR_FORM_ID', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(form),
})
```

### 7. Resume PDF
Place your resume at `public/resume.pdf` — the Navbar button is already linked to it.

---

## 🎨 Color Theme Customization
Edit `tailwind.config.js` → `theme.extend.colors.neon` and the CSS variables in `globals.css` to change the accent color scheme.

---

## 📦 Dependencies

| Package | Purpose |
|---|---|
| `next` | Framework |
| `react` / `react-dom` | UI runtime |
| `framer-motion` | Animations (installed, ready to use) |
| `react-intersection-observer` | Scroll-triggered animations |
| `react-hook-form` | Form management (installed, ready to use) |
| `tailwindcss` | Utility-first CSS |

---

## 📱 Responsive Breakpoints

| Breakpoint | Target |
|---|---|
| `< 640px` | Mobile |
| `640–768px` | Tablet portrait |
| `768–1024px` | Tablet landscape / small laptop |
| `> 1024px` | Desktop |

---

## 🚢 Deployment

**Vercel (recommended):**
```bash
npm install -g vercel
vercel --prod
```

**Netlify / other:**
```bash
npm run build
# Deploy the .next folder
```

---

Built with ❤️ using Next.js 14 · Tailwind CSS · Google Fonts (Orbitron + Sora + JetBrains Mono)
