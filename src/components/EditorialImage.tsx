import React, { useState } from 'react';
import { PixelSpark } from './PixelAccents';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  fallbackLabel?: string;
}

/**
 * Resilient editorial image wrapper with a styled sage/teal fallback plane
 * so no broken image frame ever appears.
 */
export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  fallbackLabel = 'COLLABRA',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#C9DAC5] via-[#DBE8D8] to-[#F6F5F0] flex flex-col items-center justify-center text-[#161B1A]/70 p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <PixelSpark className="w-7 h-7 text-[#01949A] mb-3" />
        <span className="font-editorial text-2xl italic tracking-tight">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#C9DAC5] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'low'}
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
};
