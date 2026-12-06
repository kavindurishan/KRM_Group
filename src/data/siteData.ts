// ============================================================================
// KRM GROUP & KRM TECHNOLOGIES — CENTRALIZED SITE DATA
// ============================================================================
// Edit this single file to update your real project names, live URLs,
// screenshots, contact info, social links, and future KRM Group ventures!
// ============================================================================

export type ProjectCategory = 'Client Project' | 'In-House Product' | 'Web App' | 'Mobile App';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'Client' | 'Personal';
  platform: 'Web App' | 'Mobile & Web' | 'Corporate Web';
  attribution: 'Developed by KRM Technologies' | 'Developed by KRM Group';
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
    mockType: 'dashboard' | 'commerce' | 'saas' | 'mobile' | 'portal' | 'automation';
  };
}

export interface VentureItem {
  id: string;
  name: string;
  badge: string;
  status: 'Active Flagship' | 'Expanding' | 'Future Roadmap';
  tagline: string;
  description: string;
  focusAreas: string[];
  isFlagship?: boolean;
}

export interface ServiceItem {
  id: string;
  iconName: 'Globe' | 'Smartphone' | 'Layers' | 'Cpu' | 'Palette' | 'ShieldCheck';
  title: string;
  description: string;
  deliverables: string[];
}

export const SITE_CONFIG = {
  parentBrand: 'KRM Group',
  techDivision: 'KRM Technologies',
  tagline: 'Engineering Digital Products & Ventures Built to Scale.',
  heroBadge: 'KRM GROUP • PARENT HOLDING & TECHNOLOGY ECOSYSTEM',
  heroHeadline: {
    prefix: 'Building High-Impact',
    highlight: 'Web & Mobile Platforms',
    suffix: 'Under One Vision.',
  },
  heroDescription:
    'KRM Group is a forward-looking digital parent group led by our flagship engineering arm, KRM Technologies. From bespoke client platforms to proprietary software products, every solution carries the KRM standard of precision, speed, and reliability.',
  contact: {
    email: 'hello@krmgroup.lk', // <-- Replace with your real email
    phone: '+94 77 000 0000',   // <-- Replace with your real phone number
    whatsapp: '94770000000',    // <-- Replace with WhatsApp number (digits only, with country code)
    location: 'Colombo, Sri Lanka • Serving Clients Globally',
    availability: 'Available for Select Client Projects & Partnerships',
  },
  socials: {
    github: 'https://github.com/',
    linkedin: 'https://linkedin.com/',
    facebook: 'https://facebook.com/',
    instagram: 'https://instagram.com/',
  },
  stats: [
    { value: '6+', label: 'Live Platforms Shipped', detail: 'Client & Proprietary Sites' },
    { value: '100%', label: 'Custom Engineered', detail: 'Zero Bloated Templates' },
    { value: 'Web & Mobile', label: 'Full-Stack Capability', detail: 'End-to-End Architecture' },
    { value: '99.9%', label: 'Performance & Uptime', detail: 'Modern Cloud Deployment' },
  ],
};

