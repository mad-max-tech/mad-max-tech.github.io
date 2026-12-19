import { useEffect, useState } from 'react';
import { APPS, STUDIO, UPCOMING_APPS } from '../data/apps';

interface FeedbackModalProps {
  open: boolean;
  defaultAppName?: string;
  onClose: () => void;
}

export function FeedbackModal({ open, defaultAppName, onClose }: FeedbackModalProps) {
  const allAppNames = [
    ...APPS.map((a) => a.name),
    ...UPCOMING_APPS.map((u) => `${u.name} (Upcoming)`),
    'General / Portfolio Website',
  ];

  const [kind, setKind] = useState<'bug' | 'feature'>('feature');
  const [selectedApp, setSelectedApp] = useState(defaultAppName ?? allAppNames[0]);
  const [message, setMessage] = useState('');
  const [device, setDevice] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (defaultAppName) {
      setSelectedApp(defaultAppName);
    }
  }, [defaultAppName]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const subject = `[${kind === 'bug' ? 'Bug Report' : 'Feature Idea'}] ${selectedApp}`;
  const bodyText = [
    `Type: ${kind === 'bug' ? 'Bug Report' : 'Feature Suggestion'}`,
    `App: ${selectedApp}`,
    device.trim() ? `Device / Android version: ${device.trim()}` : null,
    '',
    'Details:',
    message.trim() || '(Write your details here)',
  ]
    .filter((line) => line !== null)
    .join('\n');

  const mailtoHref = `mailto:${STUDIO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;

  const handleCopy = async () => {
    const formatted = `To: ${STUDIO.email}\nSubject: ${subject}\n\n${bodyText}`;
    try {
      await navigator.clipboard.writeText(formatted);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = formatted;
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
      aria-labelledby="feedback-dialog-title"
      className="no-print fixed inset-0 z-30 flex items-center justify-center p-4 sm:p-5 bg-[#101b4d]/68 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="animate-screen-enter w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 sm:p-7 text-slate-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-indigo-600 font-semibold mb-1">
              User Feedback
            </p>
            <h2
              id="feedback-dialog-title"
              className="text-[24px] tracking-tight font-medium text-slate-900"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Report a bug or suggest a feature
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close feedback dialog"
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 flex items-center justify-center text-[18px] leading-none cursor-pointer"
          >
            ×
          </button>
        </div>

        {/* Toggle Bug / Feature */}
        <div className="grid grid-cols-2 gap-2 p-1 rounded-full bg-slate-100 mb-5">
          <button
            type="button"
            onClick={() => setKind('feature')}
            className={`rounded-full py-1.5 text-[13px] font-medium transition-colors cursor-pointer ${
              kind === 'feature'
                ? 'bg-[#1b2f7a] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Suggest a Feature
          </button>
          <button
            type="button"
            onClick={() => setKind('bug')}
            className={`rounded-full py-1.5 text-[13px] font-medium transition-colors cursor-pointer ${
              kind === 'bug'
                ? 'bg-rose-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Report a Bug
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label
              htmlFor="feedback-app"
              className="block text-[12px] font-medium text-slate-600 mb-1.5"
            >
              Which app?
            </label>
            <select
              id="feedback-app"
              value={selectedApp}
              onChange={(e) => setSelectedApp(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-[14px] text-slate-900 focus:outline-none focus:border-indigo-500"
            >
              {allAppNames.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="feedback-message"
              className="block text-[12px] font-medium text-slate-600 mb-1.5"
            >
              {kind === 'bug' ? 'What happened?' : 'What would you love to see?'}
            </label>
            <textarea
              id="feedback-message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={
                kind === 'bug'
                  ? 'Describe the issue and steps to reproduce…'
                  : 'Share your idea or improvement suggestion…'
              }
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-[14px] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 resize-none"
            />
          </div>

          {kind === 'bug' && (
            <div>
              <label
                htmlFor="feedback-device"
                className="block text-[12px] font-medium text-slate-600 mb-1.5"
              >
                Phone model / Android version (optional)
              </label>
              <input
                id="feedback-device"
                type="text"
                value={device}
                onChange={(e) => setDevice(e.target.value)}
                placeholder="e.g. Samsung S23 · Android 14"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-[14px] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500"
              />
            </div>
          )}

          <div className="pt-2 flex flex-wrap gap-2">
            <a
              href={mailtoHref}
              className="inline-flex items-center justify-center bg-[#1b2f7a] text-white rounded-full px-5 py-2.5 text-[14px] font-medium hover:bg-indigo-600 transition-colors"
            >
              Send to {STUDIO.name} ↗
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center bg-white text-slate-700 border border-slate-300 rounded-full px-4 py-2.5 text-[13.5px] font-medium hover:border-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
            >
              {copied ? 'Report Copied!' : 'Copy Report'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
