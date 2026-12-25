import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_PATH = path.resolve(__dirname, '../public/stats.json');

const APPS = [
  { slug: 'arrow-maze', packageId: 'com.madmaxtech.arrowmaze' },
  { slug: 'water-sort-puzzle', packageId: 'com.madmaxtech.watersort' },
  { slug: 'trade-coach', packageId: 'com.tradecoach.simulator' },
  { slug: 'surya-panchang', packageId: 'com.madmaxtech.suryapanchang' },
  { slug: 'loopoff', packageId: 'com.habitzero.app' },
  { slug: 'koradocs', packageId: 'com.madmaxtech.koradocs' },
];

function parseDownloadsToNumber(label) {
  if (!label) return 0;
  const clean = label.replace(/[,+\s]/g, '').toUpperCase();
  const match = clean.match(/^(\d+(?:\.\d+)?)([KMB])?$/);
  if (!match) return 0;
  const base = parseFloat(match[1]);
  const unit = match[2];
  if (unit === 'B') return Math.round(base * 1_000_000_000);
  if (unit === 'M') return Math.round(base * 1_000_000);
  if (unit === 'K') return Math.round(base * 1_000);
  return Math.round(base);
}

async function fetchAppInstalls(packageId) {
  const url = `https://play.google.com/store/apps/details?id=${packageId}&hl=en&gl=US`;
  const res = await fetch(url, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
    },
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  const html = await res.text();

  // Extract public Google Play download tier badge (e.g., "1K+", "100+", "500+", "10K+")
  const downloadsBlock = html.match(
    />(\d+(?:\.\d+)?[KMB]?\+)<\/div>\s*<div[^>]*>Downloads</i
  );
  if (downloadsBlock) {
    return {
      badge: downloadsBlock[1],
      minCount: parseDownloadsToNumber(downloadsBlock[1]),
    };
  }

  // Secondary pattern inside embedded Play Store JSON payload
  const jsonTier = html.match(/"(\d{1,3}(?:,\d{3})*\+)"/);
  if (jsonTier) {
    return {
      badge: jsonTier[1],
      minCount: parseDownloadsToNumber(jsonTier[1]),
    };
  }

  return { badge: null, minCount: 0 };
}

async function main() {
  const perApp = {};
  let totalMinDownloads = 0;

  for (const app of APPS) {
    try {
      const info = await fetchAppInstalls(app.packageId);
      perApp[app.slug] = {
        packageId: app.packageId,
        badge: info.badge ?? 'Live',
        minCount: info.minCount,
      };
      totalMinDownloads += info.minCount;
      console.log(`${app.slug}: ${info.badge ?? 'Live'} (${info.minCount})`);
    } catch (err) {
      console.warn(`Could not fetch ${app.slug}: ${err.message}`);
      perApp[app.slug] = {
        packageId: app.packageId,
        badge: 'Live',
        minCount: 0,
      };
    }
  }

  const payload = {
    updatedAt: new Date().toISOString(),
    goalDownloads: 1_000_000,
    totalMinDownloads,
    perApp,
  };

  fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
  fs.writeFileSync(OUT_PATH, JSON.stringify(payload, null, 2) + '\n', 'utf8');
  console.log(`Wrote ${OUT_PATH} (totalMinDownloads=${totalMinDownloads})`);
}

main();
