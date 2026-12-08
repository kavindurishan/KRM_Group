import express from 'express';
import cors from 'cors';
import { ObjectId } from 'mongodb';
import { getCollections } from './db.js';
import { ensureInitialSeed, SEED_SITE_SETTINGS } from './seedData.js';
import {
  ensureAdminAccount,
  hashPassword,
  requireAdminAuth,
  signAdminToken,
  verifyPassword,
} from './auth.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeDoc(doc) {
  if (!doc) return doc;
  const { _id, ...rest } = doc;
  if (typeof rest.attribution === 'string') {
    rest.attribution = rest.attribution.replace(/^Developed by\b/i, 'Engineered by');
  }
  return rest;
}

function sanitizeInquiry(doc) {
  if (!doc) return doc;
  const { _id, ...rest } = doc;
  return {
    id: rest.id || String(_id),
    ...rest,
  };
}

function buildInquiryFilter(id) {
  if (ObjectId.isValid(id) && String(new ObjectId(id)) === id) {
    return { $or: [{ _id: new ObjectId(id) }, { id }] };
  }
  return { id };
}

function slugifyId(input, fallbackPrefix = 'item') {
  const slug = String(input || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return slug || `${fallbackPrefix}-${Date.now().toString(36)}`;
}

function normalizeStringArray(arr, maxItems = 25, maxLen = 250) {
  if (!Array.isArray(arr)) return [];
  return arr
    .map((item) => String(item ?? '').trim())
    .filter(Boolean)
    .slice(0, maxItems)
    .map((s) => s.slice(0, maxLen));
}

function sanitizeProjectPayload(body, existingId) {
  const title = String(body?.title ?? '').trim().slice(0, 140);
  const subtitle = String(body?.subtitle ?? '').trim().slice(0, 200);
  const category = body?.category === 'Client' ? 'Client' : 'Personal';
  const showClientBadge =
    typeof body?.showClientBadge === 'boolean' ? body.showClientBadge : category === 'Client';
  const validBadgePositions = ['top-right', 'top-left'];
  const clientBadgePosition = validBadgePositions.includes(body?.clientBadgePosition)
    ? body.clientBadgePosition
    : 'top-right';
  const validPlatforms = ['Web App', 'Mobile & Web', 'Corporate Web'];
  const platform = validPlatforms.includes(body?.platform) ? body.platform : 'Web App';
  const rawAttr = String(body?.attribution ?? '').replace(/^Developed by\b/i, 'Engineered by');
  const validAttributions = ['Engineered by KRM Technologies', 'Engineered by KRM Group'];
  const attribution = validAttributions.includes(rawAttr)
    ? rawAttr
    : 'Engineered by KRM Technologies';
  const year = String(body?.year ?? new Date().getFullYear()).trim().slice(0, 12);
  const description = String(body?.description ?? '').trim().slice(0, 2500);
  const highlights = normalizeStringArray(body?.highlights, 12, 300);
  const techStack = normalizeStringArray(body?.techStack, 20, 60);
  const liveUrl = String(body?.liveUrl ?? '').trim().slice(0, 500);
  const repoUrl = String(body?.repoUrl ?? '').trim().slice(0, 500);
  const image = body?.image ? String(body.image).trim() : '';

  const validMocks = [
    'dashboard',
    'commerce',
    'analytics',
    'saas',
    'mobile',
    'portal',
    'automation',
  ];
  const theme = body?.previewTheme || {};
  const previewTheme = {
    from: String(theme.from || '#06214F').trim().slice(0, 20),
    via: String(theme.via || '#0A47A8').trim().slice(0, 20),
    to: String(theme.to || '#0070FF').trim().slice(0, 20),
    accent: String(theme.accent || '#38BDF8').trim().slice(0, 20),
    mockType: validMocks.includes(theme.mockType) ? theme.mockType : 'dashboard',
  };

  return {
    id: existingId || (body?.id ? slugifyId(body.id, 'project') : slugifyId(title, 'project')),
    title,
    subtitle,
    category,
    showClientBadge,
    clientBadgePosition,
    platform,
    attribution,
    year,
    description,
    highlights,
    techStack,
    ...(liveUrl ? { liveUrl } : { liveUrl: '' }),
    ...(repoUrl ? { repoUrl } : { repoUrl: '' }),
    ...(image ? { image } : { image: '' }),
    previewTheme,
  };
}

function sanitizeVenturePayload(body, existingId) {
  const name = String(body?.name ?? '').trim().slice(0, 120);
  const badge = String(body?.badge ?? '').trim().slice(0, 140);
  const validStatuses = ['Active Flagship', 'Coming Soon', 'Expanding', 'Future Roadmap'];
  const status = validStatuses.includes(body?.status) ? body.status : 'Coming Soon';
  const tagline = String(body?.tagline ?? '').trim().slice(0, 220);
  const description = String(body?.description ?? '').trim().slice(0, 2500);
  const focusAreas = normalizeStringArray(body?.focusAreas, 12, 240);
  const validLogos = ['technologies', 'express', 'none', ''];
  const rawLogo = String(body?.logoVariant ?? '').trim();
  const logoVariant =
    validLogos.includes(rawLogo) && rawLogo !== 'none' && rawLogo !== '' ? rawLogo : undefined;
  const isFlagship = Boolean(body?.isFlagship);

  return {
    id: existingId || (body?.id ? slugifyId(body.id, 'venture') : slugifyId(name, 'venture')),
    name,
    badge,
    status,
    tagline,
    description,
    focusAreas,
    logoVariant,
    isFlagship,
  };
}

function sanitizeServicePayload(body, existingId) {
  const title = String(body?.title ?? '').trim().slice(0, 120);
  const validIcons = ['Globe', 'Smartphone', 'Layers', 'ShieldCheck'];
  const iconName = validIcons.includes(body?.iconName) ? body.iconName : 'Globe';
  const description = String(body?.description ?? '').trim().slice(0, 1500);
  const deliverables = normalizeStringArray(body?.deliverables, 12, 160);

  return {
    id: existingId || (body?.id ? slugifyId(body.id, 'service') : slugifyId(title, 'service')),
    iconName,
    title,
    description,
    deliverables,
  };
}

function sanitizeSettingsPayload(body) {
  const base = SEED_SITE_SETTINGS;
  const stats = Array.isArray(body?.stats)
    ? body.stats
        .slice(0, 4)
        .map((s) => ({
          value: String(s?.value ?? '').trim().slice(0, 40),
          label: String(s?.label ?? '').trim().slice(0, 60),
          detail: String(s?.detail ?? '').trim().slice(0, 80),
        }))
        .filter((s) => s.value || s.label)
    : base.stats;

  return {
    id: 'site-config',
    parentBrand: String(body?.parentBrand ?? base.parentBrand).trim().slice(0, 80),
    techDivision: String(body?.techDivision ?? base.techDivision).trim().slice(0, 80),
    tagline: String(body?.tagline ?? base.tagline).trim().slice(0, 240),
    heroBadge: String(body?.heroBadge ?? base.heroBadge).trim().slice(0, 140),
    heroHeadline: {
      prefix: String(body?.heroHeadline?.prefix ?? base.heroHeadline.prefix).trim().slice(0, 80),
      highlight: String(body?.heroHeadline?.highlight ?? base.heroHeadline.highlight)
        .trim()
        .slice(0, 80),
      suffix: String(body?.heroHeadline?.suffix ?? base.heroHeadline.suffix).trim().slice(0, 80),
    },
    heroDescription: String(body?.heroDescription ?? base.heroDescription).trim().slice(0, 1500),
    contact: {
      email: String(body?.contact?.email ?? base.contact.email).trim().slice(0, 160),
      phone: String(body?.contact?.phone ?? base.contact.phone).trim().slice(0, 60),
      whatsapp: String(body?.contact?.whatsapp ?? base.contact.whatsapp)
        .trim()
        .replace(/[^0-9]/g, '')
        .slice(0, 30),
      location: String(body?.contact?.location ?? base.contact.location).trim().slice(0, 240),
      availability: String(body?.contact?.availability ?? base.contact.availability)
        .trim()
        .slice(0, 160),
    },
    socials: {
      github: String(body?.socials?.github ?? base.socials.github).trim().slice(0, 300),
      linkedin: String(body?.socials?.linkedin ?? base.socials.linkedin).trim().slice(0, 300),
      facebook: String(body?.socials?.facebook ?? base.socials.facebook).trim().slice(0, 300),
      instagram: String(body?.socials?.instagram ?? base.socials.instagram).trim().slice(0, 300),
    },
    stats: stats.length > 0 ? stats : base.stats,
  };
}

export function createApiApp() {
  const app = express();

  app.use(cors());
  app.use(express.json({ limit: '6mb' }));

  // ==========================================================================
  // PUBLIC ENDPOINTS
  // ==========================================================================

  app.get('/api/health', async (_req, res) => {
    try {
      const cols = await getCollections();
      await cols.db.command({ ping: 1 });
      await ensureInitialSeed(cols);

      const [projectCount, ventureCount, serviceCount, inquiryCount] = await Promise.all([
        cols.projects.countDocuments(),
        cols.ventures.countDocuments(),
        cols.services.countDocuments(),
        cols.inquiries.countDocuments(),
      ]);

      res.json({
        ok: true,
        database: cols.db.databaseName,
        counts: {
          projects: projectCount,
          ventures: ventureCount,
          services: serviceCount,
          inquiries: inquiryCount,
        },
      });
    } catch (error) {
      console.error('[API /api/health] MongoDB error:', error);
      res.status(503).json({
        ok: false,
        error: error instanceof Error ? error.message : 'Database unavailable',
      });
    }
  });

  app.get('/api/site-content', async (_req, res) => {
    try {
      const cols = await getCollections();
      await ensureInitialSeed(cols);

      const [projectDocs, ventureDocs, serviceDocs, settingsDoc] = await Promise.all([
        cols.projects.find({}).sort({ order: 1, _id: 1 }).toArray(),
        cols.ventures.find({}).sort({ order: 1, _id: 1 }).toArray(),
        cols.services.find({}).sort({ order: 1, _id: 1 }).toArray(),
        cols.settings.findOne({ id: 'site-config' }),
      ]);

      res.json({
        ok: true,
        source: 'mongodb',
        projects: projectDocs.map(sanitizeDoc),
        ventures: ventureDocs.map(sanitizeDoc),
        services: serviceDocs.map(sanitizeDoc),
        settings: settingsDoc ? sanitizeDoc(settingsDoc) : SEED_SITE_SETTINGS,
      });
    } catch (error) {
      console.error('[API /api/site-content] Error fetching content:', error);
      res.status(500).json({
        ok: false,
        error: 'Failed to load site content from MongoDB.',
      });
    }
  });

  app.get('/api/projects', async (_req, res) => {
    try {
      const cols = await getCollections();
      await ensureInitialSeed(cols);
      const docs = await cols.projects.find({}).sort({ order: 1, _id: 1 }).toArray();
      res.json({ ok: true, projects: docs.map(sanitizeDoc) });
    } catch (error) {
      console.error('[API /api/projects] Error:', error);
      res.status(500).json({ ok: false, error: 'Failed to load projects.' });
    }
  });

  app.get('/api/ventures', async (_req, res) => {
    try {
      const cols = await getCollections();
      await ensureInitialSeed(cols);
      const docs = await cols.ventures.find({}).sort({ order: 1, _id: 1 }).toArray();
      res.json({ ok: true, ventures: docs.map(sanitizeDoc) });
    } catch (error) {
      console.error('[API /api/ventures] Error:', error);
      res.status(500).json({ ok: false, error: 'Failed to load ventures.' });
    }
  });

  app.post('/api/inquiries', async (req, res) => {
    try {
      const name = String(req.body?.name ?? '').trim();
      const email = String(req.body?.email ?? '').trim().toLowerCase();
      const projectType = String(req.body?.projectType ?? 'General Inquiry').trim();
      const message = String(req.body?.message ?? '').trim();
      const phone = req.body?.phone ? String(req.body.phone).trim() : undefined;

      if (!name || name.length > 150) {
        res.status(400).json({
          ok: false,
          error: 'Please enter a valid name or organization (up to 150 characters).',
        });
        return;
      }

      if (!email || email.length > 200 || !EMAIL_REGEX.test(email)) {
        res.status(400).json({
          ok: false,
          error: 'Please provide a valid email address.',
        });
        return;
      }

      if (!message || message.length > 5000) {
        res.status(400).json({
          ok: false,
          error: 'Please enter your project brief (up to 5,000 characters).',
        });
        return;
      }

      const { inquiries } = await getCollections();
      const now = new Date().toISOString();

      const doc = {
        name,
        email,
        projectType: projectType.slice(0, 120),
        message,
        ...(phone ? { phone: phone.slice(0, 40) } : {}),
        status: 'new',
        source: 'krm-website',
        createdAt: now,
        updatedAt: now,
      };

      const result = await inquiries.insertOne(doc);

      res.status(201).json({
        ok: true,
        inquiryId: String(result.insertedId),
        createdAt: now,
        message: 'Your project brief has been received by KRM Group.',
      });
    } catch (error) {
      console.error('[API /api/inquiries] Error saving inquiry:', error);
      res.status(500).json({
        ok: false,
        error:
          'Unable to save your inquiry right now. Please try again or reach out via WhatsApp.',
      });
    }
  });

  // ==========================================================================
  // ADMIN AUTHENTICATION ENDPOINTS
  // ==========================================================================

  app.post('/api/admin/login', async (req, res) => {
    try {
      const email = String(req.body?.email ?? '').trim().toLowerCase();
      const password = String(req.body?.password ?? '');

      if (!email || !password) {
        res.status(400).json({ ok: false, error: 'Please enter both email and password.' });
        return;
      }

      const { admins } = await getCollections();
      await ensureAdminAccount(admins);

      const admin = await admins.findOne({ email });
      if (!admin || !verifyPassword(password, admin.passwordHash)) {
        res.status(401).json({ ok: false, error: 'Invalid email or password.' });
        return;
      }

      const token = signAdminToken(admin);
      res.json({
        ok: true,
        token,
        admin: {
          email: admin.email,
          name: admin.name || 'KRM Group Admin',
          role: admin.role || 'owner',
        },
      });
    } catch (error) {
      console.error('[API /api/admin/login] Error:', error);
      res.status(500).json({
        ok: false,
        error: 'Unable to sign in right now. Please check database connectivity.',
      });
    }
  });

  app.get('/api/admin/me', requireAdminAuth, async (req, res) => {
    const admin = req.admin;
    res.json({
      ok: true,
      admin: {
        email: admin.email,
        name: admin.name || 'KRM Group Admin',
        role: admin.role || 'owner',
        updatedAt: admin.updatedAt,
      },
    });
  });

  app.put('/api/admin/account', requireAdminAuth, async (req, res) => {
    try {
      const currentPassword = String(req.body?.currentPassword ?? '');
      const newEmail = String(req.body?.email ?? req.admin.email).trim().toLowerCase();
      const newName = String(req.body?.name ?? req.admin.name ?? 'KRM Group Admin')
        .trim()
        .slice(0, 100);
      const newPassword = req.body?.newPassword ? String(req.body.newPassword) : '';

      if (!currentPassword || !verifyPassword(currentPassword, req.admin.passwordHash)) {
        res.status(400).json({ ok: false, error: 'Current password is incorrect.' });
        return;
      }

      if (!newEmail || !EMAIL_REGEX.test(newEmail)) {
        res.status(400).json({ ok: false, error: 'Please enter a valid admin email address.' });
        return;
      }

      if (newPassword && newPassword.length < 6) {
        res
          .status(400)
          .json({ ok: false, error: 'New password must be at least 6 characters long.' });
        return;
      }

      const { admins } = await getCollections();
      const now = new Date().toISOString();
      const nextVersion = (req.admin.tokenVersion || 1) + 1;

      const updates = {
        email: newEmail,
        name: newName || 'KRM Group Admin',
        ...(newPassword ? { passwordHash: hashPassword(newPassword) } : {}),
        tokenVersion: nextVersion,
        updatedAt: now,
      };

      await admins.updateOne({ _id: req.admin._id }, { $set: updates });
      const updatedAdmin = { ...req.admin, ...updates };
      const token = signAdminToken(updatedAdmin);

      res.json({
        ok: true,
        token,
        message: 'Admin account credentials updated successfully.',
        admin: {
          email: updatedAdmin.email,
          name: updatedAdmin.name,
          role: updatedAdmin.role || 'owner',
          updatedAt: now,
        },
      });
    } catch (error) {
      console.error('[API /api/admin/account] Error:', error);
      res.status(500).json({ ok: false, error: 'Failed to update admin credentials.' });
    }
  });

  // ==========================================================================
  // ADMIN DASHBOARD OVERVIEW
  // ==========================================================================

  app.get('/api/admin/overview', requireAdminAuth, async (_req, res) => {
    try {
      const cols = await getCollections();
      await ensureInitialSeed(cols);

      const [
        projectsCount,
        venturesCount,
        servicesCount,
        inquiriesTotal,
        inquiriesNew,
        inquiriesInProgress,
        inquiriesReplied,
        recentInquiries,
      ] = await Promise.all([
        cols.projects.countDocuments(),
        cols.ventures.countDocuments(),
        cols.services.countDocuments(),
        cols.inquiries.countDocuments(),
        cols.inquiries.countDocuments({ status: 'new' }),
        cols.inquiries.countDocuments({ status: 'in-progress' }),
        cols.inquiries.countDocuments({ status: 'replied' }),
        cols.inquiries.find({}).sort({ createdAt: -1, _id: -1 }).limit(5).toArray(),
      ]);

      res.json({
        ok: true,
        database: cols.db.databaseName,
        counts: {
          projects: projectsCount,
          ventures: venturesCount,
          services: servicesCount,
          inquiriesTotal,
          inquiriesNew,
          inquiriesInProgress,
          inquiriesReplied,
        },
        recentInquiries: recentInquiries.map(sanitizeInquiry),
      });
    } catch (error) {
      console.error('[API /api/admin/overview] Error:', error);
      res.status(500).json({ ok: false, error: 'Failed to load dashboard overview.' });
    }
  });

  // ==========================================================================
  // ADMIN INQUIRIES MANAGEMENT
  // ==========================================================================

  app.get('/api/admin/inquiries', requireAdminAuth, async (_req, res) => {
    try {
      const { inquiries } = await getCollections();
      const docs = await inquiries.find({}).sort({ createdAt: -1, _id: -1 }).toArray();
      res.json({ ok: true, inquiries: docs.map(sanitizeInquiry) });
    } catch (error) {
      console.error('[API /api/admin/inquiries] Error:', error);
      res.status(500).json({ ok: false, error: 'Failed to load inquiries.' });
    }
  });

  app.patch('/api/admin/inquiries/:id', requireAdminAuth, async (req, res) => {
    try {
      const { id } = req.params;
      const validStatuses = ['new', 'in-progress', 'replied', 'archived'];
      const updates = { updatedAt: new Date().toISOString() };

      if (req.body?.status !== undefined) {
        if (!validStatuses.includes(req.body.status)) {
          res.status(400).json({ ok: false, error: 'Invalid inquiry status.' });
          return;
        }
        updates.status = req.body.status;
      }

      if (req.body?.adminNote !== undefined) {
        updates.adminNote = String(req.body.adminNote ?? '').trim().slice(0, 2000);
      }

      const { inquiries } = await getCollections();
      const filter = buildInquiryFilter(id);
      const doc = await inquiries.findOneAndUpdate(
        filter,
        { $set: updates },
        { returnDocument: 'after' }
      );

      if (!doc) {
        res.status(404).json({ ok: false, error: 'Inquiry not found.' });
        return;
      }

      res.json({ ok: true, inquiry: sanitizeInquiry(doc) });
    } catch (error) {
      console.error('[API PATCH /api/admin/inquiries/:id] Error:', error);
      res.status(500).json({ ok: false, error: 'Failed to update inquiry.' });
    }
  });

  app.delete('/api/admin/inquiries/:id', requireAdminAuth, async (req, res) => {
    try {
      const { inquiries } = await getCollections();
      const result = await inquiries.deleteOne(buildInquiryFilter(req.params.id));
      if (result.deletedCount === 0) {
        res.status(404).json({ ok: false, error: 'Inquiry not found.' });
        return;
      }
      res.json({ ok: true });
    } catch (error) {
      console.error('[API DELETE /api/admin/inquiries/:id] Error:', error);
      res.status(500).json({ ok: false, error: 'Failed to delete inquiry.' });
    }
  });

  // ==========================================================================
  // ADMIN PORTFOLIO PROJECTS CRUD & REORDER
  // ==========================================================================

  app.get('/api/admin/projects', requireAdminAuth, async (_req, res) => {
    try {
      const cols = await getCollections();
      await ensureInitialSeed(cols);
      const docs = await cols.projects.find({}).sort({ order: 1, _id: 1 }).toArray();
      res.json({ ok: true, projects: docs.map(sanitizeDoc) });
    } catch (error) {
      console.error('[API GET /api/admin/projects] Error:', error);
      res.status(500).json({ ok: false, error: 'Failed to load projects.' });
    }
  });

  app.post('/api/admin/projects', requireAdminAuth, async (req, res) => {
    try {
      const cols = await getCollections();
      await ensureInitialSeed(cols);

      const cleaned = sanitizeProjectPayload(req.body);
      if (!cleaned.title || !cleaned.description) {
        res.status(400).json({ ok: false, error: 'Project title and description are required.' });
        return;
      }

      let candidateId = cleaned.id;
      const existing = await cols.projects.findOne({ id: candidateId });
      if (existing) {
        candidateId = `${candidateId}-${Date.now().toString(36).slice(-4)}`;
      }

      const lastItem = await cols.projects.find({}).sort({ order: -1 }).limit(1).toArray();
      const nextOrder = (lastItem[0]?.order ?? 0) + 1;
      const now = new Date().toISOString();

      const doc = {
        ...cleaned,
        id: candidateId,
        order: typeof req.body?.order === 'number' ? req.body.order : nextOrder,
        createdAt: now,
        updatedAt: now,
      };

      await cols.projects.insertOne(doc);
      res.status(201).json({ ok: true, project: sanitizeDoc(doc) });
    } catch (error) {
      console.error('[API POST /api/admin/projects] Error:', error);
      res.status(500).json({ ok: false, error: 'Failed to create project.' });
    }
  });

  app.put('/api/admin/projects-reorder', requireAdminAuth, async (req, res) => {
    try {
      const orderedIds = Array.isArray(req.body?.orderedIds) ? req.body.orderedIds : [];
      if (orderedIds.length === 0) {
        res.status(400).json({ ok: false, error: 'orderedIds array is required.' });
        return;
      }

      const { projects } = await getCollections();
      const now = new Date().toISOString();

      await Promise.all(
        orderedIds.map((id, idx) =>
          projects.updateOne({ id: String(id) }, { $set: { order: idx + 1, updatedAt: now } })
        )
      );

      const docs = await projects.find({}).sort({ order: 1, _id: 1 }).toArray();
      res.json({ ok: true, projects: docs.map(sanitizeDoc) });
    } catch (error) {
      console.error('[API PUT /api/admin/projects-reorder] Error:', error);
      res.status(500).json({ ok: false, error: 'Failed to reorder projects.' });
    }
  });

  app.put('/api/admin/projects/:id', requireAdminAuth, async (req, res) => {
    try {
      const { id } = req.params;
      const cleaned = sanitizeProjectPayload(req.body, id);

      if (!cleaned.title || !cleaned.description) {
        res.status(400).json({ ok: false, error: 'Project title and description are required.' });
        return;
      }

      const { projects } = await getCollections();
      const now = new Date().toISOString();
      const updates = {
        ...cleaned,
        ...(typeof req.body?.order === 'number' ? { order: req.body.order } : {}),
        updatedAt: now,
      };

      const updated = await projects.findOneAndUpdate(
        { id },
        { $set: updates },
        { returnDocument: 'after' }
      );

      if (!updated) {
        res.status(404).json({ ok: false, error: 'Project not found.' });
        return;
      }

      res.json({ ok: true, project: sanitizeDoc(updated) });
    } catch (error) {
      console.error('[API PUT /api/admin/projects/:id] Error:', error);
      res.status(500).json({ ok: false, error: 'Failed to update project.' });
    }
  });

  app.delete('/api/admin/projects/:id', requireAdminAuth, async (req, res) => {
    try {
      const { projects } = await getCollections();
      const result = await projects.deleteOne({ id: req.params.id });
      if (result.deletedCount === 0) {
        res.status(404).json({ ok: false, error: 'Project not found.' });
        return;
      }
      res.json({ ok: true });
    } catch (error) {
      console.error('[API DELETE /api/admin/projects/:id] Error:', error);
      res.status(500).json({ ok: false, error: 'Failed to delete project.' });
    }
  });

  // ==========================================================================
  // ADMIN VENTURES CRUD & REORDER
  // ==========================================================================

  app.get('/api/admin/ventures', requireAdminAuth, async (_req, res) => {
    try {
      const cols = await getCollections();
      await ensureInitialSeed(cols);
      const docs = await cols.ventures.find({}).sort({ order: 1, _id: 1 }).toArray();
      res.json({ ok: true, ventures: docs.map(sanitizeDoc) });
    } catch (error) {
      console.error('[API GET /api/admin/ventures] Error:', error);
      res.status(500).json({ ok: false, error: 'Failed to load ventures.' });
    }
  });

  app.post('/api/admin/ventures', requireAdminAuth, async (req, res) => {
    try {
      const cols = await getCollections();
      await ensureInitialSeed(cols);

      const cleaned = sanitizeVenturePayload(req.body);
      if (!cleaned.name || !cleaned.description) {
        res.status(400).json({ ok: false, error: 'Venture name and description are required.' });
        return;
      }

      let candidateId = cleaned.id;
      const existing = await cols.ventures.findOne({ id: candidateId });
      if (existing) {
        candidateId = `${candidateId}-${Date.now().toString(36).slice(-4)}`;
      }

      const lastItem = await cols.ventures.find({}).sort({ order: -1 }).limit(1).toArray();
      const nextOrder = (lastItem[0]?.order ?? 0) + 1;
      const now = new Date().toISOString();

      if (cleaned.isFlagship) {
        await cols.ventures.updateMany({}, { $set: { isFlagship: false } });
      }

      const doc = {
        ...cleaned,
        id: candidateId,
        order: typeof req.body?.order === 'number' ? req.body.order : nextOrder,
        createdAt: now,
        updatedAt: now,
      };

      await cols.ventures.insertOne(doc);
      res.status(201).json({ ok: true, venture: sanitizeDoc(doc) });
    } catch (error) {
      console.error('[API POST /api/admin/ventures] Error:', error);
      res.status(500).json({ ok: false, error: 'Failed to create venture.' });
    }
  });

  app.put('/api/admin/ventures-reorder', requireAdminAuth, async (req, res) => {
    try {
      const orderedIds = Array.isArray(req.body?.orderedIds) ? req.body.orderedIds : [];
      if (orderedIds.length === 0) {
        res.status(400).json({ ok: false, error: 'orderedIds array is required.' });
        return;
      }

      const { ventures } = await getCollections();
      const now = new Date().toISOString();

      await Promise.all(
        orderedIds.map((id, idx) =>
          ventures.updateOne({ id: String(id) }, { $set: { order: idx + 1, updatedAt: now } })
        )
      );

      const docs = await ventures.find({}).sort({ order: 1, _id: 1 }).toArray();
      res.json({ ok: true, ventures: docs.map(sanitizeDoc) });
    } catch (error) {
      console.error('[API PUT /api/admin/ventures-reorder] Error:', error);
      res.status(500).json({ ok: false, error: 'Failed to reorder ventures.' });
    }
  });

  app.put('/api/admin/ventures/:id', requireAdminAuth, async (req, res) => {
    try {
      const { id } = req.params;
      const cleaned = sanitizeVenturePayload(req.body, id);

      if (!cleaned.name || !cleaned.description) {
        res.status(400).json({ ok: false, error: 'Venture name and description are required.' });
        return;
      }

      const { ventures } = await getCollections();
      const now = new Date().toISOString();

      if (cleaned.isFlagship) {
        await ventures.updateMany({ id: { $ne: id } }, { $set: { isFlagship: false } });
      }

      const updates = {
        ...cleaned,
        ...(typeof req.body?.order === 'number' ? { order: req.body.order } : {}),
        updatedAt: now,
      };

      const updateOp = cleaned.logoVariant
        ? { $set: updates }
        : {
            $set: (() => {
              const { logoVariant: _lv, ...rest } = updates;
              return rest;
            })(),
            $unset: { logoVariant: '' },
          };

      const updated = await ventures.findOneAndUpdate({ id }, updateOp, {
        returnDocument: 'after',
      });

      if (!updated) {
        res.status(404).json({ ok: false, error: 'Venture not found.' });
        return;
      }

      res.json({ ok: true, venture: sanitizeDoc(updated) });
    } catch (error) {
      console.error('[API PUT /api/admin/ventures/:id] Error:', error);
      res.status(500).json({ ok: false, error: 'Failed to update venture.' });
    }
  });

  app.delete('/api/admin/ventures/:id', requireAdminAuth, async (req, res) => {
    try {
      const { ventures } = await getCollections();
      const result = await ventures.deleteOne({ id: req.params.id });
      if (result.deletedCount === 0) {
        res.status(404).json({ ok: false, error: 'Venture not found.' });
        return;
      }
      res.json({ ok: true });
    } catch (error) {
      console.error('[API DELETE /api/admin/ventures/:id] Error:', error);
      res.status(500).json({ ok: false, error: 'Failed to delete venture.' });
    }
  });

  // ==========================================================================
  // ADMIN SERVICES CRUD & REORDER
  // ==========================================================================

  app.get('/api/admin/services', requireAdminAuth, async (_req, res) => {
    try {
      const cols = await getCollections();
      await ensureInitialSeed(cols);
      const docs = await cols.services.find({}).sort({ order: 1, _id: 1 }).toArray();
      res.json({ ok: true, services: docs.map(sanitizeDoc) });
    } catch (error) {
      console.error('[API GET /api/admin/services] Error:', error);
      res.status(500).json({ ok: false, error: 'Failed to load services.' });
    }
  });

  app.post('/api/admin/services', requireAdminAuth, async (req, res) => {
    try {
      const cols = await getCollections();
      await ensureInitialSeed(cols);

      const cleaned = sanitizeServicePayload(req.body);
      if (!cleaned.title || !cleaned.description) {
        res.status(400).json({ ok: false, error: 'Service title and description are required.' });
        return;
      }

      let candidateId = cleaned.id;
      const existing = await cols.services.findOne({ id: candidateId });
      if (existing) {
        candidateId = `${candidateId}-${Date.now().toString(36).slice(-4)}`;
      }

      const lastItem = await cols.services.find({}).sort({ order: -1 }).limit(1).toArray();
      const nextOrder = (lastItem[0]?.order ?? 0) + 1;
      const now = new Date().toISOString();

      const doc = {
        ...cleaned,
        id: candidateId,
        order: typeof req.body?.order === 'number' ? req.body.order : nextOrder,
        createdAt: now,
        updatedAt: now,
      };

      await cols.services.insertOne(doc);
      res.status(201).json({ ok: true, service: sanitizeDoc(doc) });
    } catch (error) {
      console.error('[API POST /api/admin/services] Error:', error);
      res.status(500).json({ ok: false, error: 'Failed to create service.' });
    }
  });

  app.put('/api/admin/services-reorder', requireAdminAuth, async (req, res) => {
    try {
      const orderedIds = Array.isArray(req.body?.orderedIds) ? req.body.orderedIds : [];
      if (orderedIds.length === 0) {
        res.status(400).json({ ok: false, error: 'orderedIds array is required.' });
        return;
      }

      const { services } = await getCollections();
      const now = new Date().toISOString();

      await Promise.all(
        orderedIds.map((id, idx) =>
          services.updateOne({ id: String(id) }, { $set: { order: idx + 1, updatedAt: now } })
        )
      );

      const docs = await services.find({}).sort({ order: 1, _id: 1 }).toArray();
      res.json({ ok: true, services: docs.map(sanitizeDoc) });
    } catch (error) {
      console.error('[API PUT /api/admin/services-reorder] Error:', error);
      res.status(500).json({ ok: false, error: 'Failed to reorder services.' });
    }
  });

  app.put('/api/admin/services/:id', requireAdminAuth, async (req, res) => {
    try {
      const { id } = req.params;
      const cleaned = sanitizeServicePayload(req.body, id);

      if (!cleaned.title || !cleaned.description) {
        res.status(400).json({ ok: false, error: 'Service title and description are required.' });
        return;
      }

      const { services } = await getCollections();
      const now = new Date().toISOString();
      const updates = {
        ...cleaned,
        ...(typeof req.body?.order === 'number' ? { order: req.body.order } : {}),
        updatedAt: now,
      };

      const updated = await services.findOneAndUpdate(
        { id },
        { $set: updates },
        { returnDocument: 'after' }
      );

      if (!updated) {
        res.status(404).json({ ok: false, error: 'Service not found.' });
        return;
      }

      res.json({ ok: true, service: sanitizeDoc(updated) });
    } catch (error) {
      console.error('[API PUT /api/admin/services/:id] Error:', error);
      res.status(500).json({ ok: false, error: 'Failed to update service.' });
    }
  });

  app.delete('/api/admin/services/:id', requireAdminAuth, async (req, res) => {
    try {
      const { services } = await getCollections();
      const result = await services.deleteOne({ id: req.params.id });
      if (result.deletedCount === 0) {
        res.status(404).json({ ok: false, error: 'Service not found.' });
        return;
      }
      res.json({ ok: true });
    } catch (error) {
      console.error('[API DELETE /api/admin/services/:id] Error:', error);
      res.status(500).json({ ok: false, error: 'Failed to delete service.' });
    }
  });

  // ==========================================================================
  // ADMIN SITE & CONTACT SETTINGS
  // ==========================================================================

  app.get('/api/admin/settings', requireAdminAuth, async (_req, res) => {
    try {
      const cols = await getCollections();
      await ensureInitialSeed(cols);
      const doc = await cols.settings.findOne({ id: 'site-config' });
      res.json({
        ok: true,
        settings: doc ? sanitizeDoc(doc) : SEED_SITE_SETTINGS,
      });
    } catch (error) {
      console.error('[API GET /api/admin/settings] Error:', error);
      res.status(500).json({ ok: false, error: 'Failed to load site settings.' });
    }
  });

  app.put('/api/admin/settings', requireAdminAuth, async (req, res) => {
    try {
      const cols = await getCollections();
      await ensureInitialSeed(cols);

      const cleaned = sanitizeSettingsPayload(req.body);
      const now = new Date().toISOString();

      await cols.settings.updateOne(
        { id: 'site-config' },
        {
          $set: { ...cleaned, updatedAt: now },
          $setOnInsert: { createdAt: now },
        },
        { upsert: true }
      );

      const updated = await cols.settings.findOne({ id: 'site-config' });
      res.json({
        ok: true,
        settings: updated ? sanitizeDoc(updated) : cleaned,
        message: 'Site settings saved successfully.',
      });
    } catch (error) {
      console.error('[API PUT /api/admin/settings] Error:', error);
      res.status(500).json({ ok: false, error: 'Failed to save site settings.' });
    }
  });

  return app;
}
