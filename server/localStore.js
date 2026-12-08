import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import {
  SEED_PROJECTS,
  SEED_SERVICES,
  SEED_SITE_SETTINGS,
  SEED_VENTURES,
} from './seedData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, 'data');
const PUBLIC_CONTENT_FILE = path.join(DATA_DIR, 'site-content.json');
const PRIVATE_STORE_FILE = path.join(DATA_DIR, 'private-store.json');

const TMP_PUBLIC_FILE = path.join(os.tmpdir(), 'krm-site-content.json');
const TMP_PRIVATE_FILE = path.join(os.tmpdir(), 'krm-private-store.json');

const PUBLIC_KEYS = new Set(['projects', 'ventures', 'services', 'settings']);

function cloneValue(val) {
  if (val === null || val === undefined) return val;
  return JSON.parse(JSON.stringify(val));
}

function generateHexId() {
  return crypto.randomBytes(12).toString('hex');
}

function safeReadJson(primaryPath, fallbackTmpPath) {
  for (const candidate of [fallbackTmpPath, primaryPath]) {
    try {
      if (candidate && fs.existsSync(candidate)) {
        // Prefer primaryPath unless primaryPath is missing or older in read-only env
      }
    } catch {
      // Ignore
    }
  }

  try {
    if (fs.existsSync(primaryPath)) {
      return JSON.parse(fs.readFileSync(primaryPath, 'utf8'));
    }
  } catch {
    // Ignore read error
  }

  try {
    if (fs.existsSync(fallbackTmpPath)) {
      return JSON.parse(fs.readFileSync(fallbackTmpPath, 'utf8'));
    }
  } catch {
    // Ignore read error
  }

  return null;
}

function safeWriteJson(primaryPath, fallbackTmpPath, data) {
  const serialized = JSON.stringify(data, null, 2);
  try {
    fs.mkdirSync(path.dirname(primaryPath), { recursive: true });
    fs.writeFileSync(primaryPath, serialized, 'utf8');
    return;
  } catch {
    // Read-only filesystem (e.g. serverless container): fall back to os.tmpdir()
  }

  try {
    fs.writeFileSync(fallbackTmpPath, serialized, 'utf8');
  } catch (err) {
    console.warn('[LocalStore] Could not persist JSON snapshot:', err?.message || err);
  }
}

function buildInitialPublicState() {
  const now = new Date().toISOString();
  return {
    projects: SEED_PROJECTS.map((item) => ({
      _id: generateHexId(),
      ...cloneValue(item),
      createdAt: now,
      updatedAt: now,
    })),
    ventures: SEED_VENTURES.map((item) => ({
      _id: generateHexId(),
      ...cloneValue(item),
      createdAt: now,
      updatedAt: now,
    })),
    services: SEED_SERVICES.map((item) => ({
      _id: generateHexId(),
      ...cloneValue(item),
      createdAt: now,
      updatedAt: now,
    })),
    settings: [
      {
        _id: generateHexId(),
        ...cloneValue(SEED_SITE_SETTINGS),
        createdAt: now,
        updatedAt: now,
      },
      {
        _id: generateHexId(),
        id: 'seed-state',
        initialized: true,
        updatedAt: now,
      },
    ],
  };
}

let memoryState = null;

function getStoreState() {
  if (memoryState) return memoryState;

  const loadedPublic = safeReadJson(PUBLIC_CONTENT_FILE, TMP_PUBLIC_FILE);
  const loadedPrivate = safeReadJson(PRIVATE_STORE_FILE, TMP_PRIVATE_FILE);

  const initialPublic = buildInitialPublicState();

  memoryState = {
    projects: Array.isArray(loadedPublic?.projects)
      ? loadedPublic.projects
      : initialPublic.projects,
    ventures: Array.isArray(loadedPublic?.ventures)
      ? loadedPublic.ventures
      : initialPublic.ventures,
    services: Array.isArray(loadedPublic?.services)
      ? loadedPublic.services
      : initialPublic.services,
    settings: Array.isArray(loadedPublic?.settings)
      ? loadedPublic.settings
      : initialPublic.settings,
    inquiries: Array.isArray(loadedPrivate?.inquiries) ? loadedPrivate.inquiries : [],
    admins: Array.isArray(loadedPrivate?.admins) ? loadedPrivate.admins : [],
  };

  if (!loadedPublic) {
    persistCollection('projects');
  }

  return memoryState;
}

