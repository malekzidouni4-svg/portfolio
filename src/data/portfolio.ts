export type ProjectCategory = 'All' | '3D & Creative' | 'SaaS' | 'Games' | 'Web';

export interface ProjectItem {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  category: Exclude<ProjectCategory, 'All'>;
  url: string;
  image: string;
  imageAlt: string;
  colSpan: 'sm:col-span-2' | 'sm:col-span-3';
  stack: string[];
  year: string;
  highlights: string[];
}

export interface LanguageRing {
  id: string;
  name: string;
  percent: number;
  colorClass: string;
  detail: string;
}

export interface StackBar {
  id: string;
  label: string;
  percent: number;
  textClass: string;
  barClass: string;
}

export interface TechTile {
  id: string;
  label: string;
  icon: 'deployed_code' | 'layers' | 'data_object' | 'javascript' | 'terminal' | 'palette' | 'animation' | 'view_in_ar' | 'dns' | 'database';
  colorClass: string;
  usage: string;
}

export interface FocusArea {
  id: string;
  label: string;
  percent: number;
  barClass: string;
  description: string;
}

export const PROFILE = {
  monogram: 'Z',
  name: 'Zine-eddine Zidouni',
  roleShort: 'Developer & Creator',
  roleFull: 'Full-Stack Developer & Creative Builder',
  availability: 'Available for freelance',
  location: 'Algeria',
  email: 'zineeddine.zidouni@example.com',
  githubUrl: 'https://github.com',
  linkedinUrl: 'https://linkedin.com',
  tagline: 'Turning ideas into real web applications with modern technologies, clean design, and fast performance.',
  aboutBio:
    "I'm Zine-eddine Zidouni, a passionate developer from Algeria building modern web applications, exploring AI, and turning complex ideas into clean, fast solutions.",
  aboutEarthImage: '/src/assets/images/about_earth_horizon_1797756753478.jpg',
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
] as const;

export const HERO_QUICK_FACTS = [
  { id: 'education', label: "Bachelor's Student", sublabel: 'First Year — Science', icon: 'school' as const },
  { id: 'projects', label: '5+ Projects', sublabel: 'Completed', icon: 'trophy' as const },
  { id: 'experience', label: '1+ Years', sublabel: 'Experience', icon: 'history' as const },
];

export const STATS = [
  { id: 'projects', value: '5+', label: 'Projects Completed', icon: 'code' as const },
  { id: 'experience', value: '1+ Year', label: 'Experience', icon: 'groups' as const },
  { id: 'education', value: 'B.Sc. (First Year)', label: 'Science Stream', icon: 'school' as const },
  { id: 'ideas', value: 'Unlimited', label: 'Ideas Ahead', icon: 'bolt' as const },
];

export const FOCUS_AREAS: FocusArea[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    percent: 55,
    barClass: 'bg-primary-container rounded-l-full',
    description: 'React, Next.js, TypeScript, Tailwind CSS, and smooth responsive interfaces.',
  },
  {
    id: 'backend',
    label: 'Backend',
    percent: 25,
    barClass: 'bg-tertiary',
    description: 'Node.js APIs, Supabase auth/storage, relational data modeling, and deployment.',
  },
  {
    id: 'creative',
    label: '3D & AI',
    percent: 20,
    barClass: 'bg-available rounded-r-full',
    description: 'Three.js spatial scenes, GSAP motion choreography, and AI-powered web workflows.',
  },
];

export const LANGUAGE_RINGS: LanguageRing[] = [
  {
    id: 'js',
    name: 'JS',
    percent: 95,
    colorClass: 'text-primary',
    detail: 'Modern ES2022+, async architecture, DOM optimization, and interactive UI logic.',
  },
  {
    id: 'ts',
    name: 'TS',
    percent: 92,
    colorClass: 'text-tertiary',
    detail: 'Strict type modeling, reusable component contracts, and safe API integrations.',
  },
  {
    id: 'react',
    name: 'React',
    percent: 90,
    colorClass: 'text-secondary',
    detail: 'Component architecture, custom hooks, state management, and Next.js App Router.',
  },
  {
    id: 'python',
    name: 'Python',
    percent: 78,
    colorClass: 'text-available',
    detail: 'Automation scripts, backend utilities, and AI/scientific computing foundations.',
  },
];

