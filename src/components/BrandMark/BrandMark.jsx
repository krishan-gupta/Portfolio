import React from 'react';

export function BrandMark({ size = 36, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="kgMarkBorder" x1="2" y1="2" x2="34" y2="34" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ff7a1a" stopOpacity="0.7" />
          <stop offset="1" stopColor="#ffb347" stopOpacity="0.18" />
        </linearGradient>
        <linearGradient id="kgMarkBg" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1d1712" />
          <stop offset="1" stopColor="#100d0b" />
        </linearGradient>
      </defs>

      <rect
        x="1"
        y="1"
        width="34"
        height="34"
        rx="9"
        fill="url(#kgMarkBg)"
        stroke="url(#kgMarkBorder)"
        strokeWidth="1.25"
      />

      {/* Geometric K */}
      <path
        d="M9.5 11.2V24.8M9.5 18L15.6 11.2M12.2 15.1L16.2 24.8"
        stroke="#f5efe8"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Geometric G */}
      <path
        d="M26.5 13.7C25.5 12.1 23.9 11.2 22 11.2C19.1 11.2 17.2 13.5 17.2 18C17.2 22.5 19.1 24.8 22.1 24.8C24.7 24.8 26.5 23.1 26.5 20.5V18.3H22.4"
        stroke="#ff7a1a"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
