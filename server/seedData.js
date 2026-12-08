export const SEED_VENTURES = [
  {
    id: 'krm-technologies',
    order: 1,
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
    order: 2,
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

export const SEED_PROJECTS = [
  {
    id: 'client-project-01',
    order: 1,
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
    order: 4,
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
    order: 5,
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
    order: 6,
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

export const SEED_SERVICES = [
  {
    id: 'web-apps',
    order: 1,
    iconName: 'Globe',
    title: 'Custom Web Applications',
    description:
      'Fast, secure, and scalable full-stack web apps tailored to complex business workflows, dashboards, booking engines, and customer portals.',
    deliverables: [
      'React / Next.js / TypeScript',
      'Real-time Dashboards & Portals',
      'Role-Based Auth & Admin Panels',
    ],
  },
  {
    id: 'mobile-apps',
    order: 2,
    iconName: 'Smartphone',
    title: 'Mobile App Development',
    description:
      'High-performance mobile applications built for smooth responsiveness, offline resilience, and seamless user engagement.',
    deliverables: [
      'Cross-Platform Mobile Apps',
      'Push Notifications & Live Sync',
      'Offline-Ready & Cloud Connected',
    ],
  },
  {
    id: 'client-websites',
    order: 3,
    iconName: 'Layers',
    title: 'Premium Business & E-Commerce Sites',
    description:
      'High-converting corporate websites and online stores engineered for speed, SEO dominance, and unmistakable brand authority.',
    deliverables: [
      'Responsive Multi-Device Layouts',
      'Payment & Order Integrations',
      'Technical SEO & Core Web Vitals',
    ],
  },
  {
    id: 'cloud-devops',
    order: 4,
    iconName: 'ShieldCheck',
    title: 'Cloud Hosting, Security & Care',
    description:
      'Worry-free deployment, automated CI/CD pipelines, SSL security, database backups, and ongoing technical enhancements.',
    deliverables: [
      'Vercel / AWS / Cloud Deployment',
      'Performance Audits & Security',
      'Dedicated Ongoing Support',
    ],
  },
];

export const SEED_SITE_SETTINGS = {
  id: 'site-config',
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

let seedPromise = null;

/**
 * Automatically populates initial projects, ventures, services, and settings if empty,
 * and cleans up deprecated seed labels on existing default documents.
 */
export async function ensureInitialSeed({ projects, ventures, services, settings, inquiries }) {
  if (seedPromise) return seedPromise;

  seedPromise = (async () => {
    const indexTasks = [
      projects.createIndex({ id: 1 }, { unique: true }),
      projects.createIndex({ order: 1 }),
      ventures.createIndex({ id: 1 }, { unique: true }),
      ventures.createIndex({ order: 1 }),
      inquiries.createIndex({ createdAt: -1 }),
    ];

    if (services) {
      indexTasks.push(
        services.createIndex({ id: 1 }, { unique: true }),
        services.createIndex({ order: 1 })
      );
    }
    if (settings) {
      indexTasks.push(settings.createIndex({ id: 1 }, { unique: true }));
    }

    await Promise.all(indexTasks);

    const [projectCount, ventureCount, serviceCount] = await Promise.all([
      projects.countDocuments(),
      ventures.countDocuments(),
      services ? services.countDocuments() : Promise.resolve(1),
    ]);

    const now = new Date().toISOString();

    if (services && serviceCount === 0) {
      await services.insertMany(
        SEED_SERVICES.map((item) => ({
          ...item,
          createdAt: now,
          updatedAt: now,
        }))
      );
    }

    if (settings) {
      await settings.updateOne(
        { id: 'site-config' },
        {
          $setOnInsert: {
            ...SEED_SITE_SETTINGS,
            createdAt: now,
            updatedAt: now,
          },
        },
        { upsert: true }
      );
    }

    const seedMarker = settings ? await settings.findOne({ id: 'seed-state' }) : null;

    if (!seedMarker) {
      if (projectCount === 0) {
        await projects.insertMany(
          SEED_PROJECTS.map((item) => ({
            ...item,
            createdAt: now,
            updatedAt: now,
          }))
        );
      } else {
        await Promise.all([
          projects.updateOne(
            {
              id: 'personal-project-01',
              subtitle: 'Personal SaaS Expense, Cashflow & Analytics Web App',
            },
            {
              $set: {
                subtitle: 'Personal Expense, Cashflow & Analytics Web App',
                'previewTheme.mockType': 'analytics',
                updatedAt: now,
              },
            }
          ),
          projects.updateOne(
            {
              id: 'personal-project-02',
              highlights: 'Cross-platform mobile UI with smooth gesture navigation',
            },
            {
              $set: {
                'highlights.$': 'Cross-platform mobile application with smooth gesture navigation',
                updatedAt: now,
              },
            }
          ),
          projects.updateOne(
            {
              id: 'personal-project-04',
              highlights: 'Modular plugin architecture ready for public SaaS expansion',
            },
            {
              $set: {
                description:
                  'A fast browser-based utility suite built under KRM Labs to streamline payload inspection, webhook testing, schema validation, and deployment checklists.',
                'highlights.$': 'Modular plugin architecture built for team-wide scalability',
                updatedAt: now,
              },
            }
          ),
        ]);
      }

      if (ventureCount === 0) {
        await ventures.insertMany(
          SEED_VENTURES.map((item) => ({
            ...item,
            createdAt: now,
            updatedAt: now,
          }))
        );
      } else {
        await Promise.all([
          ventures.updateOne(
            {
              id: 'krm-technologies',
              focusAreas: 'iOS & Android Mobile Apps',
            },
            {
              $set: {
                description: SEED_VENTURES[0].description,
                'focusAreas.$': 'Mobile Application Development',
                updatedAt: now,
              },
            }
          ),
          ventures.updateOne(
            { id: 'krm-express' },
            {
              $setOnInsert: {
                ...SEED_VENTURES[1],
                createdAt: now,
                updatedAt: now,
              },
            },
            { upsert: true }
          ),
        ]);
      }

      if (settings) {
        await settings.updateOne(
          { id: 'seed-state' },
          { $set: { id: 'seed-state', initialized: true, updatedAt: now } },
          { upsert: true }
        );
      }
    }
  })().catch((err) => {
    seedPromise = null;
    throw err;
  });

  return seedPromise;
}