export const STACK_BARS: StackBar[] = [
  {
    id: 'tailwind',
    label: 'Tailwind CSS & UI',
    percent: 94,
    textClass: 'text-tertiary',
    barClass: 'bg-tertiary',
  },
  {
    id: 'node',
    label: 'Node.js & Supabase',
    percent: 84,
    textClass: 'text-available',
    barClass: 'bg-available',
  },
  {
    id: 'three',
    label: 'Three.js & GSAP',
    percent: 76,
    textClass: 'text-primary',
    barClass: 'bg-primary-container',
  },
];

export const TECH_TILES: TechTile[] = [
  { id: 'react', label: 'React', icon: 'deployed_code', colorClass: 'text-tertiary', usage: 'Primary UI framework for SPAs, modular dashboards, and interactive web apps.' },
  { id: 'nextjs', label: 'Next.js', icon: 'layers', colorClass: 'text-on-surface', usage: 'Full-stack React framework for fast routing, SSR, and Vercel deployments.' },
  { id: 'ts', label: 'TS', icon: 'data_object', colorClass: 'text-tertiary', usage: 'End-to-end type safety across components, data schemas, and API calls.' },
  { id: 'js', label: 'JS', icon: 'javascript', colorClass: 'text-primary', usage: 'Core language for web interactivity, animations, and browser APIs.' },
  { id: 'python', label: 'Python', icon: 'terminal', colorClass: 'text-secondary', usage: 'Scripting, problem solving, and exploring AI and data tooling.' },
  { id: 'tailwind', label: 'Tailwind', icon: 'palette', colorClass: 'text-tertiary', usage: 'Design-token styling for responsive layouts, dark/light themes, and clean UI.' },
  { id: 'gsap', label: 'GSAP', icon: 'animation', colorClass: 'text-available', usage: 'Choreographed scroll reveals, transitions, and smooth micro-interactions.' },
  { id: 'threejs', label: 'Three.js', icon: 'view_in_ar', colorClass: 'text-primary', usage: 'Interactive 3D environments and WebGL cosmic scenes like Space Explorer.' },
  { id: 'nodejs', label: 'Node.js', icon: 'dns', colorClass: 'text-available', usage: 'Backend runtime for REST APIs, automation workflows, and tooling.' },
  { id: 'supabase', label: 'Supabase', icon: 'database', colorClass: 'text-available', usage: 'PostgreSQL database, authentication, and real-time storage for full-stack apps.' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'space-explorer',
    title: 'Space Explorer',
    shortDescription: 'Interactive 3D space experience',
    description:
      'An immersive 3D cosmic exploration web application built with WebGL and interactive planetary scenes. Navigate solar systems smoothly with atmospheric visuals, crisp overlays, and responsive camera controls.',
    category: '3D & Creative',
    url: 'https://interactive-space-explorer.vercel.app',
    image: '/src/assets/images/real_space_explorer.png',
    imageAlt: 'Space Explorer live website screenshot',
    colSpan: 'sm:col-span-2',
    stack: ['Three.js', 'React', 'TypeScript', 'Tailwind CSS'],
    year: '2026',
    highlights: [
      'Real-time 3D orbital camera and smooth zoom transitions',
      'Interactive planetary facts and atmospheric lighting',
      'Optimized rendering performance for desktop and mobile',
    ],
  },
  {
    id: 'saas-automate',
    title: 'SaaSAutomate',
    shortDescription: 'Automate your SaaS workflow',
    description:
      'A sleek SaaS workflow automation platform interface designed to help teams connect triggers, monitor operational steps, and streamline repetitive product tasks with clarity and speed.',
    category: 'SaaS',
    url: 'https://saa-s-automate.vercel.app',
    image: '/src/assets/images/real_saas_automate.png',
    imageAlt: 'SaaSAutomate live website screenshot',
    colSpan: 'sm:col-span-2',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    year: '2026',
    highlights: [
      'Modular workflow landing experience and dashboard UI',
      'Clear conversion hierarchy with responsive sections',
      'Fast asset delivery and structured component architecture',
    ],
  },
  {
    id: 'games-hub',
    title: 'Games Hub',
    shortDescription: 'Interactive web games portal',
    description:
      'A playful browser games portal uniting multiple quick-play interactive titles in one clean hub. Built for instant launches, snappy controls, and smooth feedback across screen sizes.',
    category: 'Games',
    url: 'https://games-one-lac.vercel.app/',
    image: '/src/assets/images/real_games_hub.png',
    imageAlt: 'Games Hub live website screenshot',
    colSpan: 'sm:col-span-2',
    stack: ['React', 'JavaScript', 'Tailwind CSS', 'GSAP'],
    year: '2025',
    highlights: [
      'Instant-play browser games with zero downloads required',
      'Responsive arcade grid with tactile hover and active states',
      'Lightweight game loops running cleanly on mobile and desktop',
    ],
  },
  {
    id: 'apex-build',
    title: 'Apex Build',
    shortDescription: 'Construction & architecture site',
    description:
      'A corporate construction and architectural engineering showcase emphasizing structural precision, bold imagery, project portfolios, and clear client inquiry pathways.',
    category: 'Web',
    url: 'https://construction-company-alpha-seven.vercel.app/',
    image: '/src/assets/images/real_apex_build.png',
    imageAlt: 'Apex Build live website screenshot',
    colSpan: 'sm:col-span-3',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js'],
    year: '2025',
    highlights: [
      'Editorial architectural layout with strong visual hierarchy',
      'Showcase sections for commercial and residential builds',
      'Accessible quote request flow and mobile-friendly navigation',
    ],
  },
  {
    id: 'zineddine-dining',
    title: 'Zineddine',
    shortDescription: 'Fine fast-casual dining site',
    description:
      'An Arabic RTL upscale fast-casual restaurant experience showcasing signature Japanese Wagyu burgers, saffron crispy chicken, interactive menu exploration, and instant open-kitchen table reservations.',
    category: 'Web',
    url: 'https://my-project-eight-lilac-40.vercel.app/',
    image: '/src/assets/images/real_project_five.png',
    imageAlt: 'Zineddine fine fast-casual dining live website screenshot',
    colSpan: 'sm:col-span-3',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'RTL UI'],
    year: '2026',
    highlights: [
      'Full Arabic RTL editorial dark-mode dining experience',
      'Interactive menu showcase with featured Wagyu burger card',
      'Instant open-kitchen table reservation flow',
    ],
  },
];

