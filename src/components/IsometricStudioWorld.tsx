import { useState } from 'react';
import { APPS, buildLegalHash, type AppItem } from '../data/apps';
import { AppIcon } from './AppIcon';
import type { StudioMood } from './MorphingParticleCanvas';

interface IsometricStudioWorldProps {
  activeApp: AppItem;
  mood: StudioMood;
  onSelectApp: (app: AppItem) => void;
  onPreviewApp: (app: AppItem) => void;
  onCycleMood: () => void;
  onOpenLegal: (hash: string) => void;
}

const MOOD_LABELS: Record<StudioMood, string> = {
  daylight: 'Daylight',
  sunset: 'Sunset',
  aurora: 'Aurora',
};

export function IsometricStudioWorld({
  activeApp,
  mood,
  onSelectApp,
  onPreviewApp,
  onCycleMood,
  onOpenLegal,
}: IsometricStudioWorldProps) {
  const [statusToast, setStatusToast] = useState<string | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [lampPulse, setLampPulse] = useState(false);

  const showToast = (msg: string) => {
    setStatusToast(msg);
    window.setTimeout(() => {
      setStatusToast((prev) => (prev === msg ? null : prev));
    }, 2200);
  };

  const handleLampClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onCycleMood();
    setLampPulse(true);
    window.setTimeout(() => setLampPulse(false), 380);
    const nextMood: StudioMood =
      mood === 'daylight' ? 'sunset' : mood === 'sunset' ? 'aurora' : 'daylight';
    showToast(`Studio lighting: ${MOOD_LABELS[nextMood]}`);
  };

  const handleMonitorClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    showToast(`${activeApp.shortName} · Play Store build live ✓`);
  };

  const handleCoffeeClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    showToast('Indie dev fuel +100% ☕');
  };

  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 9, ry: nx * 11 });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const [c1, c2] = activeApp.gradient;

  return (
    <div
      className="relative w-full max-w-[500px] mx-auto md:mx-0 select-none"
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      style={{ perspective: '1000px' }}
    >
      {/* Floating micro-toast triggered by clicking studio objects */}
      <div
        className={`pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 z-30 rounded-full bg-white text-slate-900 px-3.5 py-1 text-[12px] font-medium shadow-lg border border-white/80 whitespace-nowrap transition-all duration-300 ${
          statusToast ? 'opacity-100 -translate-y-2' : 'opacity-0 translate-y-1'
        }`}
      >
        {statusToast ?? ''}
      </div>

      {/* Interactive 3D-tilting Isometric Indie-Dev Studio Island */}
      <div
        className="relative transition-transform duration-200 ease-out will-change-transform"
        style={{
          transform: `rotateX(${tilt.rx.toFixed(1)}deg) rotateY(${tilt.ry.toFixed(1)}deg)`,
        }}
      >
        <svg
          viewBox="0 0 520 305"
          className="w-full h-auto drop-shadow-[0_26px_45px_rgba(8,14,48,0.45)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Interactive isometric app studio desk"
        >
          <defs>
            <linearGradient id="iso-top" x1="90" y1="90" x2="430" y2="230" gradientUnits="userSpaceOnUse">
              <stop stopColor="#f8fafc" />
              <stop offset="1" stopColor="#dbeafe" />
            </linearGradient>
            <linearGradient id="iso-left" x1="70" y1="170" x2="260" y2="290" gradientUnits="userSpaceOnUse">
              <stop stopColor="#c7d2fe" />
              <stop offset="1" stopColor="#818cf8" />
            </linearGradient>
            <linearGradient id="iso-right" x1="260" y1="220" x2="450" y2="260" gradientUnits="userSpaceOnUse">
              <stop stopColor="#6366f1" />
              <stop offset="1" stopColor="#312e81" />
            </linearGradient>
            <linearGradient id="holo-pad" x1="200" y1="145" x2="320" y2="205" gradientUnits="userSpaceOnUse">
              <stop stopColor={c1} />
              <stop offset="1" stopColor={c2} />
            </linearGradient>
            <linearGradient id="holo-beam" x1="260" y1="175" x2="260" y2="10" gradientUnits="userSpaceOnUse">
              <stop stopColor={c2} stopOpacity="0.45" />
              <stop offset="0.6" stopColor={c1} stopOpacity="0.14" />
              <stop offset="1" stopColor={c1} stopOpacity="0" />
            </linearGradient>
            <linearGradient id="lamp-glow" x1="150" y1="88" x2="195" y2="168" gradientUnits="userSpaceOnUse">
              <stop stopColor={mood === 'sunset' ? '#fb923c' : mood === 'aurora' ? '#2dd4bf' : '#fde047'} stopOpacity="0.58" />
              <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Soft floating island ground shadow */}
          <ellipse cx="260" cy="276" rx="170" ry="22" fill="#091034" fillOpacity="0.38" />

          {/* === ISOMETRIC FLOATING STUDIO ISLAND BASE === */}
          {/* Left 3D extruded slab edge */}
          <polygon points="62,175 260,256 260,280 62,199" fill="url(#iso-left)" />
          {/* Right 3D extruded slab edge */}
          <polygon points="458,175 260,256 260,280 458,199" fill="url(#iso-right)" />
          {/* Top studio floor surface */}
          <polygon points="260,94 458,175 260,256 62,175" fill="url(#iso-top)" />

          {/* Crisp isometric studio tile grid lines */}
          <g stroke="#94a3b8" strokeOpacity="0.22" strokeWidth="1">
            <line x1="112" y1="155" x2="310" y2="236" />
            <line x1="162" y1="135" x2="360" y2="216" />
            <line x1="212" y1="115" x2="410" y2="196" />
            <line x1="408" y1="155" x2="210" y2="236" />
            <line x1="358" y1="135" x2="160" y2="216" />
            <line x1="308" y1="115" x2="110" y2="196" />
          </g>

          {/* Soft ambient rug under workspace */}
          <polygon points="260,126 392,180 260,234 128,180" fill="#eef2ff" />

          {/* === CENTRAL HOLOGRAPHIC PROJECTOR PAD (connects desk to morphing particles!) === */}
          <g className="animate-studio-float">
            <polygon points="260,148 318,172 260,196 202,172" fill="#1e1b4b" fillOpacity="0.16" />
            <polygon points="260,142 314,164 260,186 206,164" fill="#1e293b" />
            <polygon points="260,146 306,164 260,182 214,164" fill="url(#holo-pad)" />
            {/* Upward holographic light cone */}
            <polygon points="214,164 306,164 358,16 162,16" fill="url(#holo-beam)" />
            <ellipse
              cx="260"
              cy="164"
              rx="28"
              ry="11"
              fill="#ffffff"
              fillOpacity="0.45"
            />
          </g>

          {/* === CLICKABLE STUDIO DESK LAMP (TOGGLES STUDIO MOOD!) === */}
          <g
            onClick={handleLampClick}
            className="cursor-pointer group"
            style={{
              transformOrigin: '148px 158px',
              transform: lampPulse ? 'scale(1.08)' : 'scale(1)',
              transition: 'transform 0.25s ease',
            }}
          >
            {/* Lamp light beam */}
            <polygon points="154,96 206,158 128,168" fill="url(#lamp-glow)" />
            {/* Base */}
            <ellipse cx="144" cy="158" rx="18" ry="8" fill="#312e81" />
            <ellipse cx="144" cy="155" rx="15" ry="6.5" fill="#6366f1" />
            {/* Articulated arm */}
            <path
              d="M144,154 L128,120 L156,94"
              stroke="#475569"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="128" cy="120" r="4" fill="#f8fafc" stroke="#475569" strokeWidth="2" />
            {/* Lamp shade */}
            <path
              d="M145,86 L168,94 L160,108 L140,100 Z"
              fill={mood === 'sunset' ? '#f97316' : mood === 'aurora' ? '#14b8a6' : '#facc15'}
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            {/* Click hint pulse dot */}
            <circle cx="156" cy="80" r="3.5" fill="#ffffff" className="animate-ping opacity-75" />
            <circle cx="156" cy="80" r="3.5" fill="#ffffff" />
          </g>

          {/* === CLICKABLE INDIE DEV CODE MONITOR & DESK === */}
          <g onClick={handleMonitorClick} className="cursor-pointer">
            {/* Desk table */}
            <polygon points="324,116 408,150 364,168 280,134" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
            <polygon points="280,134 364,168 364,176 280,142" fill="#94a3b8" />
            <polygon points="408,150 364,168 364,176 408,158" fill="#64748b" />
            {/* Desk legs */}
            <line x1="286" y1="144" x2="286" y2="174" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="360" y1="174" x2="360" y2="204" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="402" y1="158" x2="402" y2="188" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />

            {/* Isometric wide monitor stand */}
            <polygon points="342,138 358,144 348,149 332,143" fill="#334155" />
            <line x1="346" y1="142" x2="346" y2="122" stroke="#334155" strokeWidth="5" />

            {/* Isometric screen frame */}
            <polygon points="306,68 396,104 396,154 306,118" fill="#0f172a" stroke="#6366f1" strokeWidth="2" />
            {/* Vibrant live code lines inside monitor */}
            <polygon points="312,75 390,106 390,147 312,116" fill="#1e1b4b" />
            <line x1="319" y1="86" x2="352" y2="99" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
            <line x1="319" y1="96" x2="372" y2="117" stroke={c2} strokeWidth="3" strokeLinecap="round" />
            <line x1="326" y1="107" x2="362" y2="121" stroke="#f472b6" strokeWidth="3" strokeLinecap="round" />
            <line x1="319" y1="116" x2="380" y2="140" stroke="#34d399" strokeWidth="3" strokeLinecap="round" />
            {/* Floating "LIVE" status badge popping off monitor */}
            <g className="animate-studio-float">
              <rect x="358" y="54" width="54" height="20" rx="10" fill="#10b981" />
              <text x="385" y="67.5" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="700">
                SHIP ✓
              </text>
            </g>
          </g>

          {/* === CLICKABLE INDIE DEV COFFEE MUG WITH STEAM === */}
          <g onClick={handleCoffeeClick} className="cursor-pointer">
            <ellipse cx="192" cy="196" rx="14" ry="6.5" fill="#1e1b4b" fillOpacity="0.14" />
            <path d="M182,178 L182,193 C182,197 202,197 202,193 L202,178 Z" fill="#f97316" />
            <ellipse cx="192" cy="178" rx="10" ry="4.5" fill="#fff7ed" />
            <ellipse cx="192" cy="178" rx="7.5" ry="3.2" fill="#7c2d12" />
            <path d="M202,181 C208,181 208,191 202,191" stroke="#f97316" strokeWidth="2.8" fill="none" />
            {/* Gentle steam wisps */}
            <path
              d="M188,170 Q185,163 189,158 M196,170 Q199,163 195,157"
              stroke="#ffffff"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeOpacity="0.8"
            />
          </g>

          {/* === COZY MINI POTTED PLANT & FLOATING ANDROID/APP CRYSTAL === */}
          <g>
            <path d="M352,202 L355,217 C355,220 371,220 371,217 L374,202 Z" fill="#f59e0b" />
            <ellipse cx="363" cy="202" rx="11" ry="4.5" fill="#78350f" />
            <path d="M363,201 C352,188 350,176 360,178 C362,186 363,193 363,201 Z" fill="#10b981" />
            <path d="M363,201 C375,187 377,175 367,178 C365,186 364,193 363,201 Z" fill="#34d399" />
            <path d="M363,200 C359,184 363,170 367,183 Z" fill="#059669" />
          </g>
        </svg>
      </div>

      {/* === INTERACTIVE SCALABLE APP PORTAL CONSOLE (HOVER OR CLICK TO MORPH PARTICLES!) === */}
      <div className="mt-1 rounded-2xl border border-white/25 bg-white/12 backdrop-blur-xl p-3.5 shadow-[0_20px_50px_rgba(10,16,52,0.3)]">
        <div className="flex items-center justify-between gap-2 mb-2.5 px-0.5">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className="w-2 h-2 rounded-full shrink-0"
              style={{ backgroundColor: c2, boxShadow: `0 0 10px ${c2}` }}
            />
            <span className="text-[11px] uppercase tracking-[0.16em] text-white/80 font-medium truncate">
              Hover or click an app to morph hologram
            </span>
          </div>
          <button
            type="button"
            onClick={handleLampClick}
            className="shrink-0 rounded-full bg-white/15 hover:bg-white/25 text-white text-[11px] px-2.5 py-0.5 border border-white/20 transition-colors cursor-pointer"
          >
            Lamp: {MOOD_LABELS[mood]}
          </button>
        </div>

        {/* Dynamic App Portal Chips (scales automatically as new apps are added!) */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {APPS.map((app) => {
            const isSelected = app.id === activeApp.id;
            return (
              <button
                key={app.id}
                type="button"
                onMouseEnter={() => onSelectApp(app)}
                onFocus={() => onSelectApp(app)}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectApp(app);
                }}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-medium transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-md scale-[1.03]'
                    : 'bg-white/12 text-white/90 hover:bg-white/25 border border-white/15'
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{
                    background: `linear-gradient(135deg, ${app.gradient[0]}, ${app.gradient[1]})`,
                  }}
                />
                <span>{app.shortName}</span>
              </button>
            );
          })}
        </div>

        {/* Active App Live Quick-Action Strip */}
        <div className="rounded-xl bg-white/95 text-slate-900 px-3.5 py-2.5 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onPreviewApp(activeApp);
            }}
            className="flex items-center gap-2.5 min-w-0 text-left group cursor-pointer"
          >
            <AppIcon
              iconKey={activeApp.iconKey}
              gradient={activeApp.gradient}
              iconSrc={activeApp.iconSrc}
              alt={activeApp.name}
              sizeClass="w-10 h-10"
            />
            <div className="min-w-0">
              <p className="text-[13.5px] font-semibold text-slate-900 group-hover:text-indigo-700 transition-colors truncate leading-tight">
                {activeApp.name}
              </p>
              <p className="text-[11.5px] text-slate-500 truncate">{activeApp.tagline}</p>
            </div>
          </button>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onPreviewApp(activeApp);
              }}
              className="rounded-full bg-[#1b2f7a] text-white text-[11.5px] px-3 py-1 hover:bg-indigo-600 transition-colors cursor-pointer font-medium"
            >
              Preview &amp; QR
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenLegal(buildLegalHash(activeApp.slug, 'privacy'));
              }}
              className="rounded-full border border-slate-300 text-slate-700 text-[11.5px] px-2.5 py-1 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-colors cursor-pointer font-medium"
            >
              Privacy
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
