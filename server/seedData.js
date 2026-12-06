export const SEED_VENTURES = [
  {
    id: 'krm-technologies',
    order: 1,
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
    order: 2,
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
    isFlagship: false,
  },
  {
    id: 'krm-digital',
    order: 3,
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
    isFlagship: false,
  },
  {
    id: 'krm-future-ventures',
    order: 4,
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
    isFlagship: false,
  },
];

export const SEED_PROJECTS = [
  {
    id: 'client-project-01',
    order: 1,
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
    liveUrl: '#',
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
    order: 2,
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
    liveUrl: '#',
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
    order: 3,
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
    order: 4,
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
    order: 5,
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
    order: 6,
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

let seedPromise = null;

/**
 * Automatically populates initial projects and ventures if the database is empty.
 */
export async function ensureInitialSeed({ projects, ventures, inquiries }) {
  if (seedPromise) return seedPromise;

  seedPromise = (async () => {
    await Promise.all([
      projects.createIndex({ id: 1 }, { unique: true }),
      projects.createIndex({ order: 1 }),
      ventures.createIndex({ id: 1 }, { unique: true }),
      ventures.createIndex({ order: 1 }),
      inquiries.createIndex({ createdAt: -1 }),
    ]);

    const [projectCount, ventureCount] = await Promise.all([
      projects.countDocuments(),
      ventures.countDocuments(),
    ]);

    const now = new Date().toISOString();

    if (projectCount === 0) {
      await projects.insertMany(
        SEED_PROJECTS.map((item) => ({
          ...item,
          createdAt: now,
          updatedAt: now,
        }))
      );
    }

    if (ventureCount === 0) {
      await ventures.insertMany(
        SEED_VENTURES.map((item) => ({
          ...item,
          createdAt: now,
          updatedAt: now,
        }))
      );
    }
  })().catch((err) => {
    seedPromise = null;
    throw err;
  });

  return seedPromise;
}
