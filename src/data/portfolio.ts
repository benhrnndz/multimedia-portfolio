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
  /** Highlight metric shown on the project, e.g. "1.2M views" */
  metric?: string;
  /** Platform label for short-form videos, e.g. "Reels", "TikTok", "Shorts" */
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
}

export interface SkillItem {
  title: string;
  description: string;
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
    role: "Video Editor",
    availability: "Available for freelance & full-time roles",
    location: "Remote · Worldwide",
    email: "hello@benrivera.studio",
    bookingUrl: "https://cal.com",
    /** Optional Web3Forms access key (free at https://web3forms.com) for live contact form delivery */
    web3FormsAccessKey: "",
    headline: {
      prefix: "Video editing shaped around",
      emphasis: "rhythm, story,",
      suffix: "and retention.",
    },
    subheadline:
      "I cut long-form YouTube documentaries, brand films, and vertical short-form series—handling narrative assembly, sound design, motion graphics, and final color.",
    bio: [
      "I work with creators, founders, and production teams to turn raw hours of footage into tight, watchable films. Whether it's a 15-minute documentary or a 30-second vertical cut, the job is the same: earn the next second.",
      "Clients keep coming back because post-production stays predictable—organized bins, clear review rounds on Frame.io, and reliable delivery without hand-holding.",
    ],
    stats: [
      { value: "120+", label: "Edits Delivered" },
      { value: "18M+", label: "Organic Views" },
      { value: "48h", label: "Typical First Cut" },
      { value: "16:9 / 9:16", label: "Native Delivery" },
    ],
  },

  showreel: {
    id: "showreel-2026",
    title: "2026 Editing Showreel",
    client: "Selected Commercial & Creator Work",
    format: "long-form" as VideoFormat,
    category: "Showreel",
    youtubeUrl: "https://www.youtube.com/watch?v=eRsGyueVLvQ",
    thumbnail:
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1600&q=85",
    duration: "01:42",
    year: "2026",
    metric: "4K · 24fps",
    role: "Editor, Colorist & Sound Design",
    tools: ["Premiere Pro", "DaVinci Resolve", "After Effects"],
    description:
      "Selected cuts from commercial brand films, long-form YouTube documentaries, and short-form social campaigns.",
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
      title: "Midnight Atelier",
      client: "Vespera Watch Co.",
      format: "long-form",
      category: "Commercial",
      youtubeUrl: "https://www.youtube.com/watch?v=YE7VzlLtp-4",
      thumbnail:
        "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1400&q=80",
      duration: "03:18",
      year: "2026",
      metric: "420K views",
      role: "Lead Editor & Colorist",
      tools: ["DaVinci Resolve", "Premiere Pro", "Audition"],
      description:
        "Brand film following watchmakers through late-night assembly. Cut around macro mechanical foley and a restrained tungsten film grade.",
      deliverables: ["16:9 Hero Film", "30s & 15s Cutdowns", "Color Grade", "Stereo Mix"],
    },
    {
      id: "lf-creator-doc",
      title: "72 Hours Shooting on 16mm in Tokyo",
      client: "Kaito Frames",
      format: "long-form",
      category: "YouTube",
      youtubeUrl: "https://www.youtube.com/watch?v=R6MlUcmOul8",
      thumbnail:
        "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=1400&q=80",
      duration: "14:52",
      year: "2026",
      metric: "1.4M views · 64% AVD",
      role: "Narrative Editor & Motion",
      tools: ["Premiere Pro", "After Effects"],
      description:
        "Documentary-style YouTube edit structured with a tight 30-second cold open, custom map sequences, and clean J/L-cut dialogue pacing.",
      deliverables: ["Story Assembly", "Map & Title Graphics", "SFX Layering", "4K YouTube Master"],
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
      metric: "Short Doc",
      role: "Editor & Sound Design",
      tools: ["DaVinci Resolve", "After Effects"],
      description:
        "Mini-documentary profiling acoustic architects. Built with deliberate breathing room, layered room tone, and quiet typographic chapters.",
      deliverables: ["Narrative Cut", "Soundscape Mix", "Color Pipeline", "Web Master"],
    },
    {
      id: "lf-product-reveal",
      title: "Aero One — Product Launch",
      client: "Nordic Audio",
      format: "long-form",
      category: "Commercial",
      youtubeUrl: "https://www.youtube.com/watch?v=WhWc3b3KhnY",
      thumbnail:
        "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?auto=format&fit=crop&w=1400&q=80",
      duration: "01:45",
      year: "2025",
      metric: "3.8x ROAS",
      role: "Commercial Editor",
      tools: ["Premiere Pro", "After Effects", "DaVinci Resolve"],
      description:
        "Product reveal combining match cuts, percussive rhythm, and minimal spec callouts for a flagship headphone release.",
      deliverables: ["Hero Commercial", "Spec Callouts", "Paid Social Cutdowns"],
    },

    // --- SHORT-FORM (9:16) ---
    {
      id: "sf-hook-breakdown",
      title: "Why Most Brand Ads Lose You in 3 Seconds",
      client: "Growth Lab",
      format: "short-form",
      category: "Retention",
      platform: "Reels",
      youtubeUrl: "https://www.youtube.com/watch?v=eRsGyueVLvQ",
      thumbnail:
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80",
      duration: "00:48",
      year: "2026",
      metric: "2.1M views",
      role: "Short-Form Editor",
      tools: ["Premiere Pro", "After Effects"],
      description:
        "Founder breakdown edited with custom UI callouts, clean editorial captions, and restrained sound risers.",
      deliverables: ["9:16 Master", "Motion Callouts", "Captions"],
    },
    {
      id: "sf-coffee-cinema",
      title: "6AM Espresso Ritual",
      client: "Roast & Co.",
      format: "short-form",
      category: "Brand Reel",
      platform: "TikTok",
      youtubeUrl: "https://www.youtube.com/watch?v=WhWc3b3KhnY",
      thumbnail:
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
      duration: "00:24",
      year: "2026",
      metric: "890K views",
      role: "Editor & Sound Design",
      tools: ["DaVinci Resolve", "Premiere Pro"],
      description:
        "Sensory micro-commercial using optical-flow speed ramps, tactile foley, and warm 2383 film tones.",
      deliverables: ["Speed-Ramp Cut", "Foley Mix", "Vertical Color Grade"],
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
      metric: "1.1M views",
      role: "Short-Form Editor",
      tools: ["Premiere Pro", "After Effects"],
      description:
        "Multi-cam podcast excerpt tightened for narrative flow with contextual B-roll and clean vocal mastering.",
      deliverables: ["Multi-Cam Recut", "Vocal Cleanup", "Subtitles"],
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
      metric: "Launch Teaser",
      role: "Editor & Compositing",
      tools: ["After Effects", "DaVinci Resolve"],
      description:
        "High-contrast fashion teaser built with whip-pan match cuts, 16mm texture overlays, and bass-driven pacing.",
      deliverables: ["9:16 Teaser", "16mm Film Texture", "Sound Design"],
    },
  ] as VideoProject[],

  services: [
    {
      id: "long-form-youtube",
      number: "01",
      title: "Long-Form YouTube & Documentaries",
      description:
        "Full post-production for creators, video essays, and documentary channels. I take raw multi-hour shoots and shape the narrative arc, cold open, pacing, B-roll, and final mix.",
      idealFor: "YouTubers, Documentary Channels, Video Podcasts",
      deliverables: [
        "Story assembly & retention-focused cold open",
        "Custom motion graphics, maps & chapter cards",
        "Dialogue cleanup, music scoring & SFX",
        "Color grade & 4K YouTube master",
      ],
      turnaround: "3–5 days",
    },
    {
      id: "short-form-retainers",
      number: "02",
      title: "Short-Form Series (Reels, TikTok, Shorts)",
      description:
        "Vertical 9:16 edits cut with clear visual hooks, readable typography, and intentional sound design—never recycled templates.",
      idealFor: "Founders, Personal Brands, Social Teams",
      deliverables: [
        "Tight hook pacing & clean jump-cut flow",
        "Custom motion callouts & editorial captions",
        "Foley SFX & music sync",
        "9:16 masters ready for IG, TikTok & Shorts",
      ],
      turnaround: "24–48 hours",
    },
    {
      id: "commercial-brand-films",
      number: "03",
      title: "Commercial & Brand Films",
      description:
        "Hero launch films and performance cutdowns for product releases and brand campaigns, delivered across every aspect ratio your media plan needs.",
      idealFor: "Brands, Startups, Agencies",
      deliverables: [
        "Hero film + 30s / 15s / 6s cutdowns",
        "16:9, 4:5, and 9:16 versioning",
        "Kinetic title cards & product callouts",
        "Frame.io review & clean project handover",
      ],
      turnaround: "4–7 days",
    },
    {
      id: "color-sound-finishing",
      number: "04",
      title: "Color Grading & Sound Finishing",
      description:
        "Already have picture lock? I handle DaVinci Resolve color management, film print emulation, vocal mastering, and layered foley soundscapes.",
      idealFor: "Filmmakers, Agencies, Post Teams",
      deliverables: [
        "LOG / RAW color pipeline & shot matching",
        "Look development & subtle film grain",
        "Loudness mastering (-14 LUFS web standard)",
        "Clean dialogue, music & SFX stems",
      ],
      turnaround: "2–3 days",
    },
  ] as ServiceItem[],

  workflow: [
    {
      step: "01",
      title: "Ingest & Brief",
      description:
        "Send raw footage and references via Drive or Frame.io. I build proxies, sync audio, and align on tone before cutting.",
    },
    {
      step: "02",
      title: "Story & Rough Cut",
      description:
        "Narrative structure comes first—nailing the hook, trimming dead weight, and locking the rhythm of the piece.",
    },
    {
      step: "03",
      title: "Motion, Sound & Color",
      description:
        "Layer custom graphics, foley sound design, licensed score, and balanced film color in DaVinci Resolve.",
    },
    {
      step: "04",
      title: "Review & Delivery",
      description:
        "Leave frame-accurate notes on Frame.io. Once approved, receive 4K masters and vertical cutdowns.",
    },
  ] as WorkflowStep[],

  tools: [
    {
      name: "Adobe Premiere Pro",
      code: "Pr",
      category: "Primary NLE",
      role: "Long-form narrative editing, multi-cam podcasts, and fast social turnarounds.",
    },
    {
      name: "DaVinci Resolve Studio",
      code: "Dv",
      category: "Color & Finishing",
      role: "Node-based grading, LOG/RAW pipelines, film emulation, and Fairlight audio.",
    },
    {
      name: "Adobe After Effects",
      code: "Ae",
      category: "Motion Graphics",
      role: "Kinetic typography, UI callouts, 3D camera tracking, and cleanup.",
    },
    {
      name: "Adobe Audition",
      code: "Au",
      category: "Audio & Mixing",
      role: "Dialogue de-noising, vocal EQ/compression chains, and loudness mastering.",
    },
    {
      name: "Frame.io",
      code: "Fr",
      category: "Review Pipeline",
      role: "Timestamped client feedback, version comparisons, and cloud delivery.",
    },
    {
      name: "CapCut Pro",
      code: "Cc",
      category: "Rapid Social",
      role: "Agile vertical edits for high-volume creator schedules.",
    },
  ] as ToolItem[],

  skills: [
    {
      title: "Narrative Pacing & Retention",
      description:
        "Structuring cold opens, visual pattern interrupts, and emotional beats that sustain watch time.",
    },
    {
      title: "Short-Form Hook Structure",
      description:
        "Vertical 9:16 framing, kinetic captions, and rhythmic cuts built for mobile feeds.",
    },
    {
      title: "Cinematic Color Grading",
      description:
        "Matching multi-camera LOG footage, protecting skin tones, and developing cohesive film looks.",
    },
    {
      title: "Sound Design & Mixing",
      description:
        "Tactile foley, atmospheric transitions, clean dialogue chains, and seamless music edits.",
    },
    {
      title: "Motion Graphics & Titles",
      description:
        "Minimalist lower thirds, animated data callouts, UI recreations, and clean title sequences.",
    },
    {
      title: "Organized Post Pipeline",
      description:
        "Clean bin structures, 4K/6K proxy workflows, clear communication, and dependable deadlines.",
    },
  ] as SkillItem[],

  socials: [
    { label: "YouTube", href: "https://youtube.com", handle: "@benrivera" },
    { label: "Instagram", href: "https://instagram.com", handle: "@benrivera.edits" },
    { label: "LinkedIn", href: "https://linkedin.com", handle: "in/benrivera" },
    { label: "X / Twitter", href: "https://x.com", handle: "@benriveracuts" },
  ] as SocialLink[],
};
