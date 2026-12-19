import { useId, useState } from 'react';
import type { ParticleShapeKey } from '../data/apps';

export function AppIcon({
  iconKey,
  gradient,
  iconSrc,
  alt,
  sizeClass = 'w-11 h-11',
}: {
  iconKey: ParticleShapeKey;
  gradient?: [string, string];
  iconSrc?: string;
  alt?: string;
  sizeClass?: string;
}) {
  const uid = useId();
  const [imgFailed, setImgFailed] = useState(false);
  const gradId = `icon-${iconKey}-${uid}`;

  if (iconSrc && !imgFailed) {
    return (
      <img
        src={iconSrc}
        alt={alt ?? `${iconKey} app icon`}
        loading="lazy"
        onError={() => setImgFailed(true)}
        className={`${sizeClass} shrink-0 rounded-[12px] object-cover shadow-xs ring-1 ring-black/8 bg-white`}
      />
    );
  }

  const defaultGradients: Record<ParticleShapeKey, [string, string]> = {
    arrow: ['#6366f1', '#38bdf8'],
    water: ['#0ea5e9', '#34d399'],
    chart: ['#10b981', '#facc15'],
    sun: ['#f97316', '#f43f5e'],
    loop: ['#a855f7', '#ec4899'],
    spark: ['#4f46e5', '#06b6d4'],
  };

  const [c1, c2] = gradient ?? defaultGradients[iconKey];

  return (
    <svg viewBox="0 0 44 44" className={`${sizeClass} shrink-0`} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop stopColor={c1} />
          <stop offset="1" stopColor={c2} />
        </linearGradient>
      </defs>
      <rect width="44" height="44" rx="12" fill={`url(#${gradId})`} />

      {iconKey === 'arrow' && (
        <path
          d="M13 22H29M29 22L22.5 15.5M29 22L22.5 28.5"
          stroke="white"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {iconKey === 'water' && (
        <path
          d="M22 10.5C22 10.5 13.5 19.6 13.5 25.2C13.5 29.9 17.3 33.5 22 33.5C26.7 33.5 30.5 29.9 30.5 25.2C30.5 19.6 22 10.5 22 10.5Z"
          stroke="white"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
      )}

      {iconKey === 'chart' && (
        <path
          d="M12 29L18.5 22.5L23 26L31.5 15.5M26.5 15.5H31.5V20.5"
          stroke="white"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {iconKey === 'sun' && (
        <>
          <circle cx="22" cy="22" r="5.5" stroke="white" strokeWidth="2.1" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="22"
              y1="10.5"
              x2="22"
              y2="13.5"
              stroke="white"
              strokeWidth="2.1"
              strokeLinecap="round"
              transform={`rotate(${deg} 22 22)`}
            />
          ))}
        </>
      )}

      {iconKey === 'loop' && (
        <>
          <path
            d="M29.5 17.5C27.9 14.8 25.1 13 22 13C17 13 13 17 13 22C13 27 17 31 22 31C26.4 31 30 27.9 30.8 23.8"
            stroke="white"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M18.5 22L21 24.5L27 18.5"
            stroke="white"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}

      {iconKey === 'spark' && (
        <path
          d="M22 11L24.8 19.2L33 22L24.8 24.8L22 33L19.2 24.8L11 22L19.2 19.2L22 11Z"
          stroke="white"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}
