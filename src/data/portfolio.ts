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
  duration?: string;
  year?: string;
  /** Optional highlight note shown on the project */
  metric?: string;
  /** Platform label for short-form videos, e.g. "Shorts", "Reels", "TikTok" */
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
 */
export const PORTFOLIO = {
  profile: {
    name: "Ben Hernandez",
    fullName: "Harold Benedict Hernandez",
    monogram: "BH",
    role: "Video Editor & Filmmaker",
    availability: "Available for freelance & part-time roles",
    location: "Remote · Worldwide",
    email: "haroldbenedicthernandez@gmail.com",
    bookingUrl: "",
    /** Optional Web3Forms access key (free at https://web3forms.com) for live contact form delivery */
    web3FormsAccessKey: "6e1be787-99e2-4b73-9e1d-c6e2b64190ca",
    headline: {
      prefix: "Video editing shaped by",
      emphasis: "story, rhythm,",
      suffix: "and filmmaking.",
    },
    subheadline:
      "I cut long-form YouTube videos, VSLs, short films, and vertical short-form series—bringing a writer-director's eye for pacing, structure, and visual clarity to every timeline.",
    bio: [
      "I'm Harold Benedict Hernandez—most clients know me as Ben. Over the past 3 years, I've delivered 120+ long-form videos and 150+ short-form edits for creators, real estate channels, businesses, and public campaigns.",
      "Beyond post-production, I write, direct, and edit my own films. Being hands-on with film production gives me a sharper instinct in the edit—understanding story beats, camera intent, and how every cut serves the viewer.",
      "I'm also an IT student who builds websites and works with data analytics—bringing a technical, analytical mindset that helps with structured workflows, platform strategy, and understanding what keeps audiences watching.",
    ],
    stats: [
      { value: "120+", label: "Long-Form Videos Delivered" },
      { value: "150+", label: "Short-Form Videos Delivered" },
      { value: "3 Years", label: "Editing & Production Experience" },
      { value: "16:9 / 9:16", label: "Native Format Delivery" },
    ],
  },

  /**
   * All Long-Form (16:9) and Short-Form (9:16) YouTube edits.
   */
  projects: [
    // --- LONG-FORM (16:9) ---
    {
      id: "lf-south-forbes-villas",
      title: "South Forbes Villas — Premium Lot Tour",
      client: "The Property Geek",
      format: "long-form",
      category: "Real Estate",
      youtubeUrl: "https://www.youtube.com/watch?v=DV8xT1zZyhQ&t=629s",
      role: "Video Editor",
      tools: ["DaVinci Resolve"],
      description:
        "Full property walkthrough highlighting South Forbes Villas in Greenfield-Nuvali-Silang, structured for clear pacing, crisp visual callouts, and viewer retention.",
      deliverables: ["16:9 YouTube Master", "Property Callouts", "Audio Cleanup & Color"],
    },
    {
      id: "lf-commercial-lot-santa-rosa",
      title: "Commercial Lot Beside LTO Santa Rosa",
      client: "The Property Geek",
      format: "long-form",
      category: "Real Estate",
      youtubeUrl: "https://www.youtube.com/watch?v=xLRfaWMMqV8",
      role: "Video Editor",
      tools: ["DaVinci Resolve"],
      description:
        "Location-focused real estate feature in Greenfield City, Santa Rosa, Laguna—balancing host commentary with establishing B-roll and clean visual pacing.",
      deliverables: ["16:9 YouTube Master", "B-Roll Sequencing", "Color & Audio Mix"],
    },
    {
      id: "lf-tapis-short-film",
      title: "TAPIS — Documentary-Drama Short Film",
      client: "Original Film",
      format: "long-form",
      category: "Short Film",
      youtubeUrl: "https://youtu.be/V24E10DpnWw",
      role: "Writer, Director & Editor",
      tools: ["DaVinci Resolve"],
      description:
        "Documentary-drama short film exploring ethnocentrism and cultural relativism—written, directed, and edited from script through final picture, sound, and color.",
      deliverables: ["Screenwriting & Direction", "Narrative Edit", "Sound & Color Grade"],
    },
    {
      id: "lf-mag-sk-ka",
      title: "Mag-SK Ka?",
      client: "Original Film",
      format: "long-form",
      category: "Short Film",
      youtubeUrl: "https://www.youtube.com/watch?v=vLisvVQG6QI",
      role: "Film Editor",
      tools: ["DaVinci Resolve"],
      description:
        "Narrative short film edited in close collaboration with the director and writers—shaping pacing, scene rhythm, sound, and color to bring their vision to life.",
      deliverables: ["Narrative Edit", "Pacing & Assembly", "Sound & Color Grade"],
    },
    {
      id: "lf-community-game-show-ep5",
      title: "Community Game Show (EP5): I-Translate mo Cong!",
      client: "Community Game Show",
      format: "long-form",
      category: "YouTube",
      youtubeUrl: "https://youtu.be/0WCcAef1LfE",
      role: "Video Editor",
      tools: ["DaVinci Resolve", "CapCut Pro"],
      description:
        "High-energy community game show episode edited strictly to the writers' script and creative instructions—dialing in comedic timing, visual cues, and sound design.",
      deliverables: ["Full Episode Edit", "Script-Accurate Pacing", "Graphics & Sound Effects"],
    },
    {
      id: "lf-tyrese-haliburton-challenge",
      title: "Tyrese Haliburton Challenge — M. Stickel",
      client: "MrBeast-Style YouTube Video",
      format: "long-form",
      category: "YouTube",
      youtubeUrl: "https://www.youtube.com/watch?v=UO6r9WITBT0",
      role: "Video Editor",
      tools: ["DaVinci Resolve", "CapCut Pro"],
      description:
        "Fast-paced MrBeast-style YouTube challenge edit built for high retention, comedic timing, and clean visual storytelling from hook to payoff.",
      deliverables: ["YouTube Edit", "Pacing & Sound Effects", "Final 16:9 Export"],
    },
    {
      id: "lf-supercharged-productivity-vsl",
      title: "Supercharged Productivity (VSL)",
      client: "Client VSL",
      format: "long-form",
      category: "VSL & Promo",
      youtubeUrl: "https://youtu.be/Stdw-4S_C64",
      role: "Video Editor",
      tools: ["DaVinci Resolve", "CapCut Pro"],
      description:
        "Video Sales Letter edited for message clarity, visual retention, and persuasive rhythm—keeping complex ideas effortless to follow.",
      deliverables: ["VSL Assembly", "On-Screen Graphics & Text", "Audio Mastering"],
    },
    {
      id: "lf-10k-hour-tracker-walkthrough",
      title: "$10K Hour Tracker Dashboard Walkthrough",
      client: "Client Walkthrough",
      format: "long-form",
      category: "VSL & Promo",
      youtubeUrl: "https://youtu.be/KndotlQKzdY",
      role: "Video Editor",
      tools: ["DaVinci Resolve", "CapCut Pro"],
      description:
        "Clean product walkthrough combining screen recordings, smooth zoom-ins, and focused visual highlights to guide viewers through the dashboard.",
      deliverables: ["Product Walkthrough Edit", "Zoom & UI Highlights", "Clean Vocal Mix"],
    },
    {
      id: "lf-grand-zumba-event",
      title: "Grand Zumba — Event Feature",
      client: "Event Coverage",
      format: "long-form",
      category: "Event",
      youtubeUrl: "https://www.youtube.com/watch?v=bysn0eFfy5I&t=82s",
      role: "Videographer & Editor",
      tools: ["DaVinci Resolve"],
      description:
        "High-energy event feature shot and edited by Ben Hernandez—capturing the atmosphere, movement, and crowd energy of the Grand Zumba community event.",
      deliverables: ["On-Site Filming", "Event Highlight Edit", "Music Sync & Color"],
    },
    {
      id: "lf-chess-storytelling",
      title: "CHESS: History, Rules, and Cultural Significance",
      client: "Storytelling & Game Mechanics",
      format: "long-form",
      category: "YouTube",
      youtubeUrl: "https://www.youtube.com/watch?v=DGeSuDmVZP8&t=15s",
      role: "Editor & Actor",
      tools: ["DaVinci Resolve"],
      description:
        "Storytelling-driven video exploring the history, game mechanics, and cultural significance of chess—edited for engaging pacing and visual clarity, with Ben also acting on screen.",
      deliverables: ["Narrative Edit", "On-Screen Acting", "Visual Explainers & Pacing"],
    },

    // --- SHORT-FORM (9:16) ---
    {
      id: "sf-renting-1-percent",
      title: "Renting Ka Ba Ngayon? (1% Increase Rule)",
      client: "The Property Geek",
      format: "short-form",
      category: "Real Estate",
      platform: "Shorts",
      youtubeUrl: "https://www.youtube.com/shorts/8QPyCtO1AXk",
      role: "Short-Form Editor",
      tools: ["CapCut Pro", "DaVinci Resolve"],
      description:
        "Punchy real estate tip cut for vertical feeds with immediate hook pacing, clean captions, and clear visual emphasis.",
      deliverables: ["9:16 Vertical Master", "Dynamic Captions", "Audio Polish"],
    },
    {
      id: "sf-bus-rapid-transit",
      title: "Bus Rapid Transit in the South (Ayala Nuvali)",
      client: "The Property Geek",
      format: "short-form",
      category: "Real Estate",
      platform: "Shorts",
      youtubeUrl: "https://www.youtube.com/shorts/IXWI4RjMamo",
      role: "Short-Form Editor",
      tools: ["CapCut Pro", "DaVinci Resolve"],
      description:
        "Fast-paced infrastructure update highlighting Nuvali and Southmont with tight B-roll cuts and mobile-first typography.",
      deliverables: ["9:16 Vertical Master", "B-Roll Cutdowns", "Captions & SFX"],
    },
    {
      id: "sf-serin-terraces-tagaytay",
      title: "Serin Terraces Tagaytay — Ayala Land's Hidden Gem",
      client: "Dream Homes 101",
      format: "short-form",
      category: "Real Estate",
      platform: "Shorts",
      youtubeUrl: "https://www.youtube.com/shorts/Zxez7fb5-DU",
      role: "Short-Form Editor",
      tools: ["CapCut Pro", "DaVinci Resolve"],
      description:
        "Property showcase reel edited to spotlight Serin Terraces Tagaytay with smooth pacing, clean framing, and atmospheric music sync.",
      deliverables: ["9:16 Showcase Reel", "Music Sync", "Color & Captions"],
    },
    {
      id: "sf-5-reasons-choosing-rest",
      title: "5 Reasons Thousands Are Choosing Rest",
      client: "Brand Short",
      format: "short-form",
      category: "Commercial",
      platform: "Shorts",
      youtubeUrl: "https://youtube.com/shorts/OiGIRRiR1ko?feature=share",
      role: "Short-Form Editor",
      tools: ["CapCut Pro", "DaVinci Resolve"],
      description:
        "Conversion-focused vertical ad structured around clear numbered beats, crisp pacing, and legible on-screen messaging.",
      deliverables: ["9:16 Ad Creative", "Text Callouts", "Sound & Pacing"],
    },
    {
      id: "sf-cong-roy-medical-mission",
      title: "Congressman Roy Gonzales — Medical Mission",
      client: "Office of Cong. Roy Gonzales",
      format: "short-form",
      category: "Public Service",
      platform: "Reel",
      youtubeUrl:
        "https://drive.google.com/file/d/1j2zC-oUXeZ5Xu1PQ4KuLvbptKhubAinr/view?usp=sharing",
      role: "Short-Form Editor",
      tools: ["CapCut Pro", "DaVinci Resolve"],
      description:
        "Public service highlight reel capturing the Medical Mission community outreach with warm storytelling, clean pacing, and clear visual flow.",
      deliverables: ["9:16 Highlight Reel", "Event Coverage Cut", "Audio & Color"],
    },
    {
      id: "sf-cong-roy-gas-voucher",
      title: "Congressman Roy Gonzales — Gas Voucher",
      client: "Office of Cong. Roy Gonzales",
      format: "short-form",
      category: "Public Service",
      platform: "Shorts",
      youtubeUrl: "https://youtube.com/shorts/mF8PsNQ2hRM",
      role: "Short-Form Editor",
      tools: ["CapCut Pro", "DaVinci Resolve"],
      description:
        "Concise social recap of the Gas Voucher initiative cut for clarity, warmth, and immediate audience engagement.",
      deliverables: ["9:16 Social Recap", "Pacing & Subtitles", "Final Export"],
    },
  ] as VideoProject[],

  services: [
    {
      id: "long-form-youtube",
      number: "01",
      title: "Long-Form YouTube, VSLs & Real Estate",
      description:
        "End-to-end editing for YouTube channels, property tours, walkthroughs, and VSLs. I shape raw footage into clear, engaging narratives with tight pacing, B-roll, and clean audio.",
      idealFor: "YouTubers, Real Estate Channels, Businesses",
      deliverables: [
        "Story assembly & retention-focused pacing",
        "B-roll sequencing, callouts & clean graphics",
        "Dialogue cleanup, music scoring & SFX",
        "Color grading & 16:9 YouTube master",
      ],
      turnaround: "2–5 days",
    },
    {
      id: "short-form-series",
      number: "02",
      title: "Short-Form Series (Shorts, Reels, TikTok)",
      description:
        "High-clarity 9:16 vertical edits built for mobile feeds—combining strong opening hooks, readable captions, and purposeful sound design.",
      idealFor: "Creators, Founders, Brands & Campaigns",
      deliverables: [
        "Hook-first pacing & jump-cut refinement",
        "Clean captions & visual highlights",
        "Music sync & sound design",
        "9:16 exports ready for Shorts, Reels & TikTok",
      ],
      turnaround: "24–48 hours",
    },
    {
      id: "narrative-short-films",
      number: "03",
      title: "Narrative Editing & Filmmaking",
      description:
        "Story-driven editing informed by hands-on writing, directing, and film production experience—from short films and documentaries to brand stories.",
      idealFor: "Filmmakers, Agencies & Production Teams",
      deliverables: [
        "Narrative assembly & dramatic pacing",
        "Scene rhythm, J/L cuts & emotional flow",
        "Soundscape layering & dialogue balance",
        "Cinematic color grade in DaVinci Resolve",
      ],
      turnaround: "Per project",
    },
    {
      id: "part-time-retainers",
      number: "04",
      title: "Part-Time & Ongoing Editing Support",
      description:
        "Consistent weekly output for channels and teams that need a dependable editor who learns your style, meets deadlines, and keeps post-production moving smoothly.",
      idealFor: "Growing Channels, Agencies & Content Teams",
      deliverables: [
        "Dedicated weekly long-form or short-form volume",
        "Consistent visual style & channel templates",
        "Direct communication & organized revisions",
        "Reliable turnaround across ongoing schedules",
      ],
      turnaround: "Ongoing / Weekly",
    },
  ] as ServiceItem[],

  workflow: [
    {
      step: "01",
      title: "Brief & Footage",
      description:
        "Share your raw footage, references, and goals. I review the material and align on pacing and tone before cutting.",
    },
    {
      step: "02",
      title: "Story & Rough Cut",
      description:
        "I build the narrative spine first—tightening the hook, trimming dead air, and locking the rhythm of the video.",
    },
    {
      step: "03",
      title: "Polish, Sound & Color",
      description:
        "Add captions, visual callouts, music, sound effects, and balanced color grading in DaVinci Resolve or CapCut Pro.",
    },
    {
      step: "04",
      title: "Review & Delivery",
      description:
        "You review the cut, request any adjustments, and receive clean, upload-ready 16:9 or 9:16 final masters.",
    },
  ] as WorkflowStep[],

  tools: [
    {
      name: "DaVinci Resolve",
      code: "Dv",
      category: "Editing, Color & Audio",
      role: "Primary suite for long-form edits, narrative films, S-Log & Apple Log to Rec.709 color pipelines, node-based grading, and Fairlight audio finishing.",
    },
    {
      name: "CapCut Pro",
      code: "Cc",
      category: "Short-Form & Social",
      role: "Fast-turnaround vertical 9:16 edits, dynamic captions, and agile social content pipelines.",
    },
  ] as ToolItem[],

  skills: [
    {
      title: "Narrative Editing & Pacing",
      description:
        "Shaping raw footage into cohesive stories with strong hooks, clean rhythm, and sustained watch time.",
    },
    {
      title: "Writing, Directing & Film Production",
      description:
        "Hands-on filmmaking background that brings story structure, shot awareness, and production fluency into every edit.",
    },
    {
      title: "Short-Form Vertical Editing",
      description:
        "9:16 framing, legible captions, and snappy beat-driven cuts tailored for YouTube Shorts, Reels, and TikTok.",
    },
    {
      title: "Color Grading & Log-to-Rec.709 Pipeline",
      description:
        "Converting Sony S-Log and Apple Log footage into balanced, graded Rec.709—with clean shot matching, natural skin tones, and cohesive cinematic looks in DaVinci Resolve.",
    },
    {
      title: "Sound Design & Vocal Clarity",
      description:
        "Clean dialogue leveling, music transitions, and purposeful sound effects that elevate every scene.",
    },
    {
      title: "Reliable Remote Collaboration",
      description:
        "Clear communication, organized revisions, and dependable delivery for freelance and part-time teams.",
    },
  ] as SkillItem[],

  socials: [
    {
      label: "YouTube",
      href: "https://www.youtube.com/@ben_hrnndz",
      handle: "@ben_hrnndz",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/ben_hrnndz/",
      handle: "@ben_hrnndz",
    },
    {
      label: "TikTok",
      href: "https://www.tiktok.com/@ben_hrnndz",
      handle: "@ben_hrnndz",
    },
    {
      label: "Messenger",
      href: "https://www.facebook.com/benhrnndz",
      handle: "benhrnndz",
    },
  ] as SocialLink[],
};
