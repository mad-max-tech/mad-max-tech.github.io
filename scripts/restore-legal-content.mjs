import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const LEGAL_DIR = path.resolve(__dirname, '../public/legal');
const SUPPORT_EMAIL = 'madmaxtech.support@gmail.com';
const STUDIO_NAME = 'MadMax Tech';

const SOURCES = [
  {
    slug: 'arrow-maze',
    name: 'Arrow Maze: Tap Arrow Puzzle',
    category: 'Puzzle Game',
    privacy: 'D:\\Android Apps\\yt game clone\\Arow Maze Puzzel\\docs\\privacy-policy.html',
    terms: 'D:\\Android Apps\\yt game clone\\Arow Maze Puzzel\\docs\\terms-and-conditions.html',
  },
  {
    slug: 'water-sort-puzzle',
    name: 'Water Sort Puzzle - Sort Color',
    category: 'Puzzle Game',
    privacy: 'D:\\Android Apps\\yt game clone\\ChromaPour 3D Water Sort\\docs\\privacy-policy.html',
    terms: 'D:\\Android Apps\\yt game clone\\ChromaPour 3D Water Sort\\docs\\terms-of-service.html',
  },
  {
    slug: 'trade-coach',
    name: 'Trade Coach - Market Simulator',
    category: 'Finance & Sim',
    privacy: 'D:\\Apps\\trace coach code\\trade_school_app\\trade-school-app\\legal\\privacy-policy.html',
    terms: 'D:\\Apps\\trace coach code\\trade_school_app\\trade-school-app\\legal\\terms-and-conditions.html',
  },
  {
    slug: 'surya-panchang',
    name: 'Surya Panchang: Hindu Calendar',
    category: 'Lifestyle',
    privacy: 'D:\\Android Apps\\yt game clone\\AstroGuru\\docs\\privacy-policy.html',
    terms: 'D:\\Android Apps\\yt game clone\\AstroGuru\\docs\\terms.html',
  },
  {
    slug: 'loopoff',
    name: 'LoopOff: Break Bad Habits',
    category: 'Productivity',
    privacy: 'D:\\Android Apps\\clone badd habbit app\\Break Bad habbit  tracker app\\HabitZero\\docs\\privacy.html',
    terms: 'D:\\Android Apps\\clone badd habbit app\\Break Bad habbit  tracker app\\HabitZero\\docs\\terms.html',
  },
  {
    slug: 'oneeiq',
    name: 'OneeIQ: Daily Brain Trainer',
    category: 'Brain Training Game',
    privacy: 'D:\\Android Apps\\yt game clone\\OneeIQ\\playstore-assets\\legal\\privacy-policy.html',
    terms: 'D:\\Android Apps\\yt game clone\\OneeIQ\\playstore-assets\\legal\\terms-and-conditions.html',
  },
  {
    slug: 'koradocs',
    name: 'KoraDocs: PDF & Document Scanner',
    category: 'Productivity & Tools',
    privacy: 'D:\\Android Apps\\yt game clone\\KoraDocs\\Koradocs-main\\playstore-assets\\legal\\privacy-policy.html',
    terms: 'D:\\Android Apps\\yt game clone\\KoraDocs\\Koradocs-main\\playstore-assets\\legal\\terms-and-conditions.html',
  },
  {
    slug: 'balance-the-impossible',
    name: 'Balance the Impossible',
    category: 'Arcade & Physics Game',
    privacy: 'D:\\Android Apps\\yt game clone\\Balance the Impossible\\docs\\privacy.html',
    terms: 'D:\\Android Apps\\yt game clone\\Balance the Impossible\\docs\\terms.html',
  },
  {
    slug: 'kitescan',
    name: 'KiteScan: PDF Scanner & OCR',
    category: 'Productivity & Tools',
    privacy: 'D:\\Android Apps\\yt game clone\\PDF Scanner App\\KiteScan\\docs\\privacy-policy.html',
    terms: 'D:\\Android Apps\\yt game clone\\PDF Scanner App\\KiteScan\\docs\\terms.html',
  },
  {
    slug: 'wood-screw',
    name: 'Wood Screw Puzzle',
    category: 'Puzzle Game',
    privacy: 'D:\\Android Apps\\yt game clone\\Wood Screw Game\\docs\\privacy-policy.html',
    terms: 'D:\\Android Apps\\yt game clone\\Wood Screw Game\\docs\\terms-of-service.html',
  },
];

