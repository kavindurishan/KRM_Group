import 'dotenv/config';
import dns from 'node:dns';
import { MongoClient } from 'mongodb';
import { getLocalCollections } from './localStore.js';

const DEFAULT_DB_NAME = 'krm_group';
const MONGO_RETRY_COOLDOWN_MS = 60_000;

function ensureWorkingSrvDns(forcePublicDns = false) {
  try {
    const current = dns.getServers();
    const onlyLoopback =
      current.length === 0 ||
      current.every((s) => s === '127.0.0.1' || s === '::1' || s.startsWith('::ffff:127.'));

    if (forcePublicDns || onlyLoopback) {
      dns.setServers(['8.8.8.8', '1.1.1.1']);
    }
  } catch {
    // Ignore if platform restricts DNS configuration
  }
}

export function getConfiguredMongoUri() {
  if (String(process.env.USE_LOCAL_STORAGE || '').toLowerCase() === 'true') {
    return null;
  }
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) return null;
  if (uri.includes('<db_username>') || uri.includes('<db_password>')) return null;
  return uri;
}

export function getDbName() {
  return process.env.MONGODB_DB_NAME || DEFAULT_DB_NAME;
}

async function createConnectedClient(uri) {
  ensureWorkingSrvDns(false);
  const opts = {
    serverSelectionTimeoutMS: 3500,
    connectTimeoutMS: 3500,
  };
  const client = new MongoClient(uri, opts);

  try {
    const connected = await client.connect();
    await connected.db(getDbName()).command({ ping: 1 });
    return connected;
  } catch (err) {
    await client.close().catch(() => {});
    if (err && typeof err === 'object' && err.syscall === 'querySrv') {
      ensureWorkingSrvDns(true);
      const retryClient = new MongoClient(uri, opts);
      try {
        const connected = await retryClient.connect();
        await connected.db(getDbName()).command({ ping: 1 });
        return connected;
      } catch (retryErr) {
        await retryClient.close().catch(() => {});
        throw retryErr;
      }
    }
    throw err;
  }
}

export async function getMongoClient() {
  const uri = getConfiguredMongoUri();
  if (!uri) {
    throw new Error('MongoDB URI not configured (using local storage).');
  }

  if (!globalThis.__krmMongoClientPromise) {
    const connectWithHardTimeout = new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        reject(new Error('MongoDB connection timed out after 3.5s'));
      }, 3500);

      createConnectedClient(uri).then(
        (client) => {
          clearTimeout(timer);
          resolve(client);
        },
        (err) => {
          clearTimeout(timer);
          reject(err);
        }
      );
    });

    globalThis.__krmMongoClientPromise = connectWithHardTimeout.catch((err) => {
      globalThis.__krmMongoClientPromise = undefined;
      globalThis.__krmMongoLastFailAt = Date.now();
      throw err;
    });
  }
  return globalThis.__krmMongoClientPromise;
}

export async function getCollections() {
  const uri = getConfiguredMongoUri();
  if (!uri) {
    return getLocalCollections();
  }

  const lastFail = globalThis.__krmMongoLastFailAt || 0;
  if (!globalThis.__krmMongoClientPromise && Date.now() - lastFail < MONGO_RETRY_COOLDOWN_MS) {
    return getLocalCollections();
  }

  try {
    const client = await getMongoClient();
    const db = client.db(getDbName());
    return {
      storageMode: 'mongodb',
      db,
      projects: db.collection('projects'),
      ventures: db.collection('ventures'),
      services: db.collection('services'),
      settings: db.collection('settings'),
      inquiries: db.collection('inquiries'),
      admins: db.collection('admins'),
    };
  } catch (err) {
    const reason = err instanceof Error ? err.message : String(err);
    console.warn(`[KRM Storage] MongoDB unavailable (${reason}). Falling back to local file storage.`);
    return getLocalCollections();
  }
}

export async function closeDb() {
  if (globalThis.__krmMongoClientPromise) {
    const client = await globalThis.__krmMongoClientPromise.catch(() => null);
    if (client) {
      await client.close().catch(() => {});
    }
    globalThis.__krmMongoClientPromise = undefined;
  }
}
