// ============================================================================
// KRM GROUP & KRM TECHNOLOGIES — CENTRALIZED SITE DATA
// ============================================================================
// Edit this single file to update your real project names, live URLs,
// screenshots, contact info, social links, and future KRM Group ventures!
// ============================================================================

export type ProjectCategory = 'Client Project' | 'In-House Product' | 'Web App' | 'Mobile App';

export type ClientBadgePosition = 'top-right' | 'top-left';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'Client' | 'Personal';
  /** Whether to show the "Client Platform" badge on the card (defaults to true when category === 'Client') */
  showClientBadge?: boolean;
  /** Where to place the "Client Platform" badge when enabled */
  clientBadgePosition?: ClientBadgePosition;
  platform: 'Web App' | 'Mobile & Web' | 'Corporate Web';
  attribution: 'Engineered by KRM Technologies' | 'Engineered by KRM Group';
  year: string;
  description: string;
  highlights: string[];
  techStack: string[];
  liveUrl?: string;
  repoUrl?: string;
  /** Optional: Place screenshot in public/projects/your-image.png and set "/projects/your-image.png" */
  image?: string;
  /** Visual accent theme for interactive preview card when no screenshot is set */
  previewTheme: {
    from: string;
    via: string;
    to: string;
    accent: string;
    mockType: 'dashboard' | 'commerce' | 'analytics' | 'saas' | 'mobile' | 'portal' | 'automation';
  };
}

export function isClientBadgeEnabled(project: ProjectItem): boolean {
  if (typeof project.showClientBadge === 'boolean') {
    return project.showClientBadge;
  }
  return project.category === 'Client';
}

export interface VentureItem {
  id: string;
  name: string;
  badge: string;
  status: 'Active Flagship' | 'Coming Soon' | 'Expanding' | 'Future Roadmap';
  tagline: string;
  description: string;
  focusAreas: string[];
  logoVariant?: 'technologies' | 'express';
  isFlagship?: boolean;
}

export interface ServiceItem {
  id: string;
  order?: number;
  iconName: 'Globe' | 'Smartphone' | 'Layers' | 'ShieldCheck';
  title: string;
  description: string;
  deliverables: string[];
}

export interface SiteStatItem {
  value: string;
  label: string;
  detail: string;
}

export interface SiteSettings {
  id?: string;
  parentBrand: string;
  techDivision: string;
  tagline: string;
  heroBadge: string;
  heroHeadline: {
    prefix: string;
    highlight: string;
    suffix: string;
  };
  heroDescription: string;
  contact: {
    email: string;
    phone: string;
    whatsapp: string;
    location: string;
    availability: string;
  };
  socials: {
    github: string;
    linkedin: string;
    facebook: string;
    instagram: string;
  };
  stats: SiteStatItem[];
}

export type InquiryStatus = 'new' | 'in-progress' | 'replied' | 'archived';

export interface InquiryItem {
  id: string;
  name: string;
  email: string;
  phone?: string;
  projectType: string;
  message: string;
  status: InquiryStatus;
  adminNote?: string;
  source?: string;
  createdAt: string;
  updatedAt?: string;
}

export const SITE_CONFIG: SiteSettings = {
  parentBrand: 'KRM Group',
  techDivision: 'KRM Technologies',
  tagline: 'A Privately Owned Group of Companies Built on Vision, Trust & Excellence.',
  heroBadge: 'KRM GROUP OF COMPANIES • PRIVATE PARENT HOLDING',
  heroHeadline: {
    prefix: 'Uniting Visionary',
    highlight: 'Companies & Ventures',
    suffix: 'Under One Group.',
  },
  heroDescription:
    'KRM Group of Companies is a privately owned parent organization dedicated to building, leading, and scaling impactful businesses across strategic industries. Guided by unified private leadership, operational discipline, and long-term vision, every KRM venture is built for lasting trust and excellence.',
  contact: {
    email: 'krmgroup.sl@gmail.com',
    phone: '077 827 7802',
    whatsapp: '94778277802',
    location: '166/5, Stanley Thilakaratna Mawatha, Nugegoda',
    availability: 'Open for Business Partnerships & Client Inquiries',
  },
  socials: {
    github: 'https://github.com/',
    linkedin: 'https://linkedin.com/',
    facebook: 'https://facebook.com/',
    instagram: 'https://instagram.com/',
  },
  stats: [
    { value: 'Multi-Sector', label: 'Enterprise Vision', detail: 'Diversified Business Presence' },
    { value: '100%', label: 'Privately Owned', detail: 'Independent Vision & Leadership' },
    { value: 'Sri Lanka', label: 'Corporate Headquarters', detail: 'Nugegoda, Colombo' },
    { value: 'Long-Term', label: 'Sustainable Growth', detail: 'Active & Upcoming Ventures' },
  ],
};

