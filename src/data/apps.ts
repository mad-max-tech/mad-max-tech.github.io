export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

export type ParticleShapeKey = 'arrow' | 'water' | 'chart' | 'sun' | 'loop' | 'spark';

export interface AppItem {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  category: string;
  platforms: string[];
  version: string;
  tagline: string;
  description: string;
  highlights: string[];
  gradient: [string, string];
  particleColors: [string, string, string];
  iconKey: ParticleShapeKey;
  iconSrc?: string;
  bannerSrc?: string;
  screenshots: string[];
  playStoreUrl: string;
  staticPrivacyPath?: string;
  staticTermsPath?: string;
  lastUpdated: string;
  privacyPolicy: LegalSection[];
  termsAndConditions: LegalSection[];
}

export const STUDIO = {
  name: 'MadMax Tech',
  email: 'madmaxtech.support@gmail.com',
  developerUrl: 'https://play.google.com/store/apps/developer?id=MadMax+Tech&hl=en_IN',
  githubHandle: 'mad-max-tech',
  repoName: 'mad-max-tech.github.io',
  /** Update this single value anytime you want to show a new download milestone! */
  downloadsMilestone: 'Live on Google Play',
  year: 2026,
};

function createPrivacySections(
  appName: string,
  dataSummary: string,
  permissions: string
): LegalSection[] {
  return [
    {
      heading: '1. Overview',
      paragraphs: [
        `This Privacy Policy explains how ${STUDIO.name} ("we", "our", or "us") collects, uses, and protects information when you use ${appName}.`,
        dataSummary,
      ],
    },
    {
      heading: '2. Device Permissions & Services',
      paragraphs: [
        permissions,
        `Google Play Services and anonymized crash diagnostics may collect limited technical device information solely to keep ${appName} stable and secure.`,
      ],
    },
    {
      heading: '3. Contact',
      paragraphs: [
        `For privacy questions or data inquiries, contact ${STUDIO.name} at ${STUDIO.email}.`,
      ],
    },
  ];
}

function createTermsSections(appName: string): LegalSection[] {
  return [
    {
      heading: '1. Acceptance of Terms',
      paragraphs: [
        `By downloading, installing, or using ${appName}, you agree to these Terms and Conditions.`,
      ],
    },
    {
      heading: '2. License & Contact',
      paragraphs: [
        `${STUDIO.name} grants you a personal, non-exclusive, non-transferable license to use ${appName} on compatible devices. Questions? Email ${STUDIO.email}.`,
      ],
    },
  ];
}

/**
 * Single source of truth for all MadMax Tech apps.
 * Add any future app here — the portfolio grid, Quick Preview + QR modal,
 * isometric studio portal, morphing particle icon, legal directory, and
 * Privacy Policy & Terms pages update automatically.
 */
