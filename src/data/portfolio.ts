export type ProjectId = 'achieve-academy' | 'aura-luxe-salon';

export interface ProjectItem {
  id: ProjectId;
  index: string;
  title: string;
  category: string;
  audience: string;
  year: string;
  liveUrl: string;
  displayUrl: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  stack: string;
}

export interface ServiceItem {
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
  bestFor: string;
}

export interface ProcessStep {
  index: string;
  title: string;
  description: string;
  timeframe: string;
}

export const DEVELOPER = {
  name: 'Srishti Builds',
  role: 'Freelance Web Developer',
  email: 'mauryasrishti504@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/',
  githubUrl: 'https://github.com/',
  profileImage: '/assets/aistudio/image_3991d824.png',
  heroImage: '/src/assets/images/hero_workspace_editorial_1798273128313.jpg',
  salonImage: '/src/assets/images/project_aura_luxe_salon_1798273128826.jpg',
} as const;

export const TECH_STACK = [
  'React',
  'TypeScript',
  'Tailwind CSS',
  'Responsive UI',
  'Vite',
  'Vercel',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'achieve-academy',
    index: '01',
    title: 'Achieve Academy',
    category: 'EdTech & Coaching Portal',
    audience: 'Coaching Institute',
    year: '2026',
    liveUrl: 'https://achieve-academy-lucknow.vercel.app/',
    displayUrl: 'achieve-academy-lucknow.vercel.app',
    summary:
      'A conversion-focused coaching portal built to showcase batches, highlight student outcomes, and turn parent and student visits into direct demo-class inquiries.',
    challenge:
      'Prospective students and parents frequently drop off when course details, schedules, and admission steps are buried across social media posts and PDFs.',
    solution:
      'Designed a structured academic showcase with clear program cards, faculty credibility sections, mobile-friendly batch schedules, and friction-free inquiry calls to action.',
    deliverables: [
      'Course & batch directory layout',
      'Mobile-first admission inquiry flow',
      'Fast static deployment on Vercel',
    ],
    stack: 'React · Tailwind CSS · Vercel',
  },
  {
    id: 'aura-luxe-salon',
    index: '02',
    title: 'Aura Luxe Salon',
    category: 'Beauty & Studio Landing Page',
    audience: 'Salon & Studio',
    year: '2026',
    liveUrl: 'https://aura-luxe-salon-live.vercel.app/',
    displayUrl: 'aura-luxe-salon-live.vercel.app',
    summary:
      'An editorial salon landing page pairing calm luxury aesthetics with a scannable service menu and quick mobile appointment requests tailored for local clients.',
    challenge:
      'Independent beauty studios need to justify premium pricing online while making it effortless for mobile visitors to browse treatments and book a slot.',
    solution:
      'Crafted an uncluttered visual showcase with generous whitespace, clear service pricing tiers, gallery storytelling, and direct booking entry points.',
    deliverables: [
      'Editorial service menu & showcase',
      'Touch-friendly mobile booking CTAs',
      'Performance-tuned responsive build',
    ],
    stack: 'React · Tailwind CSS · Vercel',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    title: 'Custom Landing Pages',
    summary:
      'Focused single-page and multi-section websites tailored around one clear business goal — turning first-time visitors into admissions, appointments, or walk-ins.',
    deliverables: [
      'Clear messaging hierarchy & section flow',
      'Tailored layouts for courses, menus, or services',
      'On-page SEO essentials & clean metadata',
    ],
    bestFor: 'Coaching institutes, salons, clinics, and local studios',
  },
  {
    index: '02',
    title: 'Mobile-First Design',
    summary:
      'Most local business traffic arrives on a phone. Every screen is engineered from mobile upward so buttons stay easy to tap, images load fast, and pages stay crisp.',
    deliverables: [
      'Fluid layouts from 360px phones to wide desktops',
      'Accessible contrast & thumb-friendly navigation',
      'Optimized assets for quick 4G loading',
    ],
    bestFor: 'Instagram, Google Maps, and ad-driven mobile visitors',
  },
  {
    index: '03',
    title: 'WhatsApp Lead Integration',
    summary:
      'Skip lengthy contact forms that get ignored. Connect service buttons and inquiry links directly to pre-filled client chat workflows so leads reach businesses instantly.',
    deliverables: [
      'Pre-filled inquiry flows per course or service',
      'Strategic CTA placement across key sections',
      'Clean mobile handoff with zero extra steps',
    ],
    bestFor: 'Businesses closing inquiries directly over chat',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: '01',
    title: 'Structure & Goals',
    description:
      'We outline your services, target audience, and the exact action visitors should take — booking a trial, checking a menu, or sending an inquiry.',
    timeframe: 'Day 1–2',
  },
  {
    index: '02',
    title: 'Design & Build',
    description:
      'I build the responsive site with clean React & TypeScript code, crisp visual hierarchy, and smooth mobile interactions you can preview live.',
    timeframe: 'Day 3–7',
  },
  {
    index: '03',
    title: 'Launch & Handoff',
    description:
      'After mobile testing and final copy polish, your site goes live on fast Vercel hosting with clean metadata ready to share on Google and social bios.',
    timeframe: 'Day 8–10',
  },
];

export const HERO_SPECIALTIES = [
  { label: 'Focus', value: 'Coaching Institutes & Salons' },
  { label: 'Engineering', value: 'React · TypeScript · Tailwind' },
  { label: 'Design', value: 'Mobile-First Conversion UI' },
  { label: 'Deployment', value: 'Fast Vercel Hosting' },
];