function persistCollection(colName) {
  const state = getStoreState();
  if (PUBLIC_KEYS.has(colName)) {
    safeWriteJson(PUBLIC_CONTENT_FILE, TMP_PUBLIC_FILE, {
      projects: state.projects,
      ventures: state.ventures,
      services: state.services,
      settings: state.settings,
    });
  } else {
    safeWriteJson(PRIVATE_STORE_FILE, TMP_PRIVATE_FILE, {
      inquiries: state.inquiries,
      admins: state.admins,
    });
  }
}

function valuesEqual(a, b) {
  if (a === b) return true;
  if (a && b && (typeof a === 'object' || typeof b === 'object')) {
    return String(a) === String(b);
  }
  return false;
}

function matchesFilter(doc, filter) {
  if (!filter || Object.keys(filter).length === 0) return true;

  if (Array.isArray(filter.$or)) {
    return filter.$or.some((sub) => matchesFilter(doc, sub));
  }

  for (const [key, cond] of Object.entries(filter)) {
    const docVal = doc[key];

    if (cond && typeof cond === 'object' && !Array.isArray(cond) && cond.constructor === Object) {
      if ('$ne' in cond) {
        if (valuesEqual(docVal, cond.$ne)) return false;
        continue;
      }
    }

    if (Array.isArray(docVal) && !Array.isArray(cond)) {
      if (!docVal.some((item) => valuesEqual(item, cond))) return false;
      continue;
    }

    if (!valuesEqual(docVal, cond)) {
      return false;
    }
  }

  return true;
}

function setNestedPath(target, dottedKey, value, filterContext = {}) {
  if (!dottedKey.includes('.')) {
    target[dottedKey] = cloneValue(value);
    return;
  }

  const parts = dottedKey.split('.');
  if (parts.length === 2 && parts[1] === '$') {
    const arrKey = parts[0];
    if (Array.isArray(target[arrKey]) && filterContext[arrKey] !== undefined) {
      const idx = target[arrKey].findIndex((item) => valuesEqual(item, filterContext[arrKey]));
      if (idx !== -1) {
        target[arrKey][idx] = cloneValue(value);
      }
    }
    return;
  }

  let cur = target;
  for (let i = 0; i < parts.length - 1; i += 1) {
    const k = parts[i];
    if (!cur[k] || typeof cur[k] !== 'object') {
      cur[k] = {};
    }
    cur = cur[k];
  }
  cur[parts[parts.length - 1]] = cloneValue(value);
}

function applyUpdateOps(doc, update, isInsert = false, filterContext = {}) {
  if (update.$set && typeof update.$set === 'object') {
    for (const [k, v] of Object.entries(update.$set)) {
      setNestedPath(doc, k, v, filterContext);
    }
  }

  if (isInsert && update.$setOnInsert && typeof update.$setOnInsert === 'object') {
    for (const [k, v] of Object.entries(update.$setOnInsert)) {
      if (doc[k] === undefined || !(update.$set && k in update.$set)) {
        setNestedPath(doc, k, v, filterContext);
      }
    }
  }

  if (update.$unset && typeof update.$unset === 'object') {
    for (const k of Object.keys(update.$unset)) {
      delete doc[k];
    }
  }
}

class LocalCursor {
  constructor(items) {
    this._items = items;
    this._sortSpec = null;
    this._limitCount = null;
  }

  sort(spec) {
    this._sortSpec = spec;
    return this;
  }

  limit(n) {
    this._limitCount = n;
    return this;
  }