export const APPS: AppItem[] = [
  {
    id: 'arrow-maze',
    slug: 'arrow-maze',
    name: 'Arrow Maze: Tap Arrow Puzzle',
    shortName: 'Arrow Maze',
    category: 'Puzzle Game',
    platforms: ['Android'],
    version: '1.4.0',
    tagline: 'Tap unblocked arrows to clear clever spatial mazes.',
    description:
      'A crisp minimalist logic puzzle game where every directional tap unlocks paths, clears tight grids, and rewards sharp spatial thinking.',
    highlights: [
      'Clean tap-to-clear arrow mechanics',
      'Animals, shapes & handcrafted maze grids',
      'Helpful hints & smooth offline play',
    ],
    gradient: ['#6366f1', '#38bdf8'],
    particleColors: ['#818cf8', '#38bdf8', '#ffffff'],
    iconKey: 'arrow',
    iconSrc: './apps/arrow-maze/icon.png',
    bannerSrc: './apps/arrow-maze/banner.png',
    screenshots: [
      './apps/arrow-maze/shot-1.png',
      './apps/arrow-maze/shot-2.png',
      './apps/arrow-maze/shot-3.png',
    ],
    playStoreUrl:
      'https://play.google.com/store/apps/details?id=com.madmaxtech.arrowmaze&pcampaignid=web_share',
    staticPrivacyPath: './legal/arrow-maze/privacy.html',
    staticTermsPath: './legal/arrow-maze/terms.html',
    lastUpdated: 'December 2026',
    privacyPolicy: createPrivacySections(
      'Arrow Maze: Tap Arrow Puzzle',
      'Arrow Maze saves your level progress and game settings locally on your device.',
      'Optional internet access is used for store updates and standard diagnostics.'
    ),
    termsAndConditions: createTermsSections('Arrow Maze: Tap Arrow Puzzle'),
  },
  {
    id: 'water-sort-puzzle',
    slug: 'water-sort-puzzle',
    name: 'Water Sort Puzzle - Sort Color',
    shortName: 'Water Sort',
    category: 'Puzzle Game',
    platforms: ['Android'],
    version: '2.1.0',
    tagline: 'Pour, match, and unwind with vibrant 3D liquid puzzles.',
    description:
      'A satisfying 3D color-sorting puzzle game built around smooth liquid pours, unlockable custom tubes, daily challenges, and hundreds of relaxing levels.',
    highlights: [
      'Smooth 3D glass tubes & fluid pour physics',
      'Unlockable themes, tubes & daily challenges',
      'Play at your own pace with zero stress',
    ],
    gradient: ['#0ea5e9', '#34d399'],
    particleColors: ['#38bdf8', '#34d399', '#e0f2fe'],
    iconKey: 'water',
    iconSrc: './apps/water-sort-puzzle/icon.png',
    bannerSrc: './apps/water-sort-puzzle/banner.png',
    screenshots: [
      './apps/water-sort-puzzle/shot-1.png',
      './apps/water-sort-puzzle/shot-2.png',
      './apps/water-sort-puzzle/shot-3.png',
    ],
    playStoreUrl:
      'https://play.google.com/store/apps/details?id=com.madmaxtech.watersort&pcampaignid=web_share',
    staticPrivacyPath: './legal/water-sort-puzzle/privacy.html',
    staticTermsPath: './legal/water-sort-puzzle/terms.html',
    lastUpdated: 'December 2026',
    privacyPolicy: createPrivacySections(
      'Water Sort Puzzle - Sort Color',
      'Water Sort Puzzle stores your unlocked levels, themes, and audio preferences locally on your device.',
      'Network permissions may be used for Google Play Services and anonymous crash reporting.'
    ),
    termsAndConditions: createTermsSections('Water Sort Puzzle - Sort Color'),
  },
  {
    id: 'trade-coach',
    slug: 'trade-coach',
    name: 'Trade Coach - Market Simulator',
    shortName: 'Trade Coach',
    category: 'Finance & Sim',
    platforms: ['Android'],
    version: '1.9.0',
    tagline: 'Practice market charts & strategies with zero real-money risk.',
    description:
      'An educational trading simulator with interactive market dashboards, guided trading school lessons, pattern scanning, and virtual portfolio practice.',
    highlights: [
      'Risk-free virtual market trading simulator',
      'Interactive trading school & bite-sized lessons',
      'Real-time practice dashboards & pattern tools',
    ],
    gradient: ['#10b981', '#facc15'],
    particleColors: ['#34d399', '#facc15', '#ecfdf5'],
    iconKey: 'chart',
    iconSrc: './apps/trade-coach/icon.png',
    screenshots: [
      './apps/trade-coach/shot-1.png',
      './apps/trade-coach/shot-2.png',
      './apps/trade-coach/shot-3.png',
    ],
    playStoreUrl:
      'https://play.google.com/store/apps/details?id=com.tradecoach.simulator&pcampaignid=web_share',
    staticPrivacyPath: './legal/trade-coach/privacy.html',
    staticTermsPath: './legal/trade-coach/terms.html',
    lastUpdated: 'December 2026',
    privacyPolicy: createPrivacySections(
      'Trade Coach - Market Simulator',
      'Trade Coach stores simulated portfolio progress without collecting real brokerage credentials.',
      'Internet access is used to load market simulation data and app updates.'
    ),
    termsAndConditions: createTermsSections('Trade Coach - Market Simulator'),
  },
  {
    id: 'surya-panchang',
    slug: 'surya-panchang',
    name: 'Surya Panchang: Hindu Calendar',
    shortName: 'Surya Panchang',
    category: 'Lifestyle',
    platforms: ['Android'],
    version: '2.3.0',
    tagline: 'Daily Vedic Panchang, Kundali, Muhurat & sunrise-synced clocks.',
    description:
      'A comprehensive Vedic calendar companion with daily Tithi, Muhurat timings, Kundali charts, matchmaking, sunrise-synced Ghati/Pal clocks, and a Vedic compass.',
    highlights: [
      'Daily Panchang, Tithi, Nakshatra & Muhurat',
      'Kundali charts, matchmaking & multi-language UI',
      'Sunrise-synced Hindu clock & Sankalp compass',
    ],
    gradient: ['#f97316', '#f43f5e'],
    particleColors: ['#fb923c', '#fde047', '#fff7ed'],
    iconKey: 'sun',
    iconSrc: './apps/surya-panchang/icon.png',
    bannerSrc: './apps/surya-panchang/banner.png',
    screenshots: [
      './apps/surya-panchang/shot-1.jpg',
      './apps/surya-panchang/shot-2.jpg',
      './apps/surya-panchang/shot-3.jpg',
    ],
    playStoreUrl:
      'https://play.google.com/store/apps/details?id=com.madmaxtech.suryapanchang&pcampaignid=web_share',
    staticPrivacyPath: './legal/surya-panchang/privacy.html',
    staticTermsPath: './legal/surya-panchang/terms.html',
    lastUpdated: 'December 2026',
    privacyPolicy: createPrivacySections(
      'Surya Panchang: Hindu Calendar',
      'Surya Panchang computes astronomical sunrise, Tithi, and Muhurat timings for your selected city.',
      'Optional Location permission calculates accurate local sunrise and Panchang times.'
    ),
    termsAndConditions: createTermsSections('Surya Panchang: Hindu Calendar'),
  },
  {
    id: 'loopoff',
    slug: 'loopoff',
    name: 'LoopOff: Break Bad Habits',
    shortName: 'LoopOff',
    category: 'Productivity',
    platforms: ['Android'],
    version: '1.6.0',
    tagline: 'Break unwanted loops, reclaim value, and celebrate streaks.',
    description:
      'A private self-improvement tracker built to help you spot habit triggers, calculate time and money reclaimed, and celebrate milestone streaks on-device.',
    highlights: [
      'Private on-device streak & value reclaimed tracker',
      'Trigger analytics & shareable milestone cards',
      'Calm daily check-ins with zero account required',
    ],
    gradient: ['#a855f7', '#ec4899'],
    particleColors: ['#c084fc', '#f472b6', '#faf5ff'],
    iconKey: 'loop',
    iconSrc: './apps/loopoff/icon.png',
    bannerSrc: './apps/loopoff/banner.png',
    screenshots: [
      './apps/loopoff/shot-1.png',
      './apps/loopoff/shot-2.png',
      './apps/loopoff/shot-3.png',
    ],
    playStoreUrl:
      'https://play.google.com/store/apps/details?id=com.habitzero.app&pcampaignid=web_share',
    staticPrivacyPath: './legal/loopoff/privacy.html',
    staticTermsPath: './legal/loopoff/terms.html',
    lastUpdated: 'December 2026',
    privacyPolicy: createPrivacySections(
      'LoopOff: Break Bad Habits',
      'LoopOff keeps your personal habit logs, trigger notes, and milestone streaks private on your device.',
      'Optional Notification permission delivers custom habit reminders you configure.'
    ),
    termsAndConditions: createTermsSections('LoopOff: Break Bad Habits'),
  },
  {
    id: 'koradocs',
    slug: 'koradocs',
    name: 'KoraDocs: PDF & Document Scanner',
    shortName: 'KoraDocs',
    category: 'Productivity & Tools',
    platforms: ['Android'],
    version: '1.0.0',
    tagline: 'Fast mobile PDF & document scanner built for everyday clarity.',
    description:
      'Clean mobile document & PDF scanner built for fast everyday scanning, organizing, and sharing with privacy-first local handling.',
    highlights: [
      'Fast mobile PDF scanning',
      'Clean document organization',
      'Privacy-first local handling',
    ],
    gradient: ['#dc2626', '#f97316'],
    particleColors: ['#f87171', '#fb923c', '#ffffff'],
    iconKey: 'spark',
    iconSrc: './apps/koradocs/icon.png',
    screenshots: [],
    playStoreUrl:
      'https://play.google.com/store/apps/details?id=com.madmaxtech.koradocs&pcampaignid=web_share',
    staticPrivacyPath: './legal/koradocs/privacy.html',
    staticTermsPath: './legal/koradocs/terms.html',
    lastUpdated: 'December 2026',
    privacyPolicy: createPrivacySections(
      'KoraDocs: PDF & Document Scanner',
      'KoraDocs processes and organizes your scanned documents locally on your device.',
      'Optional Camera and Storage permissions are used only to scan and save your PDF documents.'
    ),
    termsAndConditions: createTermsSections('KoraDocs: PDF & Document Scanner'),
  },
];

