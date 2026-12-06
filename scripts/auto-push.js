import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const WATCH_TARGETS = [
  'src',
  'public',
  'server',
  'api',
  'scripts',
  'index.html',
  'package.json',
  'vite.config.ts',
  'vercel.json',
  'README.md',
];

const DEBOUNCE_MS = 8000;

function runGit(args, extraEnv = {}) {
  return execFileSync('git', args, {
    cwd: ROOT_DIR,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
    env: { ...process.env, ...extraEnv },
  }).trim();
}

function formatTimestamp() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(
    now.getHours()
  )}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
}

export function syncAndPush(customMessage) {
  try {
    const status = runGit(['status', '--porcelain']);
    const branch = runGit(['rev-parse', '--abbrev-ref', 'HEAD']) || 'main';

    if (!status) {
      console.log(`[Auto-Push] Working tree clean. Ensuring '${branch}' is pushed to origin...`);
      execFileSync('git', ['push', '-u', 'origin', branch], {
        cwd: ROOT_DIR,
        stdio: 'inherit',
      });
      return;
    }

    console.log('[Auto-Push] Staging changes...');
    runGit(['add', '-A']);

    // Safety check: never stage .env
    const staged = runGit(['diff', '--cached', '--name-only']).split(/\r?\n/);
    if (staged.some((f) => f === '.env' || (f.startsWith('.env.') && f !== '.env.example'))) {
      runGit(['reset', 'HEAD', '.env']);
    }

    const message = customMessage || `chore: auto-sync KRM Group updates (${formatTimestamp()})`;
    console.log(`[Auto-Push] Committing: "${message}"`);
    runGit(['commit', '-m', message], { KRM_SKIP_HOOK_PUSH: '1' });

    console.log(`[Auto-Push] Pushing '${branch}' to GitHub...`);
    execFileSync('git', ['push', '-u', 'origin', branch], {
      cwd: ROOT_DIR,
      stdio: 'inherit',
    });
    console.log('[Auto-Push] Successfully pushed to GitHub!');
  } catch (err) {
    console.error('[Auto-Push] Error during Git sync:', err instanceof Error ? err.message : err);
    process.exitCode = 1;
  }
}

function startWatcher() {
  console.log('[Auto-Push Watcher] Watching project files for changes...');
  console.log(`[Auto-Push Watcher] Changes will auto-commit & push ${DEBOUNCE_MS / 1000}s after save.`);

  // Run an initial check on startup
  syncAndPush();

  let timer = null;
  let syncing = false;
  let pending = false;

  const scheduleSync = (_eventType, filename) => {
    if (filename && (filename.startsWith('.git') || filename.includes('node_modules') || filename === '.env')) {
      return;
    }
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      if (syncing) {
        pending = true;
        return;
      }
      syncing = true;
      try {
        const status = runGit(['status', '--porcelain']);
        if (status) {
          syncAndPush();
        }
      } finally {
        syncing = false;
        if (pending) {
          pending = false;
          scheduleSync('change', '');
        }
      }
    }, DEBOUNCE_MS);
  };

  for (const target of WATCH_TARGETS) {
    const fullPath = path.join(ROOT_DIR, target);
    if (!fs.existsSync(fullPath)) continue;
    const stat = fs.statSync(fullPath);
    fs.watch(fullPath, { recursive: stat.isDirectory() }, scheduleSync);
  }
}

const args = process.argv.slice(2);
if (args.includes('--watch') || args.includes('-w')) {
  startWatcher();
} else {
  const customMsg = args.filter((a) => !a.startsWith('-')).join(' ').trim();
  syncAndPush(customMsg || undefined);
}