function extractInnerContent(html) {
  // Strip <style>, <script>, <header>, <nav>, <footer> if present, and extract <body> inner HTML
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  let inner = bodyMatch ? bodyMatch[1] : html;
  inner = inner.replace(/<style[\s\S]*?<\/style>/gi, '');
  inner = inner.replace(/<script[\s\S]*?<\/script>/gi, '');
  // Standardize support emails to madmaxtech.support@gmail.com
  inner = inner.replace(/tradecoachsupport@gmail\.com/gi, SUPPORT_EMAIL);
  inner = inner.replace(/madhavendraawasthi2003@gmail\.com/gi, SUPPORT_EMAIL);
  return inner.trim();
}

function wrapInUnifiedUI(app, isPrivacy, bodyContent) {
  const docTitle = isPrivacy ? 'Privacy Policy' : 'Terms & Conditions';
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${app.name} — ${docTitle} | ${STUDIO_NAME}</title>
  <style>
    :root { color-scheme: light; }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background: #f7f8fc;
      color: #0f172a;
      line-height: 1.7;
      padding: 32px 16px 64px;
    }
    .wrap { max-width: 820px; margin: 0 auto; }
    .topbar {
      display: flex; align-items: center; justify-content: space-between;
      gap: 12px; margin-bottom: 24px; flex-wrap: wrap;
    }
    .brand {
      display: inline-flex; align-items: center; gap: 10px;
      text-decoration: none; color: #0f172a; font-weight: 600; font-size: 16px;
    }
    .brand img { height: 28px; border-radius: 6px; }
    .back {
      font-size: 13px; color: #1b2f7a; text-decoration: none;
      border: 1px solid #cbd5e1; background: #fff; padding: 6px 14px; border-radius: 999px;
    }
    .card {
      background: #ffffff; border: 1px solid #e2e8f0; border-radius: 20px;
      padding: 32px 28px; box-shadow: 0 4px 24px rgba(15, 23, 42, 0.04);
    }
    .meta { font-size: 13px; color: #64748b; margin: 0 0 6px; }
    .doc-title { font-size: 28px; line-height: 1.2; margin: 0 0 18px; letter-spacing: -0.02em; color: #0f172a; }
    .tabs { display: flex; gap: 8px; margin-bottom: 28px; flex-wrap: wrap; }
    .tab {
      font-size: 13px; padding: 6px 14px; border-radius: 999px; text-decoration: none;
      border: 1px solid #cbd5e1; color: #334155; background: #fff;
    }
    .tab.active { background: #1b2f7a; color: #fff; border-color: #1b2f7a; }
    .legal-body h1, .legal-body h2, .legal-body h3 { color: #0f172a; margin-top: 24px; margin-bottom: 8px; }
    .legal-body p, .legal-body li { color: #475569; font-size: 15px; }
    .legal-body a { color: #1b2f7a; }
    .footer { margin-top: 24px; font-size: 13px; color: #64748b; text-align: center; }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="topbar">
      <a class="brand" href="../../">
        <img src="../../madmax-logo.png" alt="${STUDIO_NAME}" />
        <span>${STUDIO_NAME}®</span>
      </a>
      <a class="back" href="../../">← Back to Portfolio</a>
    </div>
    <div class="card">
      <p class="meta">${STUDIO_NAME} · ${app.category}</p>
      <h1 class="doc-title">${app.name} — ${docTitle}</h1>
      <div class="tabs">
        <a class="tab ${isPrivacy ? 'active' : ''}" href="./privacy.html">Privacy Policy</a>
        <a class="tab ${!isPrivacy ? 'active' : ''}" href="./terms.html">Terms &amp; Conditions</a>
      </div>
      <div class="legal-body">
        ${bodyContent}
      </div>
    </div>
    <p class="footer">© 2026 ${STUDIO_NAME}. Support: <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a></p>
  </div>
</body>
</html>
`;
}

for (const app of SOURCES) {
  const dir = path.join(LEGAL_DIR, app.slug);
  fs.mkdirSync(dir, { recursive: true });
  if (app.privacy && fs.existsSync(app.privacy)) {
    const raw = fs.readFileSync(app.privacy, 'utf8');
    fs.writeFileSync(path.join(dir, 'privacy.html'), wrapInUnifiedUI(app, true, extractInnerContent(raw)), 'utf8');
    console.log(`Restored original privacy content + unified UI for ${app.slug}`);
  }
  if (app.terms && fs.existsSync(app.terms)) {
    const raw = fs.readFileSync(app.terms, 'utf8');
    fs.writeFileSync(path.join(dir, 'terms.html'), wrapInUnifiedUI(app, false, extractInnerContent(raw)), 'utf8');
    console.log(`Restored original terms content + unified UI for ${app.slug}`);
  }
}
