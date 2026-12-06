import { closeDb, getCollections } from './db.js';
import { SEED_PROJECTS, SEED_VENTURES } from './seedData.js';

async function runSeed() {
  const syncExisting = process.argv.includes('--sync') || process.argv.includes('--force');

  console.log('Connecting to MongoDB Atlas...');
  const { db, projects, ventures, inquiries } = await getCollections();
  await db.command({ ping: 1 });
  console.log(`Connected to database: "${db.databaseName}"`);

  await Promise.all([
    projects.createIndex({ id: 1 }, { unique: true }),
    projects.createIndex({ order: 1 }),
    ventures.createIndex({ id: 1 }, { unique: true }),
    ventures.createIndex({ order: 1 }),
    inquiries.createIndex({ createdAt: -1 }),
  ]);

  const now = new Date().toISOString();
  let upsertedProjects = 0;
  let upsertedVentures = 0;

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

  const [totalProjects, totalVentures, totalInquiries] = await Promise.all([
    projects.countDocuments(),
    ventures.countDocuments(),
    inquiries.countDocuments(),
  ]);

  console.log('Seed completed successfully:');
  console.log(`  - Projects : ${totalProjects} total (${upsertedProjects} added/updated)`);
  console.log(`  - Ventures : ${totalVentures} total (${upsertedVentures} added/updated)`);
  console.log(`  - Inquiries: ${totalInquiries} total`);
}

runSeed()
  .catch((err) => {
    console.error('MongoDB seed failed:', err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await closeDb();
  });