export const KRM_VENTURES: VentureItem[] = [
  {
    id: 'krm-technologies',
    name: 'KRM Technologies',
    badge: 'Flagship Division',
    status: 'Active Flagship',
    tagline: 'Custom Software, Web Applications & Mobile Engineering',
    description:
      'The core software engineering powerhouse under KRM Group. We partner with businesses and founders to architect, design, and ship production-grade web applications, corporate sites, and cross-platform mobile apps.',
    focusAreas: [
      'Client Web Applications & Portals',
      'iOS & Android Mobile Apps',
      'Enterprise Websites & E-Commerce',
      'API & Cloud Infrastructure',
    ],
    isFlagship: true,
  },
  {
    id: 'krm-labs',
    name: 'KRM Labs',
    badge: 'Product Studio',
    status: 'Expanding',
    tagline: 'In-House SaaS Products, Micro-Tools & Digital Platforms',
    description:
      'Our internal innovation incubator dedicated to conceiving, building, and launching proprietary web apps, developer tools, and consumer digital utilities owned and operated by KRM Group.',
    focusAreas: [
      'Proprietary SaaS Platforms',
      'Productivity & FinTech Web Apps',
      'AI-Assisted Workflow Utilities',
    ],
  },
  {
    id: 'krm-digital',
    name: 'KRM Digital & Brand Studio',
    badge: 'Upcoming Division',
    status: 'Future Roadmap',
    tagline: 'UI/UX Systems, Digital Identity & Growth Engineering',
    description:
      'Bridging world-class visual design with conversion science—helping brands establish commanding digital identities, design systems, and high-converting product experiences.',
    focusAreas: [
      'Interactive Design Systems',
      'Brand & Product Strategy',
      'SEO & Performance Optimization',
    ],
  },
  {
    id: 'krm-future-ventures',
    name: 'KRM Next Ventures',
    badge: 'Strategic Vision',
    status: 'Future Roadmap',
    tagline: 'Expanding Into New Commercial & Tech Horizons',
    description:
      'Built as a scalable holding umbrella, KRM Group is structured to launch and manage new technology-enabled businesses, digital commerce brands, and strategic partnerships in the years ahead.',
    focusAreas: [
      'Digital Commerce Ecosystems',
      'Automation & Smart Solutions',
      'Long-Term Venture Partnerships',
    ],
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
      'Sleek, native-feel Android and iOS mobile applications built for smooth performance, offline resilience, and intuitive user engagement.',
    deliverables: ['React Native / Flutter Apps', 'Push Notifications & Live Sync', 'Play Store & App Store Ready'],
  },
  {
    id: 'client-websites',
    iconName: 'Layers',
    title: 'Premium Business & E-Commerce Sites',
    description:
      'High-converting corporate websites and online stores engineered for speed, SEO dominance, and unmistakable brand authority.',
    deliverables: ['Bespoke Responsive UI', 'Payment & Order Integrations', 'Technical SEO & Core Web Vitals'],
  },
  {
    id: 'saas-products',
    iconName: 'Cpu',
    title: 'MVP & SaaS Product Engineering',
    description:
      'From initial concept to production launch—helping founders and internal teams turn ambitious ideas into revenue-ready software products.',
    deliverables: ['Scalable Multi-Tenant Architecture', 'REST / GraphQL API Design', 'Subscription & Analytics Setup'],
  },
  {
    id: 'ui-ux',
    iconName: 'Palette',
    title: 'UI/UX Architecture & Prototyping',
    description:
      'Modern interfaces crafted with clarity, micro-interactions, dark/light adaptability, and accessibility across every screen size.',
    deliverables: ['Design Systems & Component Kits', 'Interactive User Flows', 'Conversion-Focused Layouts'],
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
    attribution: 'Developed by KRM Technologies',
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
    attribution: 'Developed by KRM Group',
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
    subtitle: 'Personal SaaS Expense, Cashflow & Analytics Web App',
    category: 'Personal',
    platform: 'Web App',
    attribution: 'Developed by KRM Technologies',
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
      mockType: 'saas',
    },
  },
  {
    id: 'personal-project-02',
    title: 'SwiftRoute Mobile Companion',
    subtitle: 'Cross-Platform Field Task & Live Tracking App',
    category: 'Personal',
    platform: 'Mobile & Web',
    attribution: 'Developed by KRM Technologies',
    year: '2025',
    description:
      'A mobile-first application and synced web dispatcher designed for real-time task updates, status check-ins, and seamless mobile workflows on the go.',
    highlights: [
      'Cross-platform mobile UI with smooth gesture navigation',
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
    attribution: 'Developed by KRM Group',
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
    attribution: 'Developed by KRM Technologies',
    year: '2026',
    description:
      'A fast browser-based utility suite built under KRM Labs to streamline payload inspection, webhook testing, UI token generation, and deployment checklists.',
    highlights: [
      'Zero-latency local-first tools built for daily software engineering',
      'Modular plugin architecture ready for public SaaS expansion',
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
    title: 'Discovery & Architecture',
    description:
      'We break down your business goals, user journeys, and future scalability requirements into a crystal-clear technical blueprint.',
  },
  {
    step: '02',
    title: 'UI/UX & Interactive Prototype',
    description:
      'Before heavy coding, we craft sleek, modern interfaces aligned with your brand—ensuring intuitive flows on desktop and mobile.',
  },
  {
    step: '03',
    title: 'Full-Stack Agile Engineering',
    description:
      'Clean, modular, type-safe code built with modern frameworks, rigorous performance testing, and secure API architecture.',
  },
  {
    step: '04',
    title: 'Launch, Scale & Evolve',
    description:
      'Seamless cloud deployment, SEO & speed optimization, and long-term partnership backed by KRM Technologies.',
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
