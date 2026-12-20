import { useState } from 'react';
import {
  APPS,
  STUDIO,
  buildLegalHash,
  buildShareableLegalUrl,
  formatAppNumber,
} from '../data/apps';

interface LegalDirectoryProps {
  onOpenLegal: (hash: string) => void;
}

export function LegalDirectory({ onOpenLegal }: LegalDirectoryProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (key: string, slug: string, doc: 'privacy' | 'terms') => {
    const url = buildShareableLegalUrl(slug, doc);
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
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1800);
  };

  return (
    <section
      id="legal-directory"
      className="relative z-[2] px-5 sm:px-8 md:px-10 py-24 bg-white border-t border-slate-200/80"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-[13px] uppercase tracking-[0.2em] text-indigo-600 font-medium mb-3">
              Privacy &amp; Legal Center
            </p>
            <h2
              className="text-[30px] sm:text-[42px] leading-[1.1] tracking-tight text-slate-900 font-medium mb-4"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Official Privacy Policies &amp; Terms for every {STUDIO.name} app.
            </h2>
            <p className="text-[16px] text-slate-600 leading-relaxed">
              We build privacy-first Android apps and games. Review how each app handles data or
              reach our support team anytime at{' '}
              <a
                href={`mailto:${STUDIO.email}`}
                className="text-indigo-700 font-medium underline underline-offset-2 hover:text-indigo-900"
              >
                {STUDIO.email}
              </a>
              .
            </p>
          </div>
        </div>

        {/* Directory Table */}
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/90 text-[12px] uppercase tracking-wider text-slate-500">
                <th className="py-4 px-5 font-medium">App</th>
                <th className="py-4 px-5 font-medium">Privacy Policy</th>
                <th className="py-4 px-5 font-medium">Terms &amp; Conditions</th>
                <th className="py-4 px-5 font-medium text-right">Updated</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-[14px]">
              {APPS.map((app, index) => {
                const privacyKey = `${app.slug}-privacy`;
                const termsKey = `${app.slug}-terms`;
                return (
                  <tr key={app.id} className="hover:bg-indigo-50/40 transition-colors">
                    <td className="py-4 px-5 whitespace-nowrap">
                      <span className="text-slate-400 mr-2 tabular-nums">
                        {formatAppNumber(index)}
                      </span>
                      <span className="text-slate-900 font-medium">{app.name}</span>
                    </td>
                    <td className="py-4 px-5 whitespace-nowrap">
                      <div className="inline-flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => onOpenLegal(buildLegalHash(app.slug, 'privacy'))}
                          className="text-indigo-700 underline underline-offset-2 hover:text-indigo-900 transition-colors cursor-pointer"
                        >
                          Read Privacy Policy
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCopy(privacyKey, app.slug, 'privacy')}
                          className="text-[12px] rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-slate-700 hover:bg-[#1b2f7a] hover:text-white hover:border-[#1b2f7a] transition-colors cursor-pointer"
                        >
                          {copiedKey === privacyKey ? 'Copied' : 'Copy Link'}
                        </button>
                      </div>
                    </td>
                    <td className="py-4 px-5 whitespace-nowrap">
                      <div className="inline-flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => onOpenLegal(buildLegalHash(app.slug, 'terms'))}
                          className="text-indigo-700 underline underline-offset-2 hover:text-indigo-900 transition-colors cursor-pointer"
                        >
                          Read Terms
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCopy(termsKey, app.slug, 'terms')}
                          className="text-[12px] rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-slate-700 hover:bg-[#1b2f7a] hover:text-white hover:border-[#1b2f7a] transition-colors cursor-pointer"
                        >
                          {copiedKey === termsKey ? 'Copied' : 'Copy Link'}
                        </button>
                      </div>
                    </td>
                    <td className="py-4 px-5 text-right text-slate-500 whitespace-nowrap">
                      {app.lastUpdated}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
