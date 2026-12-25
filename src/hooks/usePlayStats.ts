import { useEffect, useState } from 'react';

export interface AppDownloadStat {
  packageId: string;
  badge: string;
  minCount: number;
}

export interface PlayStatsPayload {
  updatedAt: string;
  goalDownloads: number;
  totalMinDownloads: number;
  perApp: Record<string, AppDownloadStat>;
}

const FALLBACK_STATS: PlayStatsPayload = {
  updatedAt: new Date().toISOString(),
  goalDownloads: 1_000_000,
  totalMinDownloads: 115,
  perApp: {
    'arrow-maze': { packageId: 'com.madmaxtech.arrowmaze', badge: '5+', minCount: 5 },
    'water-sort-puzzle': { packageId: 'com.madmaxtech.watersort', badge: '5+', minCount: 5 },
    'trade-coach': { packageId: 'com.tradecoach.simulator', badge: '100+', minCount: 100 },
    'surya-panchang': { packageId: 'com.madmaxtech.suryapanchang', badge: '5+', minCount: 5 },
    loopoff: { packageId: 'com.habitzero.app', badge: 'New', minCount: 0 },
    koradocs: { packageId: 'com.madmaxtech.koradocs', badge: 'New', minCount: 0 },
  },
};

export function formatDisplayBadge(badge?: string): string {
  if (!badge || badge === '0+') return 'New Launch';
  return `${badge} installs`;
}

export function usePlayStats(): PlayStatsPayload {
  const [stats, setStats] = useState<PlayStatsPayload>(FALLBACK_STATS);

  useEffect(() => {
    let active = true;
    fetch('./stats.json', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: PlayStatsPayload | null) => {
        if (active && data && typeof data.totalMinDownloads === 'number') {
          setStats(data);
        }
      })
      .catch(() => {
        // Keep clean fallback stats if offline
      });
    return () => {
      active = false;
    };
  }, []);

  return stats;
}