export const KRM_VENTURES: VentureItem[] = [
  {
    id: 'krm-technologies',
    name: 'KRM Technologies',
    badge: 'Technology & Software Division',
    status: 'Active Flagship',
    tagline: 'Custom Software, Web Applications & Mobile Engineering',
    description:
      'The active software engineering division under KRM Group. We partner with businesses and organizations to architect, build, and ship production-grade web applications, corporate websites, and mobile applications.',
    focusAreas: [
      'Client Web Applications & Portals',
      'Mobile Application Development',
      'Enterprise Websites & E-Commerce',
      'API & Cloud Infrastructure',
    ],
    logoVariant: 'technologies',
    isFlagship: true,
  },
  {
    id: 'krm-express',
    name: 'KRM Express',
    badge: 'Passenger & Bus Transport Division',
    status: 'Coming Soon',
    tagline: 'Modern Passenger & Intercity Bus Transport System',
    description:
      'An upcoming bus and passenger transport venture under KRM Group. Currently in pre-launch preparation—not yet started in operation—KRM Express is being developed to deliver safe, punctual, and comfortable road travel experiences.',
    focusAreas: [
      'Safe & Comfortable Passenger Bus Fleet',
      'Punctual Intercity & Route Scheduling',
      'Modern Passenger Convenience & Ticketing',
      'Backed by KRM Group Service Standards',
    ],
    logoVariant: 'express',
    isFlagship: false,
  },
];

export const KRM_SERVICES: ServiceItem[] = [
  {
    id: 'web-apps',
    iconName: 'Globe',
    title: 'Custom Web Applications',
    description:
      'Fast, secure, and scalable full-stack web apps tailored to complex business workflows, dashboards, booking engines, and customer portals.',
    deliverables: ['React / Next.js / TypeScript', 'Real-time Dashboards & Portals', 'Role-Based Auth & Admin Panels'],
  },
  {
    id: 'mobile-apps',
    iconName: 'Smartphone',
    title: 'Mobile App Development',
    description:
      'High-performance mobile applications built for smooth responsiveness, offline resilience, and seamless user engagement.',
    deliverables: ['Cross-Platform Mobile Apps', 'Push Notifications & Live Sync', 'Offline-Ready & Cloud Connected'],
  },
  {
    id: 'client-websites',
    iconName: 'Layers',
    title: 'Premium Business & E-Commerce Sites',
    description:
      'High-converting corporate websites and online stores engineered for speed, SEO dominance, and unmistakable brand authority.',
    deliverables: ['Responsive Multi-Device Layouts', 'Payment & Order Integrations', 'Technical SEO & Core Web Vitals'],
  },
  {
    id: 'cloud-devops',
    iconName: 'ShieldCheck',
    title: 'Cloud Hosting, Security & Care',
    description:
      'Worry-free deployment, automated CI/CD pipelines, SSL security, database backups, and ongoing technical enhancements.',
    deliverables: ['Vercel / AWS / Cloud Deployment', 'Performance Audits & Security', 'Dedicated Ongoing Support'],
  },
];

