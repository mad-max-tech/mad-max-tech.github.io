import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const LEGAL_DIR = path.resolve(__dirname, '../public/legal');
const SUPPORT_EMAIL = 'madmaxtech.support@gmail.com';
const STUDIO_NAME = 'MadMax Tech';

const APPS = [
  {
    slug: 'arrow-maze',
    name: 'Arrow Maze: Tap Arrow Puzzle',
    category: 'Puzzle Game',
    summary:
      'Arrow Maze saves your level progress, streaks, and game settings locally on your device without requiring account registration.',
    permissions:
      'Optional internet access is used for Google Play Services updates, rewarded hints if enabled, and anonymized crash diagnostics.',
  },
  {
    slug: 'water-sort-puzzle',
    name: 'Water Sort Puzzle - Sort Color',
    category: 'Puzzle Game',
    summary:
      'Water Sort Puzzle stores your unlocked levels, custom tube themes, and audio preferences locally on your device.',
    permissions:
      'Network permissions may be used for Google Play Services, optional rewarded hints, and anonymous crash reporting.',
  },
  {
    slug: 'trade-coach',
    name: 'Trade Coach - Market Simulator',
    category: 'Finance & Sim',
    summary:
      'Trade Coach stores your simulated portfolio and lesson progress locally without collecting real brokerage credentials or financial account numbers.',
    permissions:
      'Internet access is used solely to load market simulation data, educational content, and app updates.',
  },
  {
    slug: 'surya-panchang',
    name: 'Surya Panchang: Hindu Calendar',
    category: 'Lifestyle',
    summary:
      'Surya Panchang computes astronomical sunrise, Tithi, and Muhurat timings for your selected city directly for your personal calendar reference.',
    permissions:
      'Optional Location permission is used only to calculate accurate local sunrise and Panchang times; you may also pick a city manually.',
  },
  {
    slug: 'loopoff',
    name: 'LoopOff: Break Bad Habits',
    category: 'Productivity',
    summary:
      'LoopOff keeps your personal habit logs, trigger notes, and milestone streaks completely private on your device. We never read or share your personal habits.',
    permissions:
      'Optional Notification permission is used exclusively to send the custom habit reminders you configure.',
  },
  {
    slug: 'oneeiq',
    name: 'OneeIQ: Daily Brain Trainer',
    category: 'Brain Training Game',
    summary:
      'OneeIQ runs offline-first and stores your daily cognitive training scores and progress locally on your device.',
    permissions:
      'No account sign-up is required. Optional internet access is used only for app updates and standard crash diagnostics.',
  },
];

function renderHtml(app, isPrivacy) {
  const title = isPrivacy ? 'Privacy Policy' : 'Terms & Conditions';
  const sections = isPrivacy
    ? [
        {
          h: '1. Overview',
          p: [
            `This Privacy Policy explains how ${STUDIO_NAME} ("we", "our", or "us") handles information when you use ${app.name}. We build privacy-first Android apps and collect only what is strictly necessary.`,
            app.summary,
          ],
        },
        {
          h: '2. Information & Local Storage',
          p: [
            `${app.name} stores your core preferences and progress locally on your device. We do not sell, rent, or trade your personal information to third parties.`,
            `If you contact us by email at ${SUPPORT_EMAIL}, we use your email address and message solely to respond and resolve your support request.`,
          ],
        },
        {
          h: '3. Device Permissions & Diagnostics',
          p: [
            app.permissions,
            `Google Play Services and anonymized crash diagnostics may collect limited technical device details (such as OS version and crash traces) solely to keep ${app.name} stable and secure.`,
          ],
        },
        {
          h: '4. Children’s Privacy',
          p: [
            `${app.name} does not knowingly collect personally identifiable information from children under 13 (or the applicable age of digital consent in your region). If you believe personal details were sent to us, please email ${SUPPORT_EMAIL} so we can delete them promptly.`,
          ],
        },
        {
          h: '5. Updates & Contact',
          p: [
            `We may update this Privacy Policy as ${app.name} introduces new features. For any privacy questions or data requests, contact ${STUDIO_NAME} at <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a>.`,
          ],
        },
      ]
    : [
        {
          h: '1. Acceptance of Terms',
          p: [
            `By downloading, installing, or using ${app.name}, you agree to be bound by these Terms and Conditions. If you do not agree, please uninstall and stop using the application.`,
          ],
        },
        {
          h: '2. License & Permitted Use',
          p: [
            `${STUDIO_NAME} grants you a personal, non-exclusive, non-transferable, revocable license to use ${app.name} on compatible Android devices in accordance with these terms and Google Play policies.`,
          ],
        },
        {
          h: '3. Intellectual Property',
          p: [
            `All designs, software code, graphics, trademarks, and branding in ${app.name} belong to ${STUDIO_NAME} or its licensors. You may not reverse-engineer, redistribute, or copy the app without written permission.`,
          ],
        },
        {
          h: '4. Disclaimer & Limitation of Liability',
          p: [
            `${app.name} is provided "as is" and "as available" without warranties of any kind. To the maximum extent permitted by law, ${STUDIO_NAME} is not liable for indirect, incidental, or consequential damages arising from use of the app.`,
          ],
        },
        {
          h: '5. Contact',
          p: [
            `Questions about these Terms & Conditions? Contact ${STUDIO_NAME} at <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a>.`,
          ],
        },
      ];

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${app.name} — ${title} | ${STUDIO_NAME}</title>
  <style>
    :root { color-scheme: light; }
    body {
      margin: 0;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background: #f7f8fc;
      color: #0f172a;
      line-height: 1.7;
      padding: 32px 16px 64px;
    }
    .wrap { max-width: 780px; margin: 0 auto; }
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
    h1 { font-size: 28px; line-height: 1.2; margin: 0 0 18px; letter-spacing: -0.02em; }
    .tabs { display: flex; gap: 8px; margin-bottom: 28px; flex-wrap: wrap; }
    .tab {
      font-size: 13px; padding: 6px 14px; border-radius: 999px; text-decoration: none;
      border: 1px solid #cbd5e1; color: #334155; background: #fff;
    }
    .tab.active { background: #1b2f7a; color: #fff; border-color: #1b2f7a; }
    h2 { font-size: 18px; margin: 26px 0 8px; color: #0f172a; }
    p { margin: 0 0 12px; color: #475569; font-size: 15px; }
    a { color: #1b2f7a; }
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
      <p class="meta">${STUDIO_NAME} · ${app.category} · Updated December 2026</p>
      <h1>${app.name} — ${title}</h1>
      <div class="tabs">
        <a class="tab ${isPrivacy ? 'active' : ''}" href="./privacy.html">Privacy Policy</a>
        <a class="tab ${!isPrivacy ? 'active' : ''}" href="./terms.html">Terms &amp; Conditions</a>
      </div>
      ${sections
        .map(
          (s) =>
            `<section><h2>${s.h}</h2>${s.p.map((para) => `<p>${para}</p>`).join('')}</section>`
        )
        .join('')}
    </div>
    <p class="footer">© 2026 ${STUDIO_NAME}. Support: <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a></p>
  </div>
</body>
</html>
`;
}

for (const app of APPS) {
  const dir = path.join(LEGAL_DIR, app.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'privacy.html'), renderHtml(app, true), 'utf8');
  fs.writeFileSync(path.join(dir, 'terms.html'), renderHtml(app, false), 'utf8');
}
console.log(`Generated unified Privacy Policy & Terms HTML for ${APPS.length} apps.`);
