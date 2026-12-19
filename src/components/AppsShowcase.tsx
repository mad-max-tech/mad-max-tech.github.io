import { useState } from 'react';
import {
  APPS,
  UPCOMING_APPS,
  buildLegalHash,
  buildShareableLegalUrl,
  formatAppNumber,
  type AppItem,
} from '../data/apps';
import { formatDisplayBadge, type PlayStatsPayload } from '../hooks/usePlayStats';
import { AppIcon } from './AppIcon';
import { LiveDownloadCounter } from './LiveDownloadCounter';

interface AppsShowcaseProps {
  stats: PlayStatsPayload;
  onOpenLegal: (hash: string) => void;
  onPreviewApp: (app: AppItem) => void;
  onOpenFeedback: (appName?: string) => void;
}

export function AppsShowcase({
  stats,
  onOpenLegal,
  onPreviewApp,
  onOpenFeedback,
}: AppsShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = ['All', ...Array.from(new Set(APPS.map((a) => a.category)))];
  const visibleApps =
    selectedCategory === 'All' ? APPS : APPS.filter((a) => a.category === selectedCategory);

  const copyPrivacyUrl = async (app: AppItem) => {
    const url = buildShareableLegalUrl(app.slug, 'privacy');
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = url;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedId(app.id);
    window.setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <section
      id="apps"
      className="relative z-[2] px-5 sm:px-8 md:px-10 py-24 sm:py-32 bg-[#f7f8fc] border-t border-slate-200/80"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 mb-3">
              <span className="text-[12px] uppercase tracking-[0.18em] text-indigo-700 bg-indigo-50 border border-indigo-100 rounded-full px-3 py-1 font-medium">
                {APPS.length} Published Apps
              </span>
              <LiveDownloadCounter stats={stats} variant="light" />
              <button
                type="button"
                onClick={() => onOpenFeedback()}
                className="text-[12px] text-slate-700 bg-white border border-slate-200 hover:border-indigo-400 hover:text-indigo-700 rounded-full px-3 py-1 font-medium transition-colors cursor-pointer"
              >
                Report Bug / Suggest Idea
              </button>
            </div>
            <h2
              className="text-[32px] sm:text-[46px] leading-[1.08] tracking-tight text-slate-900 font-medium"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Apps &amp; games, one growing home.
            </h2>
          </div>

          {/* Category filter pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full text-[13px] sm:text-[14px] px-4 py-1.5 border transition-colors duration-200 cursor-pointer ${
                    active
                      ? 'bg-[#1b2f7a] text-white border-[#1b2f7a] shadow-xs'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-400 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Scalable App Grid with Play Store Feature Banners */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleApps.map((app) => {
            const globalIndex = APPS.findIndex((item) => item.id === app.id);
            return (
              <article
                key={app.id}
                className="group rounded-2xl border border-slate-200/90 bg-white shadow-xs hover:shadow-xl hover:border-indigo-200 transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* 1024x500 Play Store Feature Banner */}
                  <button
                    type="button"
                    onClick={() => onPreviewApp(app)}
                    className="relative block w-full aspect-[1024/500] overflow-hidden cursor-pointer bg-slate-100"
                    aria-label={`Open quick preview for ${app.name}`}
                  >
                    {app.bannerSrc ? (
                      <img
                        src={app.bannerSrc}
                        alt={`${app.name} feature graphic`}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div
                        className="w-full h-full flex items-center justify-center relative"
                        style={{
                          background: `linear-gradient(135deg, ${app.gradient[0]} 0%, ${app.gradient[1]} 100%)`,
                        }}
                      >
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(255,255,255,0.28),transparent_60%)]" />
                        <div className="relative flex items-center gap-3 px-4">
                          <AppIcon
                            iconKey={app.iconKey}
                            gradient={app.gradient}
                            iconSrc={app.iconSrc}
                            alt={app.name}
                            sizeClass="w-16 h-16"
                          />
                          <div className="text-left text-white">
                            <p className="text-[18px] font-semibold tracking-tight leading-tight">
                              {app.shortName}
                            </p>
                            <p className="text-[12px] text-white/85">{app.category}</p>
                          </div>
                        </div>
                      </div>
                    )}
                    <span className="absolute top-3 right-3 rounded-full bg-slate-900/75 backdrop-blur-sm text-white text-[11px] font-medium px-2.5 py-0.5 tabular-nums">
                      {formatAppNumber(globalIndex)} · v{app.version}
                    </span>
                  </button>

                  <div className="p-6 pb-4">
                    <div className="flex items-center gap-3 mb-3.5">
                      <button
                        type="button"
                        onClick={() => onPreviewApp(app)}
                        className="cursor-pointer transition-transform duration-200 hover:scale-105 shrink-0"
                        aria-label={`Preview ${app.name} and QR code`}
                      >
                        <AppIcon
                          iconKey={app.iconKey}
                          gradient={app.gradient}
                          iconSrc={app.iconSrc}
                          alt={app.name}
                          sizeClass="w-12 h-12"
                        />
                      </button>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5 mb-1">
                          <span className="text-[11px] text-indigo-700 bg-indigo-50 border border-indigo-100 rounded-full px-2 py-0.5 font-medium">
                            {app.category}
                          </span>
                          <span className="text-[11px] text-emerald-700 rounded-full px-2 py-0.5 bg-emerald-50 border border-emerald-100 font-medium">
                            {formatDisplayBadge(stats.perApp[app.slug]?.badge)}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onPreviewApp(app)}
                          className="text-left cursor-pointer group/title block"
                        >
                          <h3
                            className="text-[19px] tracking-tight text-slate-900 group-hover/title:text-indigo-700 transition-colors font-medium leading-snug truncate"
                            style={{ fontFamily: 'var(--font-heading)' }}
                          >
                            {app.name}
                          </h3>
                        </button>
                      </div>
                    </div>

                    <p className="text-[14.5px] text-slate-600 leading-relaxed mb-4">
                      {app.description}
                    </p>

                    <ul className="space-y-1.5 text-[13px] text-slate-500">
                      {app.highlights.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <span
                            className="w-1.5 h-1.5 rounded-full shrink-0"
                            style={{ backgroundColor: app.gradient[0] }}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Quick Preview + QR + Store & Legal Actions */}
                <div className="px-6 pb-6 pt-4 border-t border-slate-100 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onPreviewApp(app)}
                      className="inline-flex items-center justify-center bg-[#1b2f7a] text-white rounded-full text-[13px] px-4 py-1.5 hover:bg-indigo-600 transition-colors duration-200 cursor-pointer font-medium"
                    >
                      Preview &amp; QR
                    </button>
                    <a
                      href={app.playStoreUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-full text-[12.5px] px-3.5 py-1.5 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-colors duration-200 font-medium"
                    >
                      Google Play ↗
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-[12.5px] pt-1">
                    <button
                      type="button"
                      onClick={() => onOpenLegal(buildLegalHash(app.slug, 'privacy'))}
                      className="text-slate-600 hover:text-indigo-700 underline underline-offset-2 transition-colors cursor-pointer"
                    >
                      Privacy Policy
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenLegal(buildLegalHash(app.slug, 'terms'))}
                      className="text-slate-600 hover:text-indigo-700 underline underline-offset-2 transition-colors cursor-pointer"
                    >
                      Terms
                    </button>
                    <button
                      type="button"
                      onClick={() => copyPrivacyUrl(app)}
                      title="Copy standalone static Privacy Policy URL for Google Play Console"
                      className="ml-auto text-[12px] text-indigo-600 hover:text-indigo-800 underline underline-offset-2 transition-colors cursor-pointer font-medium"
                    >
                      {copiedId === app.id ? 'Policy URL Copied!' : 'Copy Policy URL'}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* === READY TO SHIP / LAUNCHING NEXT SECTION === */}
        {UPCOMING_APPS.length > 0 && (
          <div className="mt-20 pt-16 border-t border-slate-200/80">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-[12px] uppercase tracking-[0.2em] text-amber-600 font-semibold mb-2">
                  Next on the Launchpad · {UPCOMING_APPS.length} Ready to Ship
                </p>
                <h3
                  className="text-[26px] sm:text-[34px] leading-tight tracking-tight text-slate-900 font-medium"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Launching soon on Google Play.
                </h3>
              </div>
              <p className="text-[14px] text-slate-500 max-w-md">
                Built, tested, and preparing for Play Store release—new titles slot right into this
                portfolio as soon as they go live.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {UPCOMING_APPS.map((item) => (
                <article
                  key={item.id}
                  className="relative overflow-hidden rounded-2xl border border-dashed border-indigo-200 bg-gradient-to-br from-white via-indigo-50/35 to-sky-50/40 p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <AppIcon
                        iconKey={item.iconKey}
                        gradient={item.gradient}
                        iconSrc={item.iconSrc}
                        alt={item.name}
                        sizeClass="w-12 h-12"
                      />
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-[11.5px] font-medium text-amber-800">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                        {item.status}
                      </span>
                    </div>

                    <span className="inline-block text-[11.5px] text-indigo-700 bg-indigo-50 border border-indigo-100 rounded-full px-2.5 py-0.5 font-medium mb-2.5">
                      {item.category}
                    </span>
                    <h4
                      className="text-[21px] text-slate-900 font-medium tracking-tight mb-2"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {item.name}
                    </h4>
                    <p className="text-[14.5px] text-slate-600 leading-relaxed mb-4">
                      {item.description}
                    </p>
                    <ul className="space-y-1.5 text-[13px] text-slate-500 mb-6">
                      {item.highlights.map((hl) => (
                        <li key={hl} className="flex items-center gap-2">
                          <span
                            className="w-1.5 h-1.5 rounded-full shrink-0"
                            style={{ backgroundColor: item.gradient[0] }}
                          />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-200/70 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onOpenFeedback(`${item.name} (Upcoming)`)}
                      className="rounded-full bg-[#1b2f7a] text-white px-4 py-1.5 text-[12.5px] font-medium hover:bg-indigo-600 transition-colors cursor-pointer"
                    >
                      Request Early Access / Suggest Idea
                    </button>
                    {item.staticPrivacyPath && (
                      <a
                        href={item.staticPrivacyPath}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-[12.5px] text-slate-700 hover:border-indigo-400 hover:text-indigo-700 transition-colors"
                      >
                        Privacy Policy ↗
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
