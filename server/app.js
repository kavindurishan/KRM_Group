import express from 'express';
import cors from 'cors';
import { getCollections } from './db.js';
import { ensureInitialSeed } from './seedData.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeDoc(doc) {
  if (!doc) return doc;
  const { _id, ...rest } = doc;
  return rest;
}

export function createApiApp() {
  const app = express();

  app.use(cors());
  app.use(express.json({ limit: '1mb' }));

  // Health & MongoDB connectivity check
  app.get('/api/health', async (_req, res) => {
    try {
      const { db, projects, ventures, inquiries } = await getCollections();
      await db.command({ ping: 1 });
      await ensureInitialSeed({ projects, ventures, inquiries });

      const [projectCount, ventureCount, inquiryCount] = await Promise.all([
        projects.countDocuments(),
        ventures.countDocuments(),
        inquiries.countDocuments(),
      ]);

      res.json({
        ok: true,
        database: db.databaseName,
        counts: {
          projects: projectCount,
          ventures: ventureCount,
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

  // Combined site content endpoint (Portfolio Projects + KRM Ventures)
  app.get('/api/site-content', async (_req, res) => {
    try {
      const { projects, ventures, inquiries } = await getCollections();
      await ensureInitialSeed({ projects, ventures, inquiries });

      const [projectDocs, ventureDocs] = await Promise.all([
        projects.find({}).sort({ order: 1, _id: 1 }).toArray(),
        ventures.find({}).sort({ order: 1, _id: 1 }).toArray(),
      ]);

      res.json({
        ok: true,
        source: 'mongodb',
        projects: projectDocs.map(sanitizeDoc),
        ventures: ventureDocs.map(sanitizeDoc),
      });
    } catch (error) {
      console.error('[API /api/site-content] Error fetching content:', error);
      res.status(500).json({
        ok: false,
        error: 'Failed to load site content from MongoDB.',
      });
    }
  });

  // Portfolio Projects endpoint
  app.get('/api/projects', async (_req, res) => {
    try {
      const { projects, ventures, inquiries } = await getCollections();
      await ensureInitialSeed({ projects, ventures, inquiries });
      const docs = await projects.find({}).sort({ order: 1, _id: 1 }).toArray();
      res.json({ ok: true, projects: docs.map(sanitizeDoc) });
    } catch (error) {
      console.error('[API /api/projects] Error:', error);
      res.status(500).json({ ok: false, error: 'Failed to load projects.' });
    }
  });

  // KRM Group Ventures endpoint
  app.get('/api/ventures', async (_req, res) => {
    try {
      const { projects, ventures, inquiries } = await getCollections();
      await ensureInitialSeed({ projects, ventures, inquiries });
      const docs = await ventures.find({}).sort({ order: 1, _id: 1 }).toArray();
      res.json({ ok: true, ventures: docs.map(sanitizeDoc) });
    } catch (error) {
      console.error('[API /api/ventures] Error:', error);
      res.status(500).json({ ok: false, error: 'Failed to load ventures.' });
    }
  });

  // Submit Contact / Project Brief Inquiry to MongoDB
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
        error: 'Unable to save your inquiry right now. Please try again or reach out via WhatsApp.',
      });
    }
  });

  return app;
}
