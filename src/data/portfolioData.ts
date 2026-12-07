export type PortfolioCategory =
  | 'All Projects'
  | 'Gaming Logos'
  | 'Twitch Branding'
  | 'Stream Overlays'
  | 'Animated Alerts'
  | 'Emotes'
  | 'VTuber Art'
  | 'Digital Illustrations'
  | 'Web Development'
  | 'Web Design';

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All Projects',
  'Gaming Logos',
  'Twitch Branding',
  'Stream Overlays',
  'Animated Alerts',
  'Emotes',
  'VTuber Art',
  'Digital Illustrations',
  'Web Development',
  'Web Design',
];

export interface ServiceItem {
  number: string;
  title: string;
  subtitle: string;
  items: string[];
  iconName: 'pen' | 'tv' | 'sparkles' | 'user' | 'box' | 'globe';
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Graphic Design',
    subtitle: 'Original visual identities crafted from scratch',
    items: [
      'Custom gaming logos',
      'Mascot illustrations',
      'Character logos',
      'Typography designs',
      'Personal brand identities',
      'Digital illustrations',
    ],
    iconName: 'pen',
  },
  {
    number: '02',
    title: 'Twitch & Streaming Branding',
    subtitle: 'Cohesive broadcast systems built for creators',
    items: [
      'Twitch profile graphics',
      'Channel & offline banners',
      'Starting Soon / BRB / Ending screens',
      'Webcam frames & chat boxes',
      'Custom stream panels',
      'Complete stream branding',
    ],
    iconName: 'tv',
  },
  {
    number: '03',
    title: 'Animated Alerts & Emotes',
    subtitle: 'Expressive motion moments for live communities',
    items: [
      'Animated follow alerts',
      'Subscriber notifications',
      'Donation & raid alerts',
      'Animated emotes',
      'Custom reaction stickers',
      'Stream notification packages',
    ],
    iconName: 'sparkles',
  },
  {
    number: '04',
    title: 'VTuber & Character Design',
    subtitle: 'Anime-inspired personas with distinct presence',
    items: [
      'Custom VTuber character concepts',
      '2D character design',
      'Anime-inspired avatars',
      'Character illustrations',
      'VTuber model artwork',
      'Rigging & animation projects',
    ],
    iconName: 'user',
  },
  {
    number: '05',
    title: 'CG & Digital Art',
    subtitle: 'Luminous dimensional artwork and visual effects',
    items: [
      '3D-inspired artwork',
      'Digital character concepts',
      'Visual effects & lighting',
      'Gaming key artwork',
      'Cinematic compositions',
      'Creative visual experiments',
    ],
    iconName: 'box',
  },
  {
    number: '06',
    title: 'Website Design',
    subtitle: 'Interactive web worlds tailored to your brand',
    items: [
      'Modern portfolio websites',
      'Creative landing pages',
      'Personal brand websites',
      'Responsive website layouts',
      'Interactive visual experiences',
    ],
    iconName: 'globe',
  },
];

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All Projects'>;
  conceptLabel: string;
  description: string;
  extendedNotes: string;
  tools: string[];
  image?: string;
  interactiveType?: 'alert-simulator' | 'emote-showcase' | 'twitch-branding';
  featured?: boolean;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'seraph-crest-identity',
    title: 'Valkyrie Rose Crest',
    category: 'Gaming Logos',
    conceptLabel: 'Concept Study',
    description:
      'Sculpted chrome-and-rose metallic emblem concept exploring sharp esports geometry with feminine luxury finishing.',
    extendedNotes:
      'Developed as an original studio concept study demonstrating custom vector crest construction, metallic specular lighting, and high-contrast monogram hierarchy for competitive gaming teams and solo creators.',
    tools: ['Adobe Illustrator', 'Adobe Photoshop', 'CG Lighting'],
    image: '/src/assets/images/concept_gaming_identity_1796395373092.jpg',
    featured: true,
  },
  {
    id: 'obsidian-bloom-overlay',
    title: 'Obsidian Bloom Broadcast Suite',
    category: 'Stream Overlays',
    conceptLabel: 'Concept Study',
    description:
      'Modular dark-glass stream overlay concept combining delicate hot pink hairline framing with unobstructed gameplay space.',
    extendedNotes:
      'Concept architecture built for high-clarity live broadcasting: includes matching Starting Soon, In-Game HUD, Webcam Frame, and Chat Container geometry without visual clutter.',
    tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Motion Layout'],
    image: '/src/assets/images/concept_stream_package_1796395373760.jpg',
    featured: true,
  },
  {
    id: 'velvet-horizon-cg',
    title: 'Velvet Horizon Ribbon Study',
    category: 'Digital Illustrations',
    conceptLabel: 'Original Concept',
    description:
      'Translucent obsidian glass ribbons interwoven with rose and violet volumetric light exploring dimensional depth.',
    extendedNotes:
      'An experimental CG & digital illustration study balancing dark matte negative space with luminous magenta refraction and soft atmospheric bloom.',
    tools: ['3D & CG Workflows', 'Adobe Photoshop', 'Color Grading'],
    image: '/src/assets/images/concept_cg_illustration_1796395373843.jpg',
  },
  {
    id: 'am-studio-persona-concept',
    title: 'AM Studio Digital Persona',
    category: 'VTuber Art',
    conceptLabel: 'Personal Avatar Concept',
    description:
      'Original anime-inspired digital avatar concept featuring custom pink-violet gaming attire, headset hardware, and turnaround studies.',
    extendedNotes:
      'Annabella Miles’ personal digital avatar concept — crafted to represent the intersection of anime character art, gaming aesthetics, and luxury studio design. Presented strictly as a personal character concept rather than a commercial model pack.',
    tools: ['Digital Illustration', 'Character Design', 'Adobe Photoshop'],
    image: '/src/assets/images/avatar_vtuber_concept_1796395373005.jpg',
  },
  {
    id: 'noir-atelier-web',
    title: 'Noir Atelier Interactive Showcase',
    category: 'Web Design',
    conceptLabel: 'Concept Study',
    description:
      'Editorial dark-mode portfolio interface concept uniting suspended glass panels, bold typography, and atmospheric rim light.',
    extendedNotes:
      'Responsive web experience concept crafted for creative directors and digital artists who want their artwork to anchor the viewport with effortless navigation.',
    tools: ['Website Design Tools', 'Interactive Layout', 'Typography'],
    image: '/src/assets/images/concept_web_experience_1796395374566.jpg',
  },
  {
    id: 'pulse-alert-system',
    title: 'Prism Pulse Alert Suite',
    category: 'Animated Alerts',
    conceptLabel: 'Interactive Concept',
    description:
      'Interactive stream notification preview demonstrating follow, subscriber, raid, and tip alert timing in pink-violet glass.',
    extendedNotes:
      'Click through the alert triggers inside the live preview to experience motion pacing, subtle particle trails, and legible broadcast typography.',
    tools: ['Motion Timing', 'UI Composition', 'Adobe Creative Cloud'],
    interactiveType: 'alert-simulator',
  },
  {
    id: 'chibi-studio-emotes',
    title: 'Starlight Expression Emote Set',
    category: 'Emotes',
    conceptLabel: 'Vector Concept',
    description:
      'Custom crisp-silhouette creator emote concepts tuned for 28px–112px chat legibility with expressive eyes and glowing accents.',
    extendedNotes:
      'Each emote concept is designed with exaggerated silhouettes and high-contrast blush/violet highlights so reactions read unmistakably at small chat sizes.',
    tools: ['Digital Illustration', 'Adobe Illustrator', 'Pixel Tuning'],
    interactiveType: 'emote-showcase',
  },
  {
    id: 'lumina-channel-system',
    title: 'Lumina Creator Channel Identity',
    category: 'Twitch Branding',
    conceptLabel: 'Concept Study',
    description:
      'Complete Twitch profile banner, offline slate, and panel grid concept designed for cohesive off-stream discovery.',
    extendedNotes:
      'Balances bold display lettering with clean schedule and social panels so first-time channel visitors immediately understand the creator’s tone and schedule.',
    tools: ['Adobe Photoshop', 'Brand Identity', 'Typography'],
    interactiveType: 'twitch-branding',
  },
];