  async toArray() {
    let result = [...this._items];
    if (this._sortSpec) {
      const entries = Object.entries(this._sortSpec);
      result.sort((a, b) => {
        for (const [key, dir] of entries) {
          const av = a[key];
          const bv = b[key];
          if (av === bv) continue;
          if (av === undefined) return 1;
          if (bv === undefined) return -1;
          return (av > bv ? 1 : -1) * (dir >= 0 ? 1 : -1);
        }
        return 0;
      });
    }
    if (typeof this._limitCount === 'number') {
      result = result.slice(0, this._limitCount);
    }
    return result.map(cloneValue);
  }
}

class LocalCollection {
  constructor(name) {
    this.name = name;
  }

  _list() {
    return getStoreState()[this.name];
  }

  async createIndex() {
    return 'local_idx_ok';
  }

  async countDocuments(filter = {}) {
    return this._list().filter((doc) => matchesFilter(doc, filter)).length;
  }

  find(filter = {}) {
    const matched = this._list().filter((doc) => matchesFilter(doc, filter));
    return new LocalCursor(matched);
  }

  async findOne(filter = {}) {
    const found = this._list().find((doc) => matchesFilter(doc, filter));
    return found ? cloneValue(found) : null;
  }

  async insertOne(doc) {
    const list = this._list();
    const record = {
      _id: doc._id ? String(doc._id) : generateHexId(),
      ...cloneValue(doc),
    };
    list.push(record);
    persistCollection(this.name);
    return { insertedId: record._id };
  }

  async insertMany(docs) {
    const list = this._list();
    for (const d of docs) {
      list.push({
        _id: d._id ? String(d._id) : generateHexId(),
        ...cloneValue(d),
      });
    }
    persistCollection(this.name);
    return { insertedCount: docs.length };
  }

  async updateOne(filter, update, options = {}) {
    const list = this._list();
    const idx = list.findIndex((doc) => matchesFilter(doc, filter));

    if (idx !== -1) {
      applyUpdateOps(list[idx], update, false, filter);
      persistCollection(this.name);
      return { matchedCount: 1, modifiedCount: 1, upsertedCount: 0 };
    }

    if (options.upsert) {
      const seedDoc = { _id: generateHexId() };
      for (const [k, v] of Object.entries(filter || {})) {
        if (!k.startsWith('$') && (typeof v !== 'object' || v === null)) {
          seedDoc[k] = v;
        }
      }
      applyUpdateOps(seedDoc, update, true, filter);
      list.push(seedDoc);
      persistCollection(this.name);
      return { matchedCount: 0, modifiedCount: 0, upsertedCount: 1, upsertedId: seedDoc._id };
    }

    return { matchedCount: 0, modifiedCount: 0, upsertedCount: 0 };
  }

  async updateMany(filter, update) {
    const list = this._list();
    let count = 0;
    for (const doc of list) {
      if (matchesFilter(doc, filter)) {
        applyUpdateOps(doc, update, false, filter);
        count += 1;
      }
    }
    if (count > 0) {
      persistCollection(this.name);
    }
    return { matchedCount: count, modifiedCount: count };
  }

  async findOneAndUpdate(filter, update, options = {}) {
    const list = this._list();
    const idx = list.findIndex((doc) => matchesFilter(doc, filter));
    if (idx === -1) return null;

    const before = cloneValue(list[idx]);
    applyUpdateOps(list[idx], update, false, filter);
    persistCollection(this.name);

    return options.returnDocument === 'before' ? before : cloneValue(list[idx]);
  }

  async deleteOne(filter) {
    const list = this._list();
    const idx = list.findIndex((doc) => matchesFilter(doc, filter));
    if (idx === -1) return { deletedCount: 0 };
    list.splice(idx, 1);
    persistCollection(this.name);
    return { deletedCount: 1 };
  }
}

export function getLocalCollections() {
  getStoreState();
  return {
    storageMode: 'local-file',
    db: {
      databaseName: 'local-file-storage',
      async command() {
        return { ok: 1 };
      },
    },
    projects: new LocalCollection('projects'),
    ventures: new LocalCollection('ventures'),
    services: new LocalCollection('services'),
    settings: new LocalCollection('settings'),
    inquiries: new LocalCollection('inquiries'),
    admins: new LocalCollection('admins'),
  };
}