export interface UpcomingApp {
  id: string;
  slug: string;
  name: string;
  category: string;
  status: string;
  description: string;
  highlights: string[];
  gradient: [string, string];
  iconKey: ParticleShapeKey;
  iconSrc?: string;
  staticPrivacyPath?: string;
}

/** Apps currently in final launch prep — move into APPS once live on Google Play */
export const UPCOMING_APPS: UpcomingApp[] = [
  {
    id: 'kitescan',
    slug: 'kitescan',
    name: 'KiteScan: PDF Scanner & OCR',
    category: 'Productivity & Tools',
    status: 'Ready to Ship',
    description:
      'Fast native Android document scanner with edge detection, crisp PDF export, and on-device OCR text extraction built with Material 3.',
    highlights: ['Instant camera-to-PDF scans', 'Smart on-device OCR text copy', 'Clean native Material 3 UI'],
    gradient: ['#2563eb', '#06b6d4'],
    iconKey: 'spark',
    staticPrivacyPath: './legal/kitescan/privacy.html',
  },
  {
    id: 'oneeiq',
    slug: 'oneeiq',
    name: 'OneeIQ: Daily Brain Trainer',
    category: 'Brain Training Game',
    status: 'Ready to Ship',
    description:
      'Offline-first daily cognitive and sensory training game featuring 40 procedural mini-games across memory, focus, speed, visual perception, and logic.',
    highlights: ['40 procedural brain mini-games', 'Memory, focus, speed & logic drills', '100% offline-first experience'],
    gradient: ['#7c3aed', '#f43f5e'],
    iconKey: 'spark',
    iconSrc: './apps/oneeiq/icon.png',
    staticPrivacyPath: './legal/oneeiq/privacy.html',
  },
  {
    id: 'balance-the-impossible',
    slug: 'balance-the-impossible',
    name: 'Balance the Impossible',
    category: 'Arcade & Physics Game',
    status: 'Ready to Ship',
    description:
      'Precision physics-balancing arcade game built to test your focus, timing, and steady hand.',
    highlights: ['Physics-based balance challenges', 'Quick retry arcade flow', 'Offline play anytime'],
    gradient: ['#f59e0b', '#ef4444'],
    iconKey: 'spark',
    iconSrc: './apps/balance-the-impossible/icon.png',
    staticPrivacyPath: './legal/balance-the-impossible/privacy.html',
  },
  {
    id: 'wood-screw',
    slug: 'wood-screw',
    name: 'Wood Screw Puzzle',
    category: 'Puzzle Game',
    status: 'Ready to Ship',
    description:
      'Tactile wooden nut-and-bolt logic puzzle game with satisfying unscrewing physics and clever board layouts.',
    highlights: ['Tactile wood & screw physics', 'Brain-teasing board levels', 'Smooth offline play'],
    gradient: ['#d97706', '#92400e'],
    iconKey: 'spark',
    iconSrc: './apps/wood-screw/icon.png',
    staticPrivacyPath: './legal/wood-screw/privacy.html',
  },
];

