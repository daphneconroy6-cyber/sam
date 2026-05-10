# Sam · Liquid Glass Portfolio

A premium, production-grade personal portfolio built with the **Liquid Glass**
design language — frosted surfaces, specular borders, aurora gradients,
cinematic motion, and cinematic typography.

Built with **Next.js 14 (App Router)**, **TypeScript**, **React 18**,
**Framer Motion**, and hand-crafted CSS (no Tailwind — the glass identity is
owned directly in `src/styles/globals.css`).

---

## Highlights

- **Liquid Glass design system** — reflective hairline borders, pointer-tracked
  sheen, layered translucency, ink/aurora gradients, animated chips, and a
  full set of `glass`, `glass-strong`, `glass-soft`, and `glass-floating`
  variants.
- **Ambient effects layer** — animated aurora background, floating colored
  orbs, fine grid, film noise, vignette, pointer-follow glow, and scroll
  progress bar — all rendered behind a `z-index` stack so content always sits
  on top.
- **Motion as grammar** — framer-motion page transitions, text reveals,
  magnetic buttons, tilt cards with glare, marquee strips, staggered section
  entrances, and scroll-linked progress.
- **Every page is a showpiece** —
  - `/` Home — Hero · Stats · Marquee · Featured Work · Services · Principles · Testimonials · Contact
  - `/about` — Bio, recognition, education, principles
  - `/projects` — Full archive with numbered list
  - `/projects/[slug]` — Full case studies with hero, accent banner, sticky sidebar, metrics, and "next project"
  - `/experience` — Vertical timeline with highlights
  - `/skills` — Calibrated skill bars + design principles
  - `/blog` — Featured + grid + individual essays
  - `/blog/[slug]` — Article pages with inline prose
  - `/contact` — Full contact form with scope/budget chips
  - `/api/contact` — Node runtime API route with validation
- **SEO & performance** — metadata templates, Open Graph, Twitter cards,
  `sitemap.ts`, `robots.ts`, theme color, reduced-motion support, font
  preloading, `optimizePackageImports` for framer-motion.
- **Zero external UI dependencies** — all components are custom.

---

## Quick start

Requires **Node.js 18.18+** (tested on Node 22).

```bash
# Install
npm install

# Copy env (optional — only needed for SEO canonical URL)
cp .env.example .env.local

# Run the dev server
npm run dev
# → http://localhost:3000
```

Other scripts:

```bash
npm run build       # production build
npm run start       # run production build
npm run typecheck   # strict TypeScript check
npm run lint        # Next.js / ESLint
```

---

## Project structure

```
sam/
├── public/
│   └── favicon.svg
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── api/contact/route.ts      # POST /api/contact
│   │   ├── about/page.tsx
│   │   ├── blog/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   ├── contact/
│   │   │   ├── ContactForm.tsx
│   │   │   └── page.tsx
│   │   ├── experience/page.tsx
│   │   ├── projects/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   ├── skills/page.tsx
│   │   ├── layout.tsx
│   │   ├── page.tsx                  # Home
│   │   ├── not-found.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── effects/                  # AuroraBackground, CursorGlow, Noise, ScrollProgress
│   │   ├── glass/                    # GlassCard, GlassButton, GlassInput, GlassTag,
│   │   │                             # AnimatedText, Marquee, MagneticButton, TiltCard, SectionHeading
│   │   ├── icons/Icon.tsx            # Inline SVG icon set (22 icons)
│   │   ├── layout/                   # Navbar, Footer, PageTransition
│   │   └── sections/                 # Hero, Stats, FeaturedWork, ServicesStrip,
│   │                                 # MarqueeStrip, Principles, Testimonials, ContactCTA
│   ├── content/                      # Typed content data
│   │   ├── blog.ts
│   │   ├── experience.ts
│   │   ├── projects.ts
│   │   ├── site.ts
│   │   ├── skills.ts
│   │   └── testimonials.ts
│   ├── lib/utils.ts
│   └── styles/globals.css            # Liquid Glass design system
├── .env.example
├── .eslintrc.json
├── .gitignore
├── next.config.mjs
├── next-env.d.ts
├── package.json
├── tsconfig.json
└── README.md
```

---

## The Liquid Glass design system

The entire visual identity lives in **`src/styles/globals.css`** and the
primitives in `src/components/glass/`. The key ideas:

1. **Surfaces have mass.** Every pane combines a tinted background, a specular
   top highlight (via a `mask`-trick on `::before`), a pointer-following sheen
   (`::after` tracking `--mx` / `--my`), and a heavy backdrop-filter blur.
2. **Depth is hierarchy.** Four variants — `glass`, `glass-strong`, `glass-soft`,
   `glass-floating` — correspond to four depths.
3. **Motion is grammar.** Transitions use a shared cubic bezier
   (`--ease-liquid`) and every reveal is a scroll-linked stagger.
4. **Type carries the mood.** A modern sans (Inter) for UI, an italic serif
   (Instrument Serif) for display, and a mono (JetBrains Mono) for
   data/eyebrows.

### Quick theming

All colors and blur steps are CSS custom properties on `:root`:

```css
:root {
  --bg-0: #05060c;
  --accent-1: #7c5cff;   /* violet */
  --accent-2: #00e5ff;   /* cyan   */
  --accent-3: #ff5cad;   /* magenta */
  --glass-tint: rgba(255, 255, 255, 0.06);
  --blur-m: saturate(180%) blur(22px);
  /* … */
}
```

Change these and the entire system shifts mood.

---

## Deploy

The project is Vercel-native. One click:

1. Push to GitHub.
2. Import the repo in Vercel.
3. Set `NEXT_PUBLIC_SITE_URL` to your production URL.
4. Done.

Works equally on Netlify, Render, or any Node host that supports Next.js 14.

---

## Customize

- **Content** — edit `src/content/*.ts`. Types are explicit; your IDE will
  guide you.
- **Visuals** — tweak tokens in `src/styles/globals.css`.
- **Pages** — add new routes under `src/app/`.
- **Form backend** — `src/app/api/contact/route.ts` currently logs to
  stdout. Replace the `console.log` with your email provider of choice
  (Resend, Postmark, SES, Slack webhook, etc.).

---

## License

MIT. Use it, fork it, rebuild it.
