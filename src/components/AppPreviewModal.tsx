import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { buildLegalHash, type AppItem } from '../data/apps';
import { formatDisplayBadge } from '../hooks/usePlayStats';
import { AppIcon } from './AppIcon';

interface AppPreviewModalProps {
  app: AppItem | null;
  downloadBadge?: string;
  onClose: () => void;
  onOpenLegal: (hash: string) => void;
}

export function AppPreviewModal({
  app,
  downloadBadge,
  onClose,
  onOpenLegal,
}: AppPreviewModalProps) {
  const [activeShot, setActiveShot] = useState(0);
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    setActiveShot(0);
    setCopiedLink(false);
    if (!app) {
      setQrDataUrl(null);
      return;
    }

    let cancelled = false;
    QRCode.toDataURL(app.playStoreUrl, {
      width: 220,
      margin: 1,
      color: {
        dark: '#0f172a',
        light: '#ffffff',
      },
    })
      .then((url) => {
        if (!cancelled) setQrDataUrl(url);
      })
      .catch(() => {
        if (!cancelled) setQrDataUrl(null);
      });

    return () => {
      cancelled = true;
    };
  }, [app]);

  useEffect(() => {
    if (!app) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [app, onClose]);

  if (!app) return null;

  const handleCopyPlayLink = async () => {
    try {
      await navigator.clipboard.writeText(app.playStoreUrl);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = app.playStoreUrl;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 1800);
  };

  const currentShot = app.screenshots[activeShot] ?? app.screenshots[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="app-preview-title"
      className="no-print fixed inset-0 z-30 flex items-center justify-center p-4 sm:p-6 bg-[#101b4d]/68 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="animate-screen-enter w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border border-slate-200/90 bg-white text-slate-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 sm:px-7 py-5 bg-white/95 backdrop-blur-md border-b border-slate-100">
          <div className="flex items-center gap-3.5 min-w-0">
            <AppIcon
              iconKey={app.iconKey}
              gradient={app.gradient}
              iconSrc={app.iconSrc}
              alt={app.name}
              sizeClass="w-12 h-12"
            />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-0.5">
                <span className="text-[11px] font-medium uppercase tracking-wider text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full">
                  {app.category}
                </span>
                <span className="text-[11px] font-medium text-emerald-700 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full">
                  {formatDisplayBadge(downloadBadge)}
                </span>
                <span className="text-[12px] text-slate-400">v{app.version} · Android</span>
              </div>
              <h2
                id="app-preview-title"
                className="text-[20px] sm:text-[24px] font-medium tracking-tight text-slate-900 truncate"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {app.name}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close app preview"
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 flex items-center justify-center text-[20px] leading-none transition-colors cursor-pointer shrink-0"
          >
            ×
          </button>
        </div>

        {/* Body Grid: Screenshots & Details (Left) + Real Scannable QR Install Card (Right) */}
        <div className="p-6 sm:p-7 grid grid-cols-1 md:grid-cols-12 gap-7 items-start">
          {/* Left: Real App Screenshots + Highlights */}
          <div className="md:col-span-7 space-y-5">
            {currentShot && (
              <div className="space-y-3">
                <div className="rounded-2xl bg-slate-100 border border-slate-200/80 overflow-hidden flex items-center justify-center p-3 h-[310px] sm:h-[360px]">
                  <img
                    key={currentShot}
                    src={currentShot}
                    alt={`${app.name} screenshot ${activeShot + 1}`}
                    className="animate-screen-enter max-h-full max-w-full rounded-xl object-contain shadow-md"
                  />
                </div>

                {app.screenshots.length > 1 && (
                  <div className="flex items-center gap-2.5">
                    {app.screenshots.map((shot, idx) => (
                      <button
                        key={shot}
                        type="button"
                        onClick={() => setActiveShot(idx)}
                        className={`relative h-16 w-16 rounded-xl overflow-hidden border-2 transition-all cursor-pointer bg-slate-100 ${
                          activeShot === idx
                            ? 'border-indigo-600 scale-105 shadow-sm'
                            : 'border-slate-200 opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={shot}
                          alt={`Preview thumbnail ${idx + 1}`}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div>
              <p className="text-[15px] text-slate-600 leading-relaxed mb-4">{app.description}</p>
              <ul className="space-y-2 text-[14px] text-slate-700">
                {app.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: app.gradient[0] }}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Real Scannable QR Code + Direct Actions */}
          <div className="md:col-span-5 space-y-4">
            <div className="rounded-2xl border border-indigo-100 bg-gradient-to-b from-indigo-50/70 to-white p-5 text-center">
              <p className="text-[11px] uppercase tracking-[0.18em] text-indigo-600 font-semibold mb-1">
                Install on Android
              </p>
              <p className="text-[13px] text-slate-600 mb-4">
                Point your phone camera at this QR code to open Google Play directly
              </p>

              <div className="mx-auto w-44 h-44 rounded-2xl bg-white p-3 shadow-sm border border-slate-200 flex items-center justify-center">
                {qrDataUrl ? (
                  <img
                    src={qrDataUrl}
                    alt={`QR code for ${app.name} on Google Play`}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <span className="text-[12px] text-slate-400">Generating QR…</span>
                )}
              </div>

              <div className="mt-5 flex flex-col gap-2">
                <a
                  href={app.playStoreUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-[#1b2f7a] text-white px-5 py-2.5 text-[14px] font-medium hover:bg-indigo-600 transition-colors shadow-xs"
                >
                  Open on Google Play ↗
                </a>
                <button
                  type="button"
                  onClick={handleCopyPlayLink}
                  className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 px-5 py-2 text-[13px] font-medium hover:border-slate-400 hover:text-slate-900 transition-colors cursor-pointer"
                >
                  {copiedLink ? 'Play Store Link Copied!' : 'Copy Play Store Link'}
                </button>
              </div>
            </div>

            {/* Direct Legal Links for this app */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
              <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400 font-medium mb-2.5">
                App Legal Pages
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenLegal(buildLegalHash(app.slug, 'privacy'));
                  }}
                  className="flex-1 rounded-full bg-white border border-slate-200 px-3.5 py-1.5 text-[12.5px] font-medium text-slate-800 hover:bg-[#1b2f7a] hover:text-white hover:border-[#1b2f7a] transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenLegal(buildLegalHash(app.slug, 'terms'));
                  }}
                  className="flex-1 rounded-full bg-white border border-slate-200 px-3.5 py-1.5 text-[12.5px] font-medium text-slate-800 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-colors cursor-pointer"
                >
                  Terms
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