export function formatAppNumber(index: number): string {
  return String(index + 1).padStart(2, '0');
}

export function getAppBySlug(slug: string): AppItem | undefined {
  return APPS.find((app) => app.slug === slug);
}

export function buildLegalHash(slug: string, doc: 'privacy' | 'terms'): string {
  return `#/apps/${slug}/${doc}`;
}

/**
 * Returns the permanent standalone static HTML URL for Google Play Console
 * (e.g., https://username.github.io/legal/arrow-maze/privacy.html) when available,
 * falling back to the hash route for newly added template apps.
 */
export function buildShareableLegalUrl(slug: string, doc: 'privacy' | 'terms'): string {
  const app = getAppBySlug(slug);
  const staticPath = doc === 'privacy' ? app?.staticPrivacyPath : app?.staticTermsPath;

  if (typeof window === 'undefined') {
    if (staticPath) {
      return `https://${STUDIO.githubHandle}.github.io/${staticPath.replace(/^\.\//, '')}`;
    }
    return `https://${STUDIO.githubHandle}.github.io/${buildLegalHash(slug, doc)}`;
  }

  if (staticPath) {
    return new URL(staticPath, window.location.href).toString();
  }
  const base = `${window.location.origin}${window.location.pathname}`;
  return `${base}${buildLegalHash(slug, doc)}`;
}
