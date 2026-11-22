import type { VideoFormat } from "@/lib/video";

export interface VideoProject {
  id: string;
  title: string;
  client: string;
  format: VideoFormat;
  category: string;
  /** Paste any YouTube link (watch, youtu.be, shorts) or raw 11-char YouTube ID */
  youtubeUrl: string;
  /** Optional custom poster image URL (if omitted, YouTube thumbnail is used automatically) */
  thumbnail?: string;
  duration: string;
  year: string;
  /** Highlight metric shown on the card, e.g. "1.2M Views" or "68% Avg Retention" */
  metric?: string;
  /** Platform badge for short-form videos, e.g. "Reels", "TikTok", "Shorts" */
  platform?: string;
  role: string;
  tools: string[];
  description: string;
  deliverables: string[];
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  idealFor: string;
  deliverables: string[];
  turnaround: string;
}

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
}

export interface ToolItem {
  name: string;
  code: string;
  category: string;
  role: string;
  accent: string;
}

export interface SkillItem {
  title: string;
  description: string;
  tags: string[];
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION — EDIT THIS FILE TO CUSTOMIZE YOUR ENTIRE WEBSITE
 * ============================================================================
 * Swap out your name, YouTube links, services, tools, and contact details here.
 * Every section of the site reads directly from this file.
 */
export const PORTFOLIO = {
  profile: {
    name: "Ben Rivera",
    monogram: "BR",
    role: "Video Editor & Post-Production Specialist",
    availability: "Available for Freelance & Full-Time",
    location: "Remote · Worldwide",
    email: "hello@benrivera.studio",
    bookingUrl: "https://cal.com",
    /** Optional Web3Forms access key (free at https://web3forms.com) for live contact form delivery */
    web3FormsAccessKey: "",
    headline: {
      prefix: "Crafting",
      emphasis: "cinematic",
      suffix: "cuts that hold attention.",
    },
    subheadline:
      "I edit high-retention YouTube documentaries, commercial brand films, and scroll-stopping short-form reels—combining narrative pacing, sound design, and film-grade color.",
    bio: [
      "I'm a dedicated video editor focused on turning raw footage into stories people actually finish watching. Whether it's a 20-minute YouTube deep-dive or a 45-second vertical hook, every frame, cut, and sound cue is intentional.",
      "Clients work with me for reliable communication, fast turnarounds, and an editor's instinct for pacing, structure, and visual polish—so you can focus on creating while post-production runs like clockwork.",
    ],
    stats: [
      { value: "120+", label: "Videos Delivered" },
      { value: "18M+", label: "Organic Views" },
      { value: "48h", label: "Avg. First Cut" },
      { value: "4K", label: "Color & Sound Ready" },
    ],
  },

  showreel: {
    id: "showreel-2026",
    title: "2026 Director's Cut & Editing Showreel",
    client: "Selected Highlights",
    format: "long-form" as VideoFormat,
    category: "Showreel",
    youtubeUrl: "https://www.youtube.com/watch?v=eRsGyueVLvQ",
    thumbnail:
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1600&q=85",
    duration: "01:42",
    year: "2026",
    metric: "Showreel · 4K 24fps",
    role: "Lead Editor, Colorist & Sound Designer",
    tools: ["Premiere Pro", "DaVinci Resolve", "After Effects"],
    description:
      "A curated montage of my strongest commercial edits, narrative YouTube documentaries, motion graphics sequences, and high-retention short-form reels.",
    deliverables: ["Offline & Online Edit", "Color Grading", "Sound Design", "Motion Titles"],
  },

  /**
   * Add, remove, or reorder your edited videos below.
   * - Use format: "long-form" for 16:9 videos (YouTube, Commercial, Documentary, Music Videos)
   * - Use format: "short-form" for 9:16 vertical videos (Reels, TikTok, YouTube Shorts)
   * - Paste any public or unlisted YouTube link into `youtubeUrl`.
   */
  projects: [
    // --- LONG-FORM (16:9) ---
    {
      id: "lf-midnight-atelier",
      title: "Midnight Atelier — Brand Documentary",
      client: "Vespera Watch Co.",
      format: "long-form",
      category: "Commercial",
      youtubeUrl: "https://www.youtube.com/watch?v=YE7VzlLtp-4",
      thumbnail:
        "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1400&q=80",
      duration: "03:18",
      year: "2026",
      metric: "420K Launch Views",
      role: "Lead Editor & Colorist",
      tools: ["DaVinci Resolve", "Premiere Pro", "Audition"],
      description:
        "A moody, tactile brand film following master watchmakers through late-night assembly. Built around rhythmic macro sound design and warm tungsten film emulation.",
      deliverables: ["16:9 Hero Film", "30s & 15s Cutdowns", "Film Emulation Grade", "5.1 / Stereo Mix"],
    },
    {
      id: "lf-creator-doc",
      title: "Inside the 72-Hour Tokyo Film Challenge",
      client: "Kaito Frames (YouTube)",
      format: "long-form",
      category: "YouTube",
      youtubeUrl: "https://www.youtube.com/watch?v=R6MlUcmOul8",
      thumbnail:
        "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=1400&q=80",
      duration: "14:52",
      year: "2026",
      metric: "1.4M Views · 64% AVD",
      role: "Narrative Editor & Motion Designer",
      tools: ["Premiere Pro", "After Effects"],
      description:
        "Fast-paced documentary-style YouTube edit engineered with a 30-second cold open, custom map animations, and seamless J/L-cut pacing to sustain watch time.",
      deliverables: ["Story Assembly", "Custom Map & UI Graphics", "Sound Effects Layering", "YouTube Master"],
    },
    {
      id: "lf-sound-of-steel",
      title: "The Architecture of Silence",
      client: "Monolith Studios",
      format: "long-form",
      category: "Documentary",
      youtubeUrl: "https://www.youtube.com/watch?v=SkVqJ1SGeL0",
      thumbnail:
        "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1400&q=80",
      duration: "08:40",
      year: "2025",
      metric: "Vimeo Staff Pick Style",
      role: "Offline/Online Editor & Sound Designer",
      tools: ["DaVinci Resolve", "After Effects"],
      description:
        "Mini-documentary exploring minimalist acoustic spaces. Focused on deliberate breathing room, layered ambient room tone, and restrained typographic chapter cards.",
      deliverables: ["Narrative Cut", "Bespoke Soundscape", "Color Pipeline", "Festival DCP & Web Master"],
    },
    {
      id: "lf-product-reveal",
      title: "Aero One — Flagship Product Launch",
      client: "Nordic Audio",
      format: "long-form",
      category: "Commercial",
      youtubeUrl: "https://www.youtube.com/watch?v=WhWc3b3KhnY",
      thumbnail:
        "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?auto=format&fit=crop&w=1400&q=80",
      duration: "01:45",
      year: "2025",
      metric: "3.8x Campaign ROAS",
      role: "Commercial Editor & Motion Compositor",
      tools: ["Premiere Pro", "After Effects", "DaVinci Resolve"],
      description:
        "High-energy commercial reveal combining match-cut transitions, beat-synced percussive cuts, and sleek kinetic typography for a flagship headphone launch.",
      deliverables: ["Hero Commercial", "Kinetic Spec Callouts", "Paid Social Cutdowns"],
    },

    // --- SHORT-FORM (9:16) ---
    {
      id: "sf-hook-breakdown",
      title: "Why Most Brand Ads Fail in 3 Seconds",
      client: "Growth Lab Founder",
      format: "short-form",
      category: "Retention",
      platform: "Reels",
      youtubeUrl: "https://www.youtube.com/watch?v=eRsGyueVLvQ",
      thumbnail:
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80",
      duration: "00:48",
      year: "2026",
      metric: "2.1M Views",
      role: "Short-Form Editor & Motion Designer",
      tools: ["Premiere Pro", "After Effects"],
      description:
        "Talking-head authority reel elevated with custom UI callouts, tactile paper/film overlays, dynamic sound risers, and clean editorial captions.",
      deliverables: ["9:16 Master", "Custom Motion Graphics", "Dynamic Captions"],
    },
    {
      id: "sf-coffee-cinema",
      title: "6AM Espresso Ritual — Speed Ramp Reel",
      client: "Roast & Co.",
      format: "short-form",
      category: "Brand Reel",
      platform: "TikTok",
      youtubeUrl: "https://www.youtube.com/watch?v=WhWc3b3KhnY",
      thumbnail:
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
      duration: "00:24",
      year: "2026",
      metric: "890K Views · 14% Share Rate",
      role: "Editor, Sound Designer & Colorist",
      tools: ["DaVinci Resolve", "Premiere Pro"],
      description:
        "Sensory micro-commercial using optical-flow speed ramps, layered foley (grinder, steam wand, ceramic clink), and rich Kodak 2383 color tones.",
      deliverables: ["Speed-Ramp Edit", "Custom Foley Mix", "Vertical Color Grade"],
    },
    {
      id: "sf-podcast-clip",
      title: "The Unfair Advantage of Storytelling",
      client: "Founders Unfiltered",
      format: "short-form",
      category: "Podcast Clip",
      platform: "Shorts",
      youtubeUrl: "https://www.youtube.com/watch?v=YE7VzlLtp-4",
      thumbnail:
        "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=900&q=80",
      duration: "00:56",
      year: "2026",
      metric: "1.1M Views",
      role: "Short-Form Editor",
      tools: ["Premiere Pro", "After Effects"],
      description:
        "Multi-cam podcast highlight recut for maximum narrative punch with clean B-roll inserts, subtle punch-ins, and studio-level vocal cleanup.",
      deliverables: ["Multi-Cam Recut", "Vocal Mastering", "Animated Subtitles"],
    },
    {
      id: "sf-streetwear-drop",
      title: "Autumn Capsule — Lookbook Teaser",
      client: "Kuro Apparel",
      format: "short-form",
      category: "Brand Reel",
      platform: "Reels",
      youtubeUrl: "https://www.youtube.com/watch?v=R6MlUcmOul8",
      thumbnail:
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
      duration: "00:31",
      year: "2025",
      metric: "Sold Out in 4 Hours",
      role: "Editor & Visual Effects",
      tools: ["After Effects", "DaVinci Resolve"],
      description:
        "High-contrast fashion teaser featuring whip-pan transitions, 16mm film burns, split-screen rhythm, and punchy bass-driven sound design.",
      deliverables: ["9:16 Teaser", "16mm Film Texture", "Beat-Synced Sound Design"],
    },
  ] as VideoProject[],

  services: [
    {
      id: "long-form-youtube",
      number: "01",
      title: "Long-Form YouTube & Documentary Editing",
      subtitle: "Story-driven 16:9 edits built for watch time",
      description:
        "End-to-end post-production for creators, podcasts, and documentary channels. I shape raw multi-hour footage into tightly paced narratives with engaging hooks, visual B-roll, and custom graphics.",
      idealFor: "YouTubers, Documentary Channels & Video Podcasts",
      deliverables: [
        "Retention-focused narrative structure & cold open",
        "B-roll sourcing, motion graphics & chapter cards",
        "Dialogue cleanup, music scoring & SFX layering",
        "Balanced color grade & 4K YouTube-ready master",
      ],
      turnaround: "3–5 days per video",
    },
    {
      id: "short-form-retainers",
      number: "02",
      title: "Short-Form Content (Reels, TikTok, Shorts)",
      subtitle: "Scroll-stopping 9:16 edits designed to convert",
      description:
        "High-impact vertical edits for personal brands, founders, and agencies. Every clip is crafted with a strong 3-second visual hook, kinetic typography, and crisp sound design—never generic templates.",
      idealFor: "Founders, Coaches, Agencies & Social Brands",
      deliverables: [
        "Hook-first pacing & seamless jump-cut cleanup",
        "Custom branded motion graphics & kinetic captions",
        "Foley sound design & trend-aware music sync",
        "Multi-platform export (IG Reels, TikTok, YT Shorts)",
      ],
      turnaround: "24–48 hours per reel",
    },
    {
      id: "commercial-brand-films",
      number: "03",
      title: "Commercial, Ad Creative & Brand Films",
      subtitle: "Agency-level polish for product launches & campaigns",
      description:
        "Cinematic brand stories, launch trailers, and performance ad variations engineered to elevate brand perception and drive measurable clicks and conversions.",
      idealFor: "DTC Brands, Startups, Production Houses",
      deliverables: [
        "Hero brand film + 30s / 15s / 6s ad cutdowns",
        "16:9, 4:5, and 9:16 aspect-ratio versioning",
        "Custom kinetic title cards & product callouts",
        "Frame.io timestamped review & clean handover",
      ],
      turnaround: "4–7 days per campaign",
    },
    {
      id: "color-sound-finishing",
      number: "04",
      title: "Color Grading & Sound Design Finishing",
      subtitle: "Turn a good rough cut into a cinema-grade release",
      description:
        "Already have an edit locked? I handle DaVinci Resolve color pipelines, film print emulation, vocal mastering, and immersive foley soundscapes to give your project a theatrical finish.",
      idealFor: "Filmmakers, Agencies & Post-Production Teams",
      deliverables: [
        "LOG / RAW color management & shot matching",
        "Custom look development & film grain texture",
        "Broadcast-standard loudness normalization (-14 LUFS)",
        "Layered ambience, risers, hits & clean stems",
      ],
      turnaround: "2–3 days",
    },
  ] as ServiceItem[],

  workflow: [
    {
      step: "01",
      title: "Brief & Footage Ingest",
      description:
        "Share your raw footage, references, and goals via Google Drive or Frame.io. I organize proxies, sync audio, and align on tone before cutting.",
    },
    {
      step: "02",
      title: "Story & Rough Cut",
      description:
        "I build the narrative spine first—tightening pacing, crafting the hook, and selecting the strongest takes so the story lands effortlessly.",
    },
    {
      step: "03",
      title: "Motion, Color & Sound",
      description:
        "Once the rhythm is dialed in, I layer custom motion graphics, foley sound design, licensed music, and film-grade color in DaVinci Resolve.",
    },
    {
      step: "04",
      title: "Review & Final Delivery",
      description:
        "Leave frame-accurate comments on Frame.io. After revisions, you receive crisp 4K masters, vertical cutdowns, and clean project files if needed.",
    },
  ] as WorkflowStep[],

  tools: [
    {
      name: "Adobe Premiere Pro",
      code: "Pr",
      category: "Primary NLE",
      role: "Long-form narrative editing, multi-cam podcasts, and fast-turnaround short-form workflows.",
      accent: "#9999FF",
    },
    {
      name: "DaVinci Resolve Studio",
      code: "Dv",
      category: "Color & Finishing",
      role: "Node-based color grading, LOG/RAW pipelines, film emulation, and Fairlight audio finishing.",
      accent: "#E2B46D",
    },
    {
      name: "Adobe After Effects",
      code: "Ae",
      category: "Motion Graphics",
      role: "Custom kinetic typography, UI animations, 3D camera tracking, map visuals, and VFX cleanup.",
      accent: "#B892FF",
    },
    {
      name: "Adobe Audition",
      code: "Au",
      category: "Audio & Sound",
      role: "Dialogue de-noising, EQ/compression chains, foley layering, and loudness mastering.",
      accent: "#4CE0B3",
    },
    {
      name: "Frame.io",
      code: "Fr",
      category: "Client Review",
      role: "Frame-accurate timestamped feedback, version comparisons, and seamless cloud delivery.",
      accent: "#7C8BFF",
    },
    {
      name: "CapCut Pro",
      code: "Cc",
      category: "Rapid Social",
      role: "High-velocity vertical social edits and agile creator retainers when speed is paramount.",
      accent: "#E5E5E5",
    },
  ] as ToolItem[],

  skills: [
    {
      title: "Narrative Pacing & Retention",
      description:
        "Structuring cold opens, visual pattern interrupts, and emotional arcs that keep viewers watching from second one to the final frame.",
      tags: ["Cold Opens", "Story Assembly", "AVD Optimization"],
    },
    {
      title: "Short-Form Hook Engineering",
      description:
        "Designing vertical edits for Reels, TikTok, and Shorts with kinetic rhythm, readable typography, and zero wasted frames.",
      tags: ["9:16 Framing", "Kinetic Captions", "Speed Ramps"],
    },
    {
      title: "Cinematic Color Grading",
      description:
        "Balancing multi-camera LOG footage, protecting skin tones, and building cohesive film-inspired looks in DaVinci Resolve.",
      tags: ["Shot Matching", "Film Emulation", "Skin Tone Balance"],
    },
    {
      title: "Sound Design & Mixing",
      description:
        "Elevating visuals with tactile foley, atmospheric risers, clean vocal chains, and seamless music transitions.",
      tags: ["Foley & SFX", "Vocal Cleanup", "Music Scoring"],
    },
    {
      title: "Motion Graphics & Visuals",
      description:
        "Building bespoke lower thirds, animated data callouts, UI recreations, and clean title sequences in After Effects.",
      tags: ["Title Sequences", "UI Callouts", "Keyframing"],
    },
    {
      title: "Reliable Client Pipeline",
      description:
        "Organized project bins, proxy workflows for 4K/6K footage, clear communication, and on-time delivery across time zones.",
      tags: ["Proxy Workflows", "Frame.io", "On-Time Delivery"],
    },
  ] as SkillItem[],

  socials: [
    { label: "YouTube", href: "https://youtube.com", handle: "@benrivera" },
    { label: "Instagram", href: "https://instagram.com", handle: "@benrivera.edits" },
    { label: "LinkedIn", href: "https://linkedin.com", handle: "in/benrivera" },
    { label: "X / Twitter", href: "https://x.com", handle: "@benriveracuts" },
  ] as SocialLink[],
};
