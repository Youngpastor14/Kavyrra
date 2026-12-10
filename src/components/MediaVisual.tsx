import { useState } from 'react';

interface MediaVisualProps {
  src?: string;
  alt: string;
  title: string;
  subtitle?: string;
  variant?:
    | 'violet-ring'
    | 'prism-obsidian'
    | 'kinetic-concrete'
    | 'horizon-lattice'
    | 'submerged-monolith'
    | 'modular-pulse'
    | 'spatial-echo'
    | 'kinetic-brass'
    | 'prism-synth'
    | 'wave-field'
    | 'monolith-grid'
    | 'prism-beam'
    | 'acoustic-orbit';
  className?: string;
  imgClassName?: string;
}

function ProceduralArtwork({
  title,
  subtitle,
  variant = 'violet-ring',
}: {
  title: string;
  subtitle?: string;
  variant?: MediaVisualProps['variant'];
}) {
  const isOrangeAccent =
    variant === 'kinetic-concrete' ||
    variant === 'kinetic-brass' ||
    variant === 'submerged-monolith';

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#09090D] flex items-end p-6">
      <svg
        viewBox="0 0 800 500"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <radialGradient id={`glow-${variant}`} cx="50%" cy="42%" r="60%">
            <stop
              offset="0%"
              stopColor={isOrangeAccent ? '#FF593D' : '#7228F5'}
              stopOpacity="0.48"
            />
            <stop offset="52%" stopColor="#22212D" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#09090D" stopOpacity="1" />
          </radialGradient>
          <linearGradient id={`beam-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D6C8FF" stopOpacity="0.32" />
            <stop offset="50%" stopColor="#7228F5" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#09090D" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="800" height="500" fill={`url(#glow-${variant})`} />
        <g stroke="#D6C8FF" strokeOpacity="0.16" fill="none">
          <circle cx="400" cy="220" r="145" strokeWidth="1.2" />
          <circle cx="400" cy="220" r="95" strokeWidth="0.9" strokeDasharray="6 8" />
          <ellipse cx="400" cy="220" rx="220" ry="62" strokeWidth="1.1" />
          <line x1="120" y1="220" x2="680" y2="220" strokeOpacity="0.12" />
          <line x1="400" y1="40" x2="400" y2="410" strokeOpacity="0.12" />
        </g>
        <polygon
          points="400,115 470,220 400,325 330,220"
          fill={`url(#beam-${variant})`}
          stroke={isOrangeAccent ? '#FF593D' : '#D6C8FF'}
          strokeOpacity="0.4"
          strokeWidth="1.2"
        />
      </svg>
      <div className="relative z-10 max-w-sm">
        {subtitle && (
          <p className="text-xs font-medium text-[#D6C8FF]/80 tracking-wide mb-1">
            {subtitle}
          </p>
        )}
        <p className="font-display text-lg font-semibold text-[#F4F2F8] tracking-tight">
          {title}
        </p>
      </div>
    </div>
  );
}

export function MediaVisual({
  src,
  alt,
  title,
  subtitle,
  variant = 'violet-ring',
  className = '',
  imgClassName = 'h-full w-full object-cover',
}: MediaVisualProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div className={className}>
        <ProceduralArtwork title={title} subtitle={subtitle} variant={variant} />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#22212D] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setHasError(true)}
        className={imgClassName}
      />
    </div>
  );
}
