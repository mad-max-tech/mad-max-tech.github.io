import { useEffect, useState } from 'react';
import { STUDIO } from '../data/apps';

interface NavbarProps {
  lightSurface?: boolean;
  onNavigateHome: (sectionId?: string) => void;
  onOpenContact: () => void;
}

const NAV_ITEMS = [
  { label: 'Apps', sectionId: 'apps' },
  { label: 'Privacy', sectionId: 'legal-directory' },
  { label: 'Terms', sectionId: 'legal-directory' },
  { label: 'GitHub Pages', sectionId: 'github-pages' },
];

export function Navbar({ lightSurface = false, onNavigateHome, onOpenContact }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolledPastHero(window.scrollY > window.innerHeight * 0.78);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setMenuOpen(false);
    onNavigateHome(sectionId);
  };

  const useDarkInk = (lightSurface || scrolledPastHero) && !menuOpen;

  return (
    <>
      <header
        className={`no-print fixed top-0 left-0 right-0 z-10 w-full px-5 sm:px-8 py-4 sm:py-5 flex justify-between items-center transition-all duration-300 ${
          useDarkInk
            ? 'bg-white/88 backdrop-blur-md border-b border-slate-200/80 text-slate-900'
            : 'bg-transparent text-white'
        }`}
      >
        {/* Logo (left) */}
        <button
          type="button"
          onClick={() => {
            setMenuOpen(false);
            onNavigateHome();
          }}
          className="flex items-center gap-3 text-left cursor-pointer group"
          aria-label={`${STUDIO.name} home`}
        >
          <span
            className="text-[21px] sm:text-[26px] tracking-tight font-medium"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {STUDIO.name}®
          </span>
          <span
            className={`text-[25px] sm:text-[30px] select-none leading-none transition-transform duration-500 group-hover:rotate-45 ${
              useDarkInk ? 'text-indigo-600' : 'text-white'
            }`}
            style={{ letterSpacing: '-0.02em' }}
            aria-hidden="true"
          >
            ✳︎
          </span>
        </button>

        {/* Desktop nav links (center, hidden below md) */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center text-[23px]">
          {NAV_ITEMS.map((item, idx) => (
            <span key={item.label} className="inline-flex items-center">
              <button
                type="button"
                onClick={() => handleNavClick(item.sectionId)}
                className="hover:opacity-60 transition-opacity cursor-pointer"
              >
                {item.label}
              </button>
              {idx < NAV_ITEMS.length - 1 && <span className="whitespace-pre">, </span>}
            </span>
          ))}
        </nav>

        {/* Desktop CTA (right, hidden below md) */}
        <button
          type="button"
          onClick={onOpenContact}
          className="hidden md:inline-block text-[23px] underline underline-offset-2 hover:opacity-60 transition-opacity cursor-pointer"
        >
          Get in touch
        </button>

        {/* Mobile hamburger (visible below md) */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          className="md:hidden flex flex-col justify-center items-center gap-[5px] p-2 -mr-2 cursor-pointer"
        >
          <span
            className={`block w-6 h-[2px] transition-transform duration-300 ${
              useDarkInk ? 'bg-slate-900' : 'bg-white'
            } ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`}
          />
          <span
            className={`block w-6 h-[2px] transition-opacity duration-300 ${
              useDarkInk ? 'bg-slate-900' : 'bg-white'
            } ${menuOpen ? 'opacity-0' : 'opacity-100'}`}
          />
          <span
            className={`block w-6 h-[2px] transition-transform duration-300 ${
              useDarkInk ? 'bg-slate-900' : 'bg-white'
            } ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`}
          />
        </button>
      </header>

      {/* Mobile overlay (z-index: 9) */}
      <div
        aria-hidden={!menuOpen}
        className={`no-print md:hidden fixed inset-0 z-[9] bg-[#132056]/95 backdrop-blur-md flex flex-col justify-center items-start px-8 gap-8 transition-opacity duration-300 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {NAV_ITEMS.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => handleNavClick(item.sectionId)}
            className="text-[32px] font-medium text-white hover:opacity-60 transition-opacity cursor-pointer"
          >
            {item.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => {
            setMenuOpen(false);
            onOpenContact();
          }}
          className="text-[32px] font-medium text-white underline underline-offset-4 hover:opacity-60 transition-opacity cursor-pointer"
        >
          Get in touch
        </button>
      </div>
    </>
  );
}
