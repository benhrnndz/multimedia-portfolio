# Video Editor Portfolio

A cinematic, dark-themed portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion** to showcase both **long-form (16:9)** and **short-form (9:16)** video edits, services, tools, and skills.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio locally.

## How to Customize Your Portfolio

Almost everything lives in a single typed file: **`src/data/portfolio.ts`**.

1. **Profile & Bio**: Update `PORTFOLIO.profile` with your name, role, availability, stats, email, and booking link.
2. **Showreel**: Replace `PORTFOLIO.showreel.youtubeUrl` with your YouTube showreel link (public or unlisted).
3. **Add Your Videos**: Edit `PORTFOLIO.projects`:
   - Set `format: "long-form"` for 16:9 videos (YouTube, commercials, documentaries).
   - Set `format: "short-form"` for 9:16 vertical videos (Reels, TikTok, YouTube Shorts).
   - Paste any YouTube link (`youtube.com/watch?v=...`, `youtu.be/...`, `youtube.com/shorts/...`, or raw video ID) into `youtubeUrl`.
   - Leave `thumbnail` empty to automatically use the YouTube thumbnail, or pass a custom poster image URL.
4. **Services, Tools & Skills**: Update `PORTFOLIO.services`, `PORTFOLIO.workflow`, `PORTFOLIO.tools`, and `PORTFOLIO.skills`.
5. **Live Contact Form**: Create a free access key at [web3forms.com](https://web3forms.com) and paste it into `PORTFOLIO.profile.web3FormsAccessKey`. (Without a key, the form automatically opens the visitor's email client pre-filled with their inquiry.)

## Deploy to Vercel

1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Click **Deploy** — Vercel auto-detects Next.js and deploys automatically on every push.
