import React from 'react';

interface PixelProps {
  className?: string;
}

/**
 * Subtle, sharp-edged pixel spark mark — COLLABRA's signature digital-editorial accent.
 */
export const PixelSpark: React.FC<PixelProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 9 9"
    fill="currentColor"
    shapeRendering="crispEdges"
    aria-hidden="true"
    className={className}
  >
    <rect x="4" y="0" width="1" height="2" />
    <rect x="4" y="7" width="1" height="2" />
    <rect x="0" y="4" width="2" height="1" />
    <rect x="7" y="4" width="2" height="1" />
    <rect x="3" y="3" width="1" height="1" />
    <rect x="5" y="3" width="1" height="1" />
    <rect x="3" y="5" width="1" height="1" />
    <rect x="5" y="5" width="1" height="1" />
    <rect x="4" y="3" width="1" height="3" />
    <rect x="3" y="4" width="3" height="1" />
  </svg>
);

/**
 * Subtle pixelated diamond cluster marking editorial section rhythm.
 */
export const PixelGridMotif: React.FC<PixelProps> = ({ className = 'w-10 h-4' }) => (
  <svg
    viewBox="0 0 20 8"
    fill="currentColor"
    shapeRendering="crispEdges"
    aria-hidden="true"
    className={className}
  >
    <rect x="0" y="3" width="2" height="2" />
    <rect x="4" y="1" width="2" height="2" opacity="0.55" />
    <rect x="4" y="5" width="2" height="2" opacity="0.55" />
    <rect x="8" y="3" width="2" height="2" />
    <rect x="12" y="3" width="2" height="2" opacity="0.35" />
    <rect x="16" y="0" width="2" height="2" />
    <rect x="18" y="2" width="2" height="2" opacity="0.7" />
    <rect x="16" y="4" width="2" height="2" opacity="0.45" />
  </svg>
);
