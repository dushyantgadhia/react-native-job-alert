import fs from "fs";

const FILE = "./sentJobs.json";
const EXPIRY_DAYS = 30;
const EXPIRY_MS = EXPIRY_DAYS * 24 * 60 * 60 * 1000;

function loadStore() {
  if (!fs.existsSync(FILE)) {
    fs.writeFileSync(FILE, JSON.stringify([]));
    return [];
  }
  return JSON.parse(fs.readFileSync(FILE));
}

function saveStore(data) {
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
}

function cleanupExpired(entries) {
  const now = Date.now();
  return entries.filter(e => now - e.timestamp < EXPIRY_MS);
}

export function dedupeJobs(jobs) {
  let store = loadStore();

  // 🔥 Auto cleanup old entries
  store = cleanupExpired(store);

  const fresh = jobs.filter(job => {
    const key = `${job.title}|${job.company}|${job.link}`;
    return !store.some(e => e.key === key);
  });

  // Save new entries
  fresh.forEach(job => {
    store.push({
      key: `${job.title}|${job.company}|${job.link}`,
      timestamp: Date.now()
    });
  });

  saveStore(store);
  return fresh;
}