// ============================================================================
// PORTFOLIO PROJECTS (Edit titles, descriptions, links & screenshots anytime!)
// ============================================================================
export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    id: 'client-project-01',
    title: 'ApexFlow Enterprise Portal',
    subtitle: 'Client Business Operations & Booking Web Platform',
    category: 'Client',
    platform: 'Web App',
    attribution: 'Engineered by KRM Technologies',
    year: '2026',
    description:
      'A complete client-commissioned web platform featuring real-time appointment & service management, automated customer notifications, and an executive analytics dashboard.',
    highlights: [
      'Reduced manual booking coordination by 70% with live slot management',
      'Custom admin control center with role-based staff permissions',
      'Mobile-first customer portal with instant status tracking',
    ],
    techStack: ['React', 'TypeScript', 'Node.js', 'Tailwind CSS', 'PostgreSQL'],
    liveUrl: '#', // <-- Replace with your live client site URL
    previewTheme: {
      from: '#06214F',
      via: '#0A47A8',
      to: '#0070FF',
      accent: '#38BDF8',
      mockType: 'dashboard',
    },
  },
  {
    id: 'client-project-02',
    title: 'Vanguard Brand & Commerce Hub',
    subtitle: 'Client Corporate Showcase & Digital Catalog',
    category: 'Client',
    platform: 'Corporate Web',
    attribution: 'Engineered by KRM Group',
    year: '2026',
    description:
      'A high-impact commercial website and interactive product catalog built for a growing business client, focused on lightning-fast load times, SEO visibility, and lead generation.',
    highlights: [
      '98+ Lighthouse performance score with instant page transitions',
      'Dynamic product & service showcase with inquiry pipeline integration',
      'Custom CMS workflow allowing effortless content updates',
    ],
    techStack: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'Cloudflare'],
    liveUrl: '#', // <-- Replace with your second client site URL
    previewTheme: {
      from: '#071938',
      via: '#0F3460',
      to: '#2563EB',
      accent: '#60A5FA',
      mockType: 'commerce',
    },
  },
  {
    id: 'personal-project-01',
    title: 'PulseLedger Smart Finance',
    subtitle: 'Personal Expense, Cashflow & Analytics Web App',
    category: 'Personal',
    platform: 'Web App',
    attribution: 'Engineered by KRM Technologies',
    year: '2025',
    description:
      'An in-house web application engineered to track multi-account cashflows, recurring subscriptions, and visual budget insights with clean interactive charts.',
    highlights: [
      'Interactive real-time breakdown charts and monthly burn-rate forecasting',
      'Instant search, smart category tagging, and CSV/PDF export',
      'Dark & light responsive workspace engineered for daily speed',
    ],
    techStack: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'Firebase'],
    liveUrl: '#',
    repoUrl: '#',
    previewTheme: {
      from: '#051B3B',
      via: '#0C3B75',
      to: '#0284C7',
      accent: '#2DD4BF',
      mockType: 'analytics',
    },
  },
  {
    id: 'personal-project-02',
    title: 'SwiftRoute Mobile Companion',
    subtitle: 'Cross-Platform Field Task & Live Tracking App',
    category: 'Personal',
    platform: 'Mobile & Web',
    attribution: 'Engineered by KRM Technologies',
    year: '2025',
    description:
      'A mobile-first application and synced web dispatcher designed for real-time task updates, status check-ins, and seamless mobile workflows on the go.',
    highlights: [
      'Cross-platform mobile application with smooth gesture navigation',
      'Offline-resilient state syncing with cloud backend',
      'Unified web admin view + companion mobile interface',
    ],
    techStack: ['React Native', 'TypeScript', 'REST API', 'Node.js'],
    liveUrl: '#',
    previewTheme: {
      from: '#091533',
      via: '#162F6E',
      to: '#3B82F6',
      accent: '#818CF8',
      mockType: 'mobile',
    },
  },
  {
    id: 'personal-project-03',
    title: 'NexaSphere Community & Event Hub',
    subtitle: 'Interactive Event Registration & Member Portal',
    category: 'Personal',
    platform: 'Web App',
    attribution: 'Engineered by KRM Group',
    year: '2025',
    description:
      'A modern web portal for hosting digital & physical events, generating QR passes, managing attendee registrations, and publishing live announcements.',
    highlights: [
      'One-click registration flows with instant digital ticket pass generation',
      'Organizer dashboard with live check-in metrics',
      'Crafted with KRM Group signature performance & responsive polish',
    ],
    techStack: ['React', 'Tailwind CSS', 'Supabase', 'TypeScript'],
    liveUrl: '#',
    previewTheme: {
      from: '#04142E',
      via: '#0B3168',
      to: '#1D4ED8',
      accent: '#38BDF8',
      mockType: 'portal',
    },
  },
  {
    id: 'personal-project-04',
    title: 'KRM DevKit & Automation Studio',
    subtitle: 'Internal Developer Productivity & API Testing Suite',
    category: 'Personal',
    platform: 'Web App',
    attribution: 'Engineered by KRM Technologies',
    year: '2026',
    description:
      'A fast browser-based utility suite built under KRM Labs to streamline payload inspection, webhook testing, schema validation, and deployment checklists.',
    highlights: [
      'Zero-latency local-first tools built for daily software engineering',
      'Modular plugin architecture built for team-wide scalability',
      'Clean keyboard-driven command interface',
    ],
    techStack: ['TypeScript', 'React', 'Tailwind CSS', 'Web Workers'],
    liveUrl: '#',
    repoUrl: '#',
    previewTheme: {
      from: '#031026',
      via: '#082B5E',
      to: '#0EA5E9',
      accent: '#22D3EE',
      mockType: 'automation',
    },
  },
];

export const ENGINEERING_PROCESS = [
  {
    step: '01',
    title: 'Discovery & Requirements',
    description:
      'We break down your business goals, operational workflows, and future scalability requirements into a crystal-clear technical blueprint.',
  },
  {
    step: '02',
    title: 'System & API Architecture',
    description:
      'Before heavy coding, we structure clean data models, secure API contracts, and modular system architecture across web and mobile.',
  },
  {
    step: '03',
    title: 'Full-Stack Agile Engineering',
    description:
      'Clean, modular, type-safe code built with modern frameworks, rigorous performance testing, and reliable backend integration.',
  },
  {
    step: '04',
    title: 'Launch, Scale & Support',
    description:
      'Seamless cloud deployment, SEO & speed optimization, and long-term technical partnership backed by KRM Technologies.',
  },
];

export const TECH_STACK_CATEGORIES = [
  {
    category: 'Frontend & Web',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vite', 'HTML5 / CSS3'],
  },
  {
    category: 'Mobile Engineering',
    items: ['React Native', 'Flutter', 'Expo', 'Progressive Web Apps (PWA)'],
  },
  {
    category: 'Backend & Data',
    items: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Firebase', 'Supabase'],
  },
  {
    category: 'Cloud & DevOps',
    items: ['Vercel', 'Docker', 'Git / GitHub Actions', 'Cloudflare', 'REST & GraphQL'],
  },
];
