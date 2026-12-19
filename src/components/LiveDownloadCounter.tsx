import { useEffect, useState } from 'react';
import { APPS } from '../data/apps';
import type { PlayStatsPayload } from '../hooks/usePlayStats';

interface LiveDownloadCounterProps {
  stats: PlayStatsPayload;
  variant?: 'hero' | 'light';
}

export function LiveDownloadCounter({ stats, variant = 'hero' }: LiveDownloadCounterProps) {
  const [displayCount, setDisplayCount] = useState(0);
  const [expanded, setExpanded] = useState(false);

  // Smooth rolling count-up animation whenever total changes
  useEffect(() => {
    const target = stats.totalMinDownloads;
    const duration = 900;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayCount(Math.round(target * eased));
      if (progress < 1) {
        raf = window.requestAnimationFrame(tick);
      }
    };

    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [stats.totalMinDownloads]);

  const goal = stats.goalDownloads || 1_000_000;
  const pct = Math.max(0.6, Math.min(100, (stats.totalMinDownloads / goal) * 100));
  const formattedCount = `${displayCount.toLocaleString()}+`;

  if (variant === 'light') {
    return (
      <div className="inline-flex flex-wrap items-center gap-2.5">
        <span className="inline-flex items-center gap-2 text-[12px] text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-full px-3 py-1 font-medium">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="tabular-nums font-semibold">{formattedCount}</span>
          <span>Live Play Downloads</span>
        </span>
      </div>
    );
  }

  return (
    <div className="relative inline-block mb-5">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setExpanded((prev) => !prev);
        }}
        className="inline-flex items-center gap-3 rounded-2xl border border-white/25 bg-white/12 backdrop-blur-md px-4 py-2 text-left text-white hover:bg-white/18 transition-colors cursor-pointer"
      >
        <span className="relative flex h-2.5 w-2.5 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-80" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
        </span>

        <div className="flex items-baseline gap-2">
          <span className="text-[18px] sm:text-[20px] font-semibold tabular-nums tracking-tight leading-none">
            {formattedCount}
          </span>
          <span className="text-[12px] text-white/80">Google Play Downloads</span>
        </div>

        <span className="hidden sm:inline-block h-4 w-[1px] bg-white/25" aria-hidden="true" />

        <div className="hidden sm:flex items-center gap-2">
          <span className="text-[11px] text-white/75">Road to 1M</span>
          <div className="w-16 h-1.5 rounded-full bg-white/20 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-300 to-sky-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </button>

      {expanded && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="animate-screen-enter absolute left-0 mt-2 z-30 w-72 rounded-2xl border border-white/25 bg-[#121e54]/95 backdrop-blur-xl p-4 text-white shadow-2xl"
        >
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-[11px] uppercase tracking-[0.16em] text-sky-300 font-medium">
              Live Store Breakdown
            </span>
            <span className="text-[11px] text-white/60">{APPS.length} Apps</span>
          </div>
          <div className="space-y-1.5 text-[12.5px]">
            {APPS.map((app) => {
              const stat = stats.perApp[app.slug];
              const badge = stat?.badge && stat.badge !== '0+' ? stat.badge : 'New';
              return (
                <div key={app.id} className="flex items-center justify-between gap-2">
                  <span className="text-white/85 truncate">{app.shortName}</span>
                  <span className="tabular-nums font-medium text-emerald-300 shrink-0">
                    {badge}
                  </span>
                </div>
              );
            })}
          </div>
          <p className="mt-3 pt-2.5 border-t border-white/15 text-[11px] text-white/60 leading-snug">
            Auto-synced from Google Play public install tiers. Founder reveal unlocks at 1,000,000!
          </p>
        </div>
      )}
    </div>
  );
}
