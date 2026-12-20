import { APPS, STUDIO, buildLegalHash } from '../data/apps';

interface FooterProps {
  onOpenLegal: (hash: string) => void;
  onNavigateHome: (sectionId?: string) => void;
}

export function Footer({ onOpenLegal, onNavigateHome }: FooterProps) {
  return (
    <footer className="no-print relative z-[2] px-5 sm:px-8 md:px-10 py-14 bg-[#132056] text-white border-t border-indigo-900/40">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-10">
        <div>
          <button
            type="button"
            onClick={() => onNavigateHome()}
            className="flex items-center gap-3 text-[22px] text-white font-medium tracking-tight mb-3 cursor-pointer"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            <img
              src="./madmax-logo.png"
              alt={STUDIO.name}
              className="h-8 w-auto rounded-lg object-contain ring-1 ring-white/20"
            />
            <span>{STUDIO.name}®</span>
          </button>
          <p className="text-[14px] text-indigo-200/80 max-w-sm leading-relaxed mb-4">
            Independent Android studio crafting clever puzzle games, market simulators, and
            focused everyday utilities.
          </p>
          <a
            href={STUDIO.developerUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-[13px] text-sky-300 hover:text-white underline underline-offset-2 transition-colors"
          >
            View {STUDIO.name} on Google Play Store ↗
          </a>
        </div>

        <div className="flex flex-wrap gap-10 text-[14px]">
          <div>
            <p className="text-[12px] uppercase tracking-[0.18em] text-indigo-300/80 mb-3">
              Privacy Policies
            </p>
            <ul className="space-y-2 text-indigo-100/85">
              {APPS.map((app) => (
                <li key={app.id}>
                  <button
                    type="button"
                    onClick={() => onOpenLegal(buildLegalHash(app.slug, 'privacy'))}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {app.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[12px] uppercase tracking-[0.18em] text-indigo-300/80 mb-3">
              Terms &amp; Conditions
            </p>
            <ul className="space-y-2 text-indigo-100/85">
              {APPS.map((app) => (
                <li key={app.id}>
                  <button
                    type="button"
                    onClick={() => onOpenLegal(buildLegalHash(app.slug, 'terms'))}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {app.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[13px] text-indigo-200/75">
        <span>
          © {STUDIO.year} {STUDIO.name}. All rights reserved.
        </span>
        <span>{STUDIO.email}</span>
      </div>
    </footer>
  );
}
