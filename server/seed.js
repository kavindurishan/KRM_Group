import { closeDb, getCollections } from './db.js';
import { ensureAdminAccount } from './auth.js';
import {
  SEED_PROJECTS,
  SEED_SERVICES,
  SEED_SITE_SETTINGS,
  SEED_VENTURES,
} from './seedData.js';

async function runSeed() {
  const syncExisting = process.argv.includes('--sync') || process.argv.includes('--force');

  console.log('Connecting to MongoDB Atlas...');
  const { db, projects, ventures, services, settings, inquiries, admins } = await getCollections();
  await db.command({ ping: 1 });
  console.log(`Connected to database: "${db.databaseName}"`);

  await Promise.all([
    projects.createIndex({ id: 1 }, { unique: true }),
    projects.createIndex({ order: 1 }),
    ventures.createIndex({ id: 1 }, { unique: true }),
    ventures.createIndex({ order: 1 }),
    services.createIndex({ id: 1 }, { unique: true }),
    services.createIndex({ order: 1 }),
    settings.createIndex({ id: 1 }, { unique: true }),
    inquiries.createIndex({ createdAt: -1 }),
  ]);

  await ensureAdminAccount(admins);

  const now = new Date().toISOString();
  let upsertedProjects = 0;
  let upsertedVentures = 0;
  let upsertedServices = 0;

  for (const project of SEED_PROJECTS) {
    const update = syncExisting
      ? { $set: { ...project, updatedAt: now }, $setOnInsert: { createdAt: now } }
      : { $setOnInsert: { ...project, createdAt: now, updatedAt: now } };

    const res = await projects.updateOne({ id: project.id }, update, { upsert: true });
    if (res.upsertedCount > 0 || (syncExisting && res.modifiedCount > 0)) {
      upsertedProjects += 1;
    }
  }

  for (const venture of SEED_VENTURES) {
    const update = syncExisting
      ? { $set: { ...venture, updatedAt: now }, $setOnInsert: { createdAt: now } }
      : { $setOnInsert: { ...venture, createdAt: now, updatedAt: now } };

    const res = await ventures.updateOne({ id: venture.id }, update, { upsert: true });
    if (res.upsertedCount > 0 || (syncExisting && res.modifiedCount > 0)) {
      upsertedVentures += 1;
    }
  }

  for (const service of SEED_SERVICES) {
    const update = syncExisting
      ? { $set: { ...service, updatedAt: now }, $setOnInsert: { createdAt: now } }
      : { $setOnInsert: { ...service, createdAt: now, updatedAt: now } };

    const res = await services.updateOne({ id: service.id }, update, { upsert: true });
    if (res.upsertedCount > 0 || (syncExisting && res.modifiedCount > 0)) {
      upsertedServices += 1;
    }
  }

  const settingsUpdate = syncExisting
    ? { $set: { ...SEED_SITE_SETTINGS, updatedAt: now }, $setOnInsert: { createdAt: now } }
    : { $setOnInsert: { ...SEED_SITE_SETTINGS, createdAt: now, updatedAt: now } };
  await settings.updateOne({ id: 'site-config' }, settingsUpdate, { upsert: true });

  const [totalProjects, totalVentures, totalServices, totalInquiries, totalAdmins] =
    await Promise.all([
      projects.countDocuments(),
      ventures.countDocuments(),
      services.countDocuments(),
      inquiries.countDocuments(),
      admins.countDocuments(),
    ]);

  console.log('Seed completed successfully:');
  console.log(`  - Projects : ${totalProjects} total (${upsertedProjects} added/updated)`);
  console.log(`  - Ventures : ${totalVentures} total (${upsertedVentures} added/updated)`);
  console.log(`  - Services : ${totalServices} total (${upsertedServices} added/updated)`);
  console.log(`  - Inquiries: ${totalInquiries} total`);
  console.log(`  - Admins   : ${totalAdmins} configured`);
}

runSeed()
  .catch((err) => {
    console.error('MongoDB seed failed:', err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await closeDb();
  });
