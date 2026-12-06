import 'dotenv/config';
import dns from 'node:dns';
import { MongoClient } from 'mongodb';

const DEFAULT_DB_NAME = 'krm_group';

/**
 * On Windows, Node's c-ares resolver can default to ['127.0.0.1'], causing
 * mongodb+srv:// SRV lookups to fail with querySrv ECONNREFUSED.
 * When only loopback resolvers are present, fall back to reliable public DNS.
 */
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

export function getMongoUri() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error(
      'Missing MONGODB_URI environment variable. Add it to your .env file or hosting provider settings.'
    );
  }
  if (uri.includes('<db_username>') || uri.includes('<db_password>')) {
    throw new Error(
      'MONGODB_URI still contains <db_username> or <db_password> placeholders. Replace them with real credentials.'
    );
  }
  return uri;
}

export function getDbName() {
  return process.env.MONGODB_DB_NAME || DEFAULT_DB_NAME;
}

async function createConnectedClient(uri) {
  ensureWorkingSrvDns(false);
  const client = new MongoClient(uri, {
    serverSelectionTimeoutMS: 10000,
    connectTimeoutMS: 10000,
  });

  try {
    return await client.connect();
  } catch (err) {
    await client.close().catch(() => {});
    if (err && typeof err === 'object' && err.syscall === 'querySrv') {
      ensureWorkingSrvDns(true);
      const retryClient = new MongoClient(uri, {
        serverSelectionTimeoutMS: 10000,
        connectTimeoutMS: 10000,
      });
      return retryClient.connect();
    }
    throw err;
  }
}

/**
 * Reuse a single MongoClient promise across hot-reloads and serverless invocations.
 */
export async function getMongoClient() {
  if (!globalThis.__krmMongoClientPromise) {
    const uri = getMongoUri();
    globalThis.__krmMongoClientPromise = createConnectedClient(uri).catch((err) => {
      globalThis.__krmMongoClientPromise = undefined;
      throw err;
    });
  }
  return globalThis.__krmMongoClientPromise;
}

export async function getDb() {
  const client = await getMongoClient();
  return client.db(getDbName());
}

export async function getCollections() {
  const db = await getDb();
  return {
    db,
    projects: db.collection('projects'),
    ventures: db.collection('ventures'),
    inquiries: db.collection('inquiries'),
  };
}

export async function closeDb() {
  if (globalThis.__krmMongoClientPromise) {
    const client = await globalThis.__krmMongoClientPromise;
    await client.close();
    globalThis.__krmMongoClientPromise = undefined;
  }
}
