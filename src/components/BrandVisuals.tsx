import React, { useState } from 'react';

interface LogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function VesperaLogo({ variant = 'dark', className = '' }: LogoProps) {
  const isLight = variant === 'light';
  const primaryColor = isLight ? '#F5F1E8' : '#141B3A';
  const accentColor = '#F2A541';
  const secondaryColor = isLight ? '#B79FE2' : '#5B3A8C';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1.5"
          y="1.5"
          width="33"
          height="33"
          rx="11"
          fill={isLight ? 'rgba(245,241,232,0.08)' : '#141B3A'}
          stroke={isLight ? 'rgba(245,241,232,0.22)' : '#141B3A'}
          strokeWidth="1.5"
        />
        {/* Sculptural medical-botanical paw crest */}
        <path
          d="M18 27.2C14.1 27.2 11.4 24.4 11.4 21.1C11.4 18.4 13.7 16.4 18 16.4C22.3 16.4 24.6 18.4 24.6 21.1C24.6 24.4 21.9 27.2 18 27.2Z"
          fill="#F5F1E8"
        />
        <circle cx="12.2" cy="14.1" r="2.2" fill={accentColor} />
        <circle cx="16.1" cy="11.2" r="2.1" fill="#F5F1E8" />
        <circle cx="20.4" cy="11.2" r="2.1" fill="#F5F1E8" />
        <circle cx="24" cy="14.1" r="2.2" fill={secondaryColor} />
      </svg>
      <span
        className="font-display text-[1.125rem] font-semibold tracking-tight"
        style={{ color: primaryColor }}
      >
        Vespera
      </span>
    </span>
  );
}

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  objectPosition?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

/**
 * Resilient editorial image container enforcing the Zero-Broken-Image Policy.
 * Always applies referrerPolicy="no-referrer" and provides a refined art-directed
 * SVG/gradient fallback if an image ever fails to load.
 */
export function EditorialImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  objectPosition = 'center center',
  fallbackTitle = 'Vespera Veterinary Clinic',
  priority = false,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#141B3A] via-[#28245B] to-[#5B3A8C] text-[#F5F1E8] p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
          className="mb-3 opacity-80"
        >
          <path
            d="M24 38C17.6 38 13.2 33.4 13.2 28C13.2 23.6 17 20.4 24 20.4C31 20.4 34.8 23.6 34.8 28C34.8 33.4 30.4 38 24 38Z"
            stroke="#F2A541"
            strokeWidth="1.75"
          />
          <circle cx="14.5" cy="16.5" r="3" stroke="#F5F1E8" strokeWidth="1.5" />
          <circle cx="21" cy="12" r="3" stroke="#F5F1E8" strokeWidth="1.5" />
          <circle cx="27.5" cy="12" r="3" stroke="#F5F1E8" strokeWidth="1.5" />
          <circle cx="33.8" cy="16.5" r="3" stroke="#F5F1E8" strokeWidth="1.5" />
        </svg>
        <p className="font-display text-sm tracking-tight text-center opacity-90">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#141B3A]/10 ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        onError={() => setHasError(true)}
        style={{ objectPosition }}
        className={`h-full w-full object-cover transition-transform duration-500 ease-out ${imgClassName}`}
      />
    </div>
  );
}

/**
 * Refined botanical & stethoscope fine-line editorial illustration.
 * Subtle, non-cartoonish architectural line-art for editorial storytelling sections.
 */
export function MedicalBotanicalLineArt({
  className = '',
  strokeColor = '#F2A541',
}: {
  className?: string;
  strokeColor?: string;
}) {
  return (
    <svg
      viewBox="0 0 220 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M32 146C48 92 84 52 142 36C166 29 184 36 188 54C192 72 172 94 142 104C106 116 74 128 54 156"
        stroke={strokeColor}
        strokeWidth="1.25"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M114 54C122 36 138 22 158 18"
        stroke={strokeColor}
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.4"
      />
      <circle cx="152" cy="68" r="16" stroke={strokeColor} strokeWidth="1.25" opacity="0.45" />
      <circle cx="152" cy="68" r="5" stroke={strokeColor} strokeWidth="1.25" opacity="0.7" />
      <path
        d="M140 128H164M152 116V140"
        stroke={strokeColor}
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}

/**
 * Minimal, purposeful paw-step accent motif with reduced-motion safeguard.
 * Used sparingly as requested in the Hero and Final Conversion bands.
 */
export function SubtlePawTrail({
  className = '',
  color = '#F2A541',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 180 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {[
        { x: 18, y: 42, rot: -16, delay: '0s' },
        { x: 64, y: 24, rot: 12, delay: '1.1s' },
        { x: 112, y: 44, rot: -10, delay: '2.2s' },
        { x: 154, y: 26, rot: 15, delay: '3.3s' },
      ].map((step, idx) => (
        <g
          key={idx}
          transform={`translate(${step.x}, ${step.y}) rotate(${step.rot})`}
          className="animate-paw-step"
          style={{ animationDelay: step.delay }}
        >
          <ellipse cx="0" cy="4" rx="5.2" ry="4.4" fill={color} />
          <circle cx="-6" cy="-2.2" r="2.1" fill={color} />
          <circle cx="-2" cy="-5.2" r="2.1" fill={color} />
          <circle cx="2.5" cy="-5.1" r="2.1" fill={color} />
          <circle cx="6.2" cy="-2" r="2.1" fill={color} />
        </g>
      ))}
    </svg>
  );
}

/**
 * Bespoke minimalist clinical emblem for each veterinary service (clean line-art, no cartoonish icons).
 */
export function ServiceEmblem({ slug, className = 'w-6 h-6' }: { slug: string; className?: string }) {
  switch (slug) {
    case 'general-veterinary-consultation':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1" />
          <path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4" />
          <circle cx="20" cy="10" r="2" />
        </svg>
      );
    case 'vaccination':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    case 'pet-surgery':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
          <path d="M12 7v6M9 10h6" />
        </svg>
      );
    case 'dental-care':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M7 4.5C5.2 4.5 4 6.1 4 8.2c0 3 1.5 5.4 2.3 9.2.4 1.8 1.5 2.6 2.3 2.6.9 0 1.3-1 1.7-2.6.3-1.2.8-2.2 1.7-2.2s1.4 1 1.7 2.2c.4 1.6.8 2.6 1.7 2.6.8 0 1.9-.8 2.3-2.6.8-3.8 2.3-6.2 2.3-9.2 0-2.1-1.2-3.7-3-3.7-1.6 0-2.7.9-5 .9s-3.4-.9-5-.9Z" />
        </svg>
      );
    case 'diagnostic-services':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <path d="M7 10h2.5l1.5-3 2 6 1.5-3H17" />
          <path d="M8 20h8M12 16v4" />
        </svg>
      );
    case 'preventive-healthcare':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      );
    case 'emergency-veterinary-care':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M12 3v18M3 12h18" />
          <circle cx="12" cy="12" r="9" />
        </svg>
      );
    case 'senior-pet-healthcare':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
          <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
        </svg>
      );
  }
}
