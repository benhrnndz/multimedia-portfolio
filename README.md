# Ben Hernandez — Video Editor & Filmmaker Portfolio

A single-scroll, cinema-inspired portfolio website for **Ben Hernandez (Harold Benedict Hernandez)** built to showcase long-form (16:9) and short-form (9:16) video edits, filmmaking craft, services, editing suite, and client inquiry channels.

## Features

- **Cinematic Logo Intro** — Precision-drawn `BH` aperture monogram splash screen with theatrical curtain reveal (click anywhere to skip; respects `prefers-reduced-motion`).
- **Full-Viewport Landing & Single-Scroll Flow** — Editorial opening title screen with live availability status and stats strip, flowing seamlessly into Selected Work, Services, Suite & Craft, and About & Contact.
- **Dark Default + Archival Light Mode** — Deep obsidian dark theme by default with a smooth, synchronized crossfade into a warm archival paper light theme, persisted in `localStorage` without flash-of-wrong-theme.
- **Dual-Format Video Showcase** — Dedicated **16:9 Long-Form** widescreen grid and **9:16 Short-Form** vertical grid with spring-animated format switcher and category filter tabs.
- **YouTube & Google Drive Support** — Accepts standard YouTube links (`watch?v=`, `youtu.be/`, `shorts/`, raw IDs) and public Google Drive share links, resolving clean embeds and thumbnails automatically.
- **Keyboard-Friendly Cinema Lightbox** — Adapts automatically to `16:9` or `9:16` aspect ratios with `←` / `→` arrow navigation, `Esc` to close, deliverables breakdown, and direct source link.
- **Single-File Content Management** — All profile info, videos, services, workflow, tools, and socials live in one strongly typed file (`src/data/portfolio.ts`).
- **Custom Brand Favicon** — Vector `BH` aperture monogram at `src/app/icon.svg`.

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| Framework | Next.js 15 (App Router) + React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 + Semantic CSS Custom Properties |
| Motion | Framer Motion |
| Icons | Lucide React |
| Typography | `Instrument Serif`, `Plus Jakarta Sans`, `JetBrains Mono` (`next/font/google`) |
| Hosting | Vercel |

## Project Structure

```text
src/
├── app/
│   ├── globals.css          # Dark/light semantic theme tokens, film grain, theme crossfade
│   ├── icon.svg             # BH cinema aperture SVG favicon
│   ├── layout.tsx           # Root layout, Google Fonts, SEO metadata, no-FOUC theme script
│   └── page.tsx             # Main single-scroll page & video modal state
├── components/
│   ├── IntroSplash.tsx      # Opening BH monogram logo animation
│   ├── Navbar.tsx           # Floating header with mobile drawer & theme toggle
│   ├── ThemeToggle.tsx      # Dark/light mode switch with synchronized transition
│   ├── Hero.tsx             # Full-viewport landing screen & metrics strip
│   ├── WorkShowcase.tsx     # 16:9 & 9:16 filterable video galleries
│   ├── VideoModal.tsx       # Adaptive cinema lightbox with keyboard navigation
│   ├── ServicesSection.tsx  # Hairline-divided service ledger & 4-step workflow
│   ├── SkillsToolsSection.tsx # Software suite (DaVinci Resolve, CapCut Pro) & core craft
│   ├── AboutContactSection.tsx # Bio, direct contact links & inquiry form
│   └── Footer.tsx           # Minimal footer
├── data/
│   └── portfolio.ts         # Single source of truth for all site content
└── lib/
    └── video.ts             # YouTube & Google Drive URL parser, embeds & thumbnails
```

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

To run a production type-check and build locally:

```bash
npx tsc --noEmit && npm run build
```

## Managing & Updating Content

Open **`src/data/portfolio.ts`** to update anything on the site:

1. **Profile & Bio**: Edit `PORTFOLIO.profile` (name, availability, stats, bio paragraphs, email).
2. **Add or Edit Videos**: Update `PORTFOLIO.projects`:
   - Set `format: "long-form"` for 16:9 videos or `format: "short-form"` for 9:16 vertical videos.
   - Paste any **YouTube** URL (`watch?v=`, `youtu.be/`, `shorts/`) or **Google Drive** file share URL (`Anyone with the link → Viewer`) into `youtubeUrl`.
   - Leave `thumbnail` omitted to auto-load thumbnails from YouTube or Google Drive, or provide a custom image URL.
3. **Services, Workflow, Tools & Socials**: Edit `PORTFOLIO.services`, `PORTFOLIO.workflow`, `PORTFOLIO.tools`, `PORTFOLIO.skills`, and `PORTFOLIO.socials`.
4. **Live Contact Form**: Optional—get a free access key at [web3forms.com](https://web3forms.com) and add it to `PORTFOLIO.profile.web3FormsAccessKey`. Without a key, the form opens the visitor's email client pre-filled with their inquiry.
5. **Favicon**: Replace `src/app/icon.svg` (or drop in `icon.png` / `favicon.ico`).

## Deployment (Vercel)

1. Push changes to the `main` branch on GitHub.
2. Import the repository at [vercel.com/new](https://vercel.com/new) (Next.js is auto-detected).
3. Click **Deploy**. Every future push to `main` automatically rebuilds and updates the live website.