export const EXPERIENCE_ITEMS = [
  {
    id: 'education',
    title: 'Education',
    summary: "Bachelor's Student — Science Stream (First Year)",
    detail: 'Focused on analytical thinking, mathematics, computer science fundamentals, and self-directed software engineering.',
    icon: 'school' as const,
  },
  {
    id: 'experience',
    title: 'Experience',
    summary: '1+ Year Full-Stack Development & Freelance Delivery',
    detail: 'Designed, engineered, and deployed 5+ responsive web applications, interactive 3D experiences, and SaaS interfaces for real users.',
    icon: 'star' as const,
  },
  {
    id: 'services',
    title: 'What I Do',
    summary: 'Web Development, UI/UX Design & 3D Web Experiences',
    detail: 'From initial concept and interface architecture to high-performance production code, motion polish, and live deployment.',
    icon: 'bolt' as const,
  },
];

export function generateResumeText(): string {
  const projectLines = PROJECTS.map(
    (p) => `- ${p.title} (${p.year}) — ${p.shortDescription}\n  Stack: ${p.stack.join(', ')}\n  Live: ${p.url}`
  ).join('\n');

  return `${PROFILE.name.toUpperCase()}
${PROFILE.roleFull}
Location: ${PROFILE.location} | Availability: ${PROFILE.availability}

SUMMARY
${PROFILE.aboutBio}

EDUCATION
- Bachelor's Student — Science Stream (First Year)

EXPERIENCE
- Freelance & Independent Full-Stack Developer (1+ Year)
  Delivering modern web applications, UI/UX design, SaaS landing products, browser games, and interactive 3D web experiences.

TECHNICAL SKILLS
- Languages: JavaScript (95%), TypeScript (92%), Python (78%)
- Frontend & Motion: React (90%), Next.js, Tailwind CSS (94%), GSAP, Three.js (76%)
- Backend & Data: Node.js, Supabase (84%)

SELECTED PROJECTS
${projectLines}

---
Dream • Code • Create
`;
}
