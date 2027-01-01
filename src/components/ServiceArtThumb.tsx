import { useState } from 'react';
import { SalonMediaAsset, ServiceItem } from '../data/salonData';

interface ServiceArtThumbProps {
  media: SalonMediaAsset;
  className?: string;
  imgClassName?: string;
  motif?: ServiceItem['motif'];
  lazy?: boolean;
  priority?: boolean;
  lowPriority?: boolean;
}

function MotifGlyph({ motif }: { motif: ServiceItem['motif'] }) {
  switch (motif) {
    case 'scissors':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="6" cy="6" r="2.5" />
          <circle cx="6" cy="18" r="2.5" />
          <path d="M20 4L8.12 15.88M14.47 14.48L20 20M8.12 8.12L12 12" />
        </svg>
      );
    case 'wave':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
          <path d="M3 8c3-3 6-3 9 0s6 3 9 0" />
          <path d="M3 13c3-3 6-3 9 0s6 3 9 0" />
          <path d="M3 18c3-3 6-3 9 0s6 3 9 0" />
        </svg>
      );
    case 'eye':
    case 'lash':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z" />
          <circle cx="12" cy="12" r="2.5" />
        </svg>
      );
    case 'brow':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <path d="M3 14c3.5-4.5 9.5-5.5 15-2 1.2.8 2.2 1.5 3 2" />
          <path d="M6 16c3-2.5 7-3 11-.8" opacity="0.55" />
        </svg>
      );
    case 'petal':
    case 'drop':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3s6 6.5 6 11a6 6 0 11-12 0c0-4.5 6-11 6-11z" />
        </svg>
      );
    case 'nail':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 21V9a4 4 0 018 0v12" />
          <path d="M9.5 10.5a2.5 2.5 0 015 0v2.5a2.5 2.5 0 01-5 0v-2.5z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" />
        </svg>
      );
  }
}

export function ServiceArtThumb({
  media,
  className = '',
  imgClassName = '',
  motif = 'spark',
  lazy = true,
  priority = false,
  lowPriority = false,
}: ServiceArtThumbProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#EBC4C5] via-[#F7E9E3] to-[#E9D4C3] text-[#30201D] dark:from-[#2B1E1B] dark:via-[#211715] dark:to-[#352420] dark:text-[#F7E9E3] ${className}`}
        role="img"
        aria-label={media.alt}
      >
        <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full border border-[#30201D]/15 bg-white/50 dark:border-[#E9D4C3]/20 dark:bg-[#1B1210]/50">
          <MotifGlyph motif={motif} />
        </div>
        <span className="max-w-[80%] text-center text-xs font-medium tracking-wide text-[#5C4641] dark:text-[#E9D4C3]/80">
          {media.alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#E9D4C3] dark:bg-[#1B1210] ${className}`}>
      <img
        src={media.src}
        alt={media.alt}
        width={media.width}
        height={media.height}
        loading={priority ? 'eager' : lazy ? 'lazy' : 'eager'}
        fetchPriority={priority ? 'high' : lowPriority ? 'low' : undefined}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        style={{
          objectPosition: media.position,
          transform: media.scale ? `scale(${media.scale})` : undefined,
          transformOrigin: media.scale ? media.position : undefined,
        }}
        className={`h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${media.toneClass ?? ''} ${imgClassName}`}
      />
    </div>
  );
}
