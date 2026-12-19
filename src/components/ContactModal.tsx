import { useEffect, useState } from 'react';
import { STUDIO } from '../data/apps';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
  onOpenFeedback?: () => void;
}

export function ContactModal({ open, onClose, onOpenFeedback }: ContactModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const copyEmail = async () => {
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
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-dialog-title"
      className="no-print fixed inset-0 z-20 flex items-center justify-center p-5 bg-[#132056]/60 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 text-slate-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <p className="text-[12px] uppercase tracking-[0.18em] text-indigo-600 font-medium mb-1">
              Contact
            </p>
            <h2
              id="contact-dialog-title"
              className="text-[26px] tracking-tight font-medium text-slate-900"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Get in touch
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact dialog"
            className="text-slate-400 hover:text-slate-900 text-[22px] leading-none px-2 py-1 cursor-pointer"
          >
            ×
          </button>
        </div>

        <p className="text-[15px] text-slate-600 leading-relaxed mb-6">
          Questions about any {STUDIO.name} app, privacy inquiries, or collaboration requests? Reach
          us directly by email or browse our Google Play Store profile.
        </p>

        <div className="flex flex-wrap gap-2">
          <a
            href={`mailto:${STUDIO.email}`}
            className="inline-flex items-center justify-center bg-[#1b2f7a] text-white rounded-full px-5 py-2 text-[14px] hover:bg-indigo-600 transition-colors"
          >
            Open email app
          </a>
          <a
            href={STUDIO.developerUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-full px-5 py-2 text-[14px] hover:bg-emerald-600 hover:text-white transition-colors"
          >
            Play Store ↗
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center justify-center bg-white text-slate-800 border border-slate-300 rounded-full px-5 py-2 text-[14px] hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-colors cursor-pointer"
          >
            {copied ? 'Copied!' : `Copy ${STUDIO.email}`}
          </button>
          {onOpenFeedback && (
            <button
              type="button"
              onClick={onOpenFeedback}
              className="inline-flex items-center justify-center bg-indigo-50 text-indigo-800 border border-indigo-200 rounded-full px-5 py-2 text-[14px] hover:bg-[#1b2f7a] hover:text-white transition-colors cursor-pointer font-medium"
            >
              Report Bug / Suggest Idea
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
