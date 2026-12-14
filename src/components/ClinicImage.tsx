import { useState } from 'react';

interface ClinicImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  fallbackTitle?: string;
}

export default function ClinicImage({
  src,
  alt,
  className = '',
  objectPosition = 'center center',
  fallbackTitle,
}: ClinicImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#1A1A1A] via-[#101010] to-[#231B0E] text-white ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          className="h-10 w-10 text-[#FCA400]/60 mb-3"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M24 4L42 24L24 44L6 24L24 4Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="24" cy="24" r="6" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <span className="font-display-en text-xs tracking-[0.2em] text-white/50">
          {fallbackTitle || 'MIMOCHOEGANG'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      style={{ objectPosition }}
      className={className}
    />
  );
}
