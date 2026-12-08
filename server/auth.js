import crypto from 'node:crypto';
import { getCollections } from './db.js';

const TOKEN_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

function getJwtSecret() {
  if (process.env.ADMIN_JWT_SECRET && process.env.ADMIN_JWT_SECRET.trim().length >= 16) {
    return process.env.ADMIN_JWT_SECRET.trim();
  }
  const seed = process.env.MONGODB_URI || 'krm-group-local-dev-fallback';
  return crypto.createHash('sha256').update(`${seed}:krm-admin-jwt-v1`).digest('hex');
}

function base64UrlEncode(input) {
  const buf = Buffer.isBuffer(input) ? input : Buffer.from(String(input), 'utf8');
  return buf.toString('base64').replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
}

function base64UrlDecode(str) {
  const normalized = String(str).replace(/-/g, '+').replace(/_/g, '/');
  const pad = normalized.length % 4 === 0 ? '' : '='.repeat(4 - (normalized.length % 4));
  return Buffer.from(normalized + pad, 'base64').toString('utf8');
}

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return `scrypt:${salt}:${derived}`;
}

export function verifyPassword(password, storedHash) {
  if (!storedHash || typeof storedHash !== 'string') return false;
  const parts = storedHash.split(':');
  if (parts.length !== 3 || parts[0] !== 'scrypt') return false;

  const [, salt, expectedHex] = parts;
  const derived = crypto.scryptSync(String(password), salt, 64);
  const expected = Buffer.from(expectedHex, 'hex');

  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

export function signAdminToken(adminDoc) {
  const secret = getJwtSecret();
  const now = Date.now();
  const header = base64UrlEncode(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const payload = base64UrlEncode(
    JSON.stringify({
      sub: String(adminDoc._id),
      email: adminDoc.email,
      ver: adminDoc.tokenVersion || 1,
      iat: now,
      exp: now + TOKEN_TTL_MS,
    })
  );

  const signature = base64UrlEncode(
    crypto.createHmac('sha256', secret).update(`${header}.${payload}`).digest()
  );

  return `${header}.${payload}.${signature}`;
}

export function verifyAdminToken(token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;

  const [header, payload, signature] = parts;
  const secret = getJwtSecret();
  const expectedSig = base64UrlEncode(
    crypto.createHmac('sha256', secret).update(`${header}.${payload}`).digest()
  );

  const sigBuf = Buffer.from(signature);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(base64UrlDecode(payload));
    if (!parsed || typeof parsed.exp !== 'number' || Date.now() > parsed.exp) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

let adminSeedPromise = null;

export async function ensureAdminAccount(adminsCollection) {
  if (adminSeedPromise) return adminSeedPromise;

  adminSeedPromise = (async () => {
    await adminsCollection.createIndex({ email: 1 }, { unique: true });
    const count = await adminsCollection.countDocuments();
    if (count === 0) {
      const defaultEmail = (process.env.ADMIN_EMAIL || 'krmgroup.sl@gmail.com')
        .trim()
        .toLowerCase();
      const defaultPassword = process.env.ADMIN_PASSWORD || 'KrmAdmin@2026';
      const now = new Date().toISOString();

      await adminsCollection.insertOne({
        role: 'owner',
        name: 'KRM Group Admin',
        email: defaultEmail,
        passwordHash: hashPassword(defaultPassword),
        tokenVersion: 1,
        createdAt: now,
        updatedAt: now,
      });
    }
  })().catch((err) => {
    adminSeedPromise = null;
    throw err;
  });

  return adminSeedPromise;
}

export async function requireAdminAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';

    if (!token) {
      res.status(401).json({ ok: false, error: 'Authentication required. Please sign in.' });
      return;
    }

    const decoded = verifyAdminToken(token);
    if (!decoded || !decoded.email) {
      res.status(401).json({ ok: false, error: 'Session expired or invalid. Please sign in again.' });
      return;
    }

    const { admins } = await getCollections();
    await ensureAdminAccount(admins);

    const admin = await admins.findOne({ email: decoded.email });
    if (!admin || (admin.tokenVersion || 1) !== (decoded.ver || 1)) {
      res.status(401).json({ ok: false, error: 'Session invalidated. Please sign in again.' });
      return;
    }

    req.admin = admin;
    next();
  } catch (error) {
    console.error('[Admin Auth] Verification error:', error);
    res.status(500).json({ ok: false, error: 'Unable to verify authentication.' });
  }
}