export interface ProcessStage {
  step: string;
  title: string;
  summary: string;
  details: string[];
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: '01',
    title: 'The Concept',
    summary:
      "Every project begins with an idea. I explore the client's vision, theme, personality, favorite colors, and creative direction.",
    details: [
      'Creative discovery & mood direction',
      'Color atmosphere & personality mapping',
      'Original visual concept exploration',
    ],
  },
  {
    step: '02',
    title: 'The Creation',
    summary:
      'I build the artwork from scratch using professional creative software, including Adobe Photoshop and Illustrator. My process includes sketching, detailed digital illustration, layering, and refinement.',
    details: [
      'Custom sketching & silhouette studies',
      'Clean vector construction & digital painting',
      'Structured layering & detail refinement',
    ],
  },
  {
    step: '03',
    title: 'The Final Touch',
    summary:
      'I add visual effects, lighting, textures, backgrounds, and finishing details to bring the final design to life.',
    details: [
      'Volumetric lighting & atmospheric glow',
      'Custom textures & dimensional polish',
      'Export-ready formats for web, print, or stream',
    ],
  },
];

export const SOFTWARE_TOOLS: { name: string; focus: string }[] = [
  { name: 'Adobe Photoshop', focus: 'Digital painting, compositing, lighting & textures' },
  { name: 'Adobe Illustrator', focus: 'Custom logos, vector mascots & precision typography' },
  { name: 'Adobe Creative Cloud', focus: 'End-to-end visual asset & motion preparation' },
  { name: '3D & CG Workflows', focus: 'Dimensional forms, lighting studies & render passes' },
  { name: 'Digital Illustration Tools', focus: 'Character art, anime avatars & expressive linework' },
  { name: 'Website Design Tools', focus: 'Responsive layouts, visual systems & interaction design' },
];

export const CREATIVE_SKILLS: string[] = [
  'Graphic Design',
  'Digital Art',
  'Character Design',
  'Branding',
  'Typography',
  'Visual Storytelling',
  'Twitch Branding',
  'Web Design',
  'Creative Direction',
];

export interface SocialLinkItem {
  id: string;
  label: string;
  handlePlaceholder: string;
  href: string;
  isPlaceholder: boolean;
}

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'twitch',
    label: 'Twitch',
    handlePlaceholder: 'twitch.tv/your-handle',
    href: '#contact',
    isPlaceholder: true,
  },
  {
    id: 'discord',
    label: 'Discord',
    handlePlaceholder: 'discord.gg/your-server',
    href: '#contact',
    isPlaceholder: true,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handlePlaceholder: '@amstudio.creative',
    href: '#contact',
    isPlaceholder: true,
  },
  {
    id: 'behance',
    label: 'Behance',
    handlePlaceholder: 'behance.net/amstudio',
    href: '#contact',
    isPlaceholder: true,
  },
  {
    id: 'artstation',
    label: 'ArtStation',
    handlePlaceholder: 'artstation.com/amstudio',
    href: '#contact',
    isPlaceholder: true,
  },
  {
    id: 'email',
    label: 'Email',
    handlePlaceholder: 'annabellamiles05@gmail.com',
    href: 'mailto:annabellamiles05@gmail.com',
    isPlaceholder: false,
  },
];
