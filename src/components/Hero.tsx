import { useEffect, useState } from 'react';
import { APPS, STUDIO, type AppItem } from '../data/apps';
import type { PlayStatsPayload } from '../hooks/usePlayStats';
import { useTypewriter } from '../hooks/useTypewriter';
import { IsometricStudioWorld } from './IsometricStudioWorld';
import { LiveDownloadCounter } from './LiveDownloadCounter';
import type { StudioMood } from './MorphingParticleCanvas';

interface HeroProps {
  activeApp: AppItem;
  stats: PlayStatsPayload;
  mood: StudioMood;
  onSelectApp: (app: AppItem) => void;
  onPreviewApp: (app: AppItem) => void;
  onCycleMood: () => void;
  onScrollToSection: (sectionId: string) => void;
  onOpenLegal: (hash: string) => void;
}

const HERO_TYPEWRITER_TEXT =
  'Glad you stopped by. Clever puzzles, smooth simulators, and zero-clutter tools—built for everyday play and focus. Pick an app to preview.';

export function Hero({
  activeApp,
  stats,
  mood,
  onSelectApp,
  onPreviewApp,
  onCycleMood,
  onScrollToSection,
  onOpenLegal,
}: HeroProps) {
  const { displayed, done } = useTypewriter(HERO_TYPEWRITER_TEXT, 36, 550);
  const [pillsVisible, setPillsVisible] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Action pill buttons fade in 400ms after page load, independent of typewriter completion
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setPillsVisible(true);
    }, 400);
    return () => window.clearTimeout(timer);
  }, []);

  const handleCopyEmail = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(STUDIO.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = STUDIO.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section
      id="hero"
      className="relative z-[1] min-h-screen flex flex-col justify-between pt-24 pb-8 md:pt-24 md:pb-10 px-5 sm:px-8 md:px-10 overflow-hidden"
    >
      <div className="my-auto w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 items-end md:items-center gap-8 md:gap-6">
        {/* Left editorial column (Mainframe layout) */}
        <div className="md:col-span-6 lg:col-span-6 max-w-xl relative z-10 order-2 md:order-1">
          {/* Live Animated Google Play Download Counter + Road to 1M */}
          <LiveDownloadCounter stats={stats} variant="hero" />

          {/* 1. Blurred intro label */}
          <p
            className="pointer-events-none select-none mb-5 sm:mb-6 text-white font-normal"
            style={{
              fontSize: 'clamp(18px, 3.6vw, 26px)',
              lineHeight: 1.3,
              filter: 'blur(4px)',
            }}
          >
            Hey there, welcome to {STUDIO.name},
            <br />
            Crafted Android games &amp; sharp everyday apps
          </p>

          {/* 2. Typewriter text */}
          <p
            className="text-white mb-5 sm:mb-6 font-normal"
            style={{
              fontSize: 'clamp(18px, 3.6vw, 26px)',
              lineHeight: 1.35,
              minHeight: '54px',
            }}
          >
            {displayed}
            {!done && (
              <span
                aria-hidden="true"
                className="inline-block w-[2px] h-[1.1em] bg-white align-middle ml-[2px] animate-cursor-blink"
              />
            )}
          </p>

          {/* 3. Action pill buttons */}
          <div
            className="flex flex-wrap gap-y-1"
            style={{
              opacity: pillsVisible ? 1 : 0,
              transform: pillsVisible ? 'translateY(0)' : 'translateY(8px)',
              transition: 'opacity 0.4s ease, transform 0.4s ease',
            }}
          >
            <button
              type="button"
              onClick={() => onScrollToSection('apps')}
              className="inline-flex items-center justify-center bg-white text-slate-900 border border-slate-900/10 rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-[#132056] hover:text-white hover:border-white/40 transition-colors duration-200 cursor-pointer shadow-sm"
            >
              Browse all apps ({APPS.length})
            </button>
            <button
              type="button"
              onClick={() => onScrollToSection('legal-directory')}
              className="inline-flex items-center justify-center bg-white text-slate-900 border border-slate-900/10 rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-[#132056] hover:text-white hover:border-white/40 transition-colors duration-200 cursor-pointer shadow-sm"
            >
              Privacy policies
            </button>
            <button
              type="button"
              onClick={() => onScrollToSection('legal-directory')}
              className="inline-flex items-center justify-center bg-white text-slate-900 border border-slate-900/10 rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-[#132056] hover:text-white hover:border-white/40 transition-colors duration-200 cursor-pointer shadow-sm"
            >
              Terms &amp; conditions
            </button>
            <a
              href={STUDIO.developerUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center bg-white text-slate-900 border border-slate-900/10 rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-[#132056] hover:text-white hover:border-white/40 transition-colors duration-200 shadow-sm"
            >
              Google Play Store ↗
            </a>

            {/* Outline pill button with inline 12x12 copy SVG */}
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center justify-center gap-2 sm:gap-3 text-white bg-white/10 backdrop-blur-xs border border-white rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-white hover:text-slate-900 transition-colors duration-200 cursor-pointer"
            >
              <span>
                {copiedEmail ? (
                  'Copied email to clipboard'
                ) : (
                  <>
                    Reach us: <span className="underline underline-offset-1">{STUDIO.email}</span>
                  </>
                )}
              </span>
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="shrink-0"
              >
                <rect x="4" y="4" width="6.5" height="6.5" rx="1" stroke="currentColor" strokeWidth="1.15" />
                <path
                  d="M8 4V2.5C8 1.94772 7.55228 1.5 7 1.5H2.5C1.94772 1.5 1.5 1.94772 1.5 2.5V7C1.5 7.55228 1.94772 8 2.5 8H4"
                  stroke="currentColor"
                  strokeWidth="1.15"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Right Interactive Isometric Studio World positioned beneath the floating Morphing Particle Hologram */}
        <div className="md:col-span-6 lg:col-span-6 relative z-10 order-1 md:order-2 pt-36 sm:pt-44 md:pt-44 flex justify-center md:justify-end">
          <IsometricStudioWorld
            activeApp={activeApp}
            mood={mood}
            onSelectApp={onSelectApp}
            onPreviewApp={onPreviewApp}
            onCycleMood={onCycleMood}
            onOpenLegal={onOpenLegal}
          />
        </div>
      </div>

      {/* Subtle interactive hint footer inside hero */}
      <div className="hidden sm:flex items-center justify-between w-full max-w-7xl mx-auto pt-4 text-[12px] tracking-wide text-white/70">
        <button
          type="button"
          onClick={() => onScrollToSection('apps')}
          className="inline-flex items-center gap-2 hover:text-white transition-colors cursor-pointer"
        >
          <span>Scroll to all {STUDIO.name} apps &amp; legal hub</span>
          <span aria-hidden="true">↓</span>
        </button>

        <span className="select-none">
          Click anywhere for particle ripples · Click the studio lamp or monitor to interact
        </span>
      </div>
    </section>
  );
}
