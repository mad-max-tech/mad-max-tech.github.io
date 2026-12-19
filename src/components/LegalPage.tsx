import { useState } from 'react';
import {
  APPS,
  STUDIO,
  buildLegalHash,
  buildShareableLegalUrl,
  formatAppNumber,
  getAppBySlug,
} from '../data/apps';
import { AppIcon } from './AppIcon';

interface LegalPageProps {
  slug: string;
  doc: 'privacy' | 'terms';
  onNavigate: (hash: string) => void;
  onBackHome: () => void;
}

export function LegalPage({ slug, doc, onNavigate, onBackHome }: LegalPageProps) {
  const [copiedUrl, setCopiedUrl] = useState(false);
  const app = getAppBySlug(slug) ?? APPS[0];
  const isPrivacy = doc === 'privacy';
  const sections = isPrivacy ? app.privacyPolicy : app.termsAndConditions;
  const staticPath = isPrivacy ? app.staticPrivacyPath : app.staticTermsPath;
  const shareableUrl = buildShareableLegalUrl(app.slug, doc);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(shareableUrl);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = shareableUrl;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedUrl(true);
    window.setTimeout(() => setCopiedUrl(false), 1800);
  };

  return (
    <main className="relative z-[2] min-h-screen pt-28 pb-24 px-5 sm:px-8 md:px-10 bg-[#f7f8fc]/96 backdrop-blur-md">
      <div className="max-w-4xl mx-auto">
        {/* Top controls */}
        <div className="no-print flex flex-wrap items-center justify-between gap-4 mb-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-[14px] text-slate-600 hover:text-slate-900 transition-colors cursor-pointer font-medium"
          >
            <span aria-hidden="true">←</span>
            <span>Back to all apps</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyUrl}
              className="rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-[13px] text-indigo-800 hover:bg-[#1b2f7a] hover:text-white hover:border-[#1b2f7a] transition-colors cursor-pointer font-medium"
            >
              {copiedUrl ? 'Play Console URL Copied!' : 'Copy Play Console URL'}
            </button>
            {staticPath && (
              <a
                href={staticPath}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-[13px] text-slate-700 hover:border-slate-400 hover:text-slate-900 transition-colors"
              >
                Open Standalone HTML ↗
              </a>
            )}
            <button
              type="button"
              onClick={() => window.print()}
              className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-[13px] text-slate-700 hover:border-slate-400 hover:text-slate-900 transition-colors cursor-pointer"
            >
              Print / PDF
            </button>
          </div>
        </div>

        {/* App Switcher Strip */}
        <div className="no-print mb-8 pb-6 border-b border-slate-200">
          <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400 font-medium mb-3">
            Switch App ({APPS.length} hosted in this repo)
          </p>
          <div className="flex flex-wrap gap-2">
            {APPS.map((item, idx) => {
              const active = item.slug === app.slug;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(buildLegalHash(item.slug, doc))}
                  className={`rounded-full px-3.5 py-1 text-[13px] border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1b2f7a] text-white border-[#1b2f7a]'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-400 hover:text-slate-900'
                  }`}
                >
                  {formatAppNumber(idx)} · {item.shortName}
                </button>
              );
            })}
          </div>
        </div>

        {/* Crisp White Legal Document Card */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-9 shadow-xs">
          <header className="mb-8">
            <div className="flex items-center gap-4 mb-5">
              <AppIcon
                iconKey={app.iconKey}
                gradient={app.gradient}
                iconSrc={app.iconSrc}
                alt={app.name}
                sizeClass="w-12 h-12"
              />
              <div>
                <p className="text-[13px] text-slate-500">
                  {STUDIO.name}® · {app.category} · v{app.version}
                </p>
                <h1
                  className="text-[26px] sm:text-[34px] leading-tight tracking-tight text-slate-900 font-medium"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {app.name} — {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
                </h1>
              </div>
            </div>

            {/* Toggle between Privacy & Terms for this app */}
            <div className="no-print flex flex-wrap items-center gap-2 mt-4">
              <button
                type="button"
                onClick={() => onNavigate(buildLegalHash(app.slug, 'privacy'))}
                className={`rounded-full px-4 py-1.5 text-[13px] border transition-colors cursor-pointer ${
                  isPrivacy
                    ? 'bg-[#1b2f7a] text-white border-[#1b2f7a]'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-400 hover:text-slate-900'
                }`}
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => onNavigate(buildLegalHash(app.slug, 'terms'))}
                className={`rounded-full px-4 py-1.5 text-[13px] border transition-colors cursor-pointer ${
                  !isPrivacy
                    ? 'bg-[#1b2f7a] text-white border-[#1b2f7a]'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-400 hover:text-slate-900'
                }`}
              >
                Terms &amp; Conditions
              </button>
              <a
                href={app.playStoreUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 px-3.5 py-1.5 text-[12.5px] font-medium hover:bg-emerald-600 hover:text-white transition-colors"
              >
                View on Google Play ↗
              </a>
              <span className="text-[13px] text-slate-400 sm:ml-auto">
                Updated: {app.lastUpdated}
              </span>
            </div>

            {/* Direct Store URL preview */}
            <div className="no-print mt-5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 flex items-center justify-between gap-3">
              <span className="text-[12px] text-slate-600 truncate">{shareableUrl}</span>
              <button
                type="button"
                onClick={handleCopyUrl}
                className="shrink-0 text-[12px] text-indigo-700 font-medium underline underline-offset-2 hover:text-indigo-900 cursor-pointer"
              >
                {copiedUrl ? 'Copied' : 'Copy'}
              </button>
            </div>
          </header>

          {/* Official Embedded Legal HTML Document (or fallback structured sections for new apps) */}
          {staticPath ? (
            <div className="rounded-xl border border-slate-200 overflow-hidden bg-white">
              <iframe
                key={staticPath}
                src={staticPath}
                title={`${app.name} ${isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'}`}
                className="w-full min-h-[72vh] border-0 bg-white"
              />
            </div>
          ) : (
            <article className="space-y-8">
              {sections.map((section) => (
                <section key={section.heading} className="space-y-3">
                  <h2
                    className="text-[20px] sm:text-[22px] text-slate-900 font-medium tracking-tight"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((paragraph, idx) => (
                    <p key={idx} className="text-[15px] sm:text-[16px] text-slate-600 leading-[1.72]">
                      {paragraph}
                    </p>
                  ))}
                </section>
              ))}
            </article>
          )}
        </div>
      </div>
    </main>
  );
}
