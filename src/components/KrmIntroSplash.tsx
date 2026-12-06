import React, { useEffect, useState } from 'react';

interface KrmIntroSplashProps {
  onComplete?: () => void;
}

// Exact CAD geometry of the 6 KRM emblem elements
const K_STEM_PATH = 'M0 0 H55.2 V59.5 L0 102.3 Z';
const K_SLASH_PATH = 'M166.5 0 H240 L17.2 167.2 H0 V121.4 Z';
const K_LEG_PATH = 'M166.5 71.2 L285 167.2 H182 L118 107.6 Z';
const R_BODY_PATH =
  'M264.5 0 H385.7 A53.55 53.55 0 0 1 385.7 107.1 H321.8 L405 167.2 H320 L206 71 H379.3 A17.4 17.4 0 0 0 379.3 36.2 H216.2 Z';
const M_BODY_PATH =
  'M454.2 46.8 L496.5 86.4 L595 0 H640.6 V167.2 H597 V53.3 L493.3 148.2 L438.8 95.5 A68.5 68.5 0 0 0 454.2 46.8 Z';
const M_TRIANGLE_PATH = 'M583.1 87.2 V167.2 H496.5 Z';

export const KrmIntroSplash: React.FC<KrmIntroSplashProps> = ({ onComplete }) => {
  const [exiting, setExiting] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setHidden(true);
      onComplete?.();
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const exitTimer = window.setTimeout(() => {
      setExiting(true);
    }, 2500);

    const doneTimer = window.setTimeout(() => {
      document.body.style.overflow = prevOverflow;
      setHidden(true);
      onComplete?.();
    }, 3180);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [onComplete]);

  if (hidden) return null;

  return (
    <div
      aria-label="KRM Brand Intro"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-white select-none overflow-hidden ${
        exiting ? 'krm-intro-overlay-exit pointer-events-none' : ''
      }`}
    >
      {/* Soft Radial Studio Halo */}
      <div className="krm-intro-aura absolute w-[520px] h-[520px] sm:w-[740px] sm:h-[740px] rounded-full bg-gradient-to-tr from-blue-600/10 via-sky-400/8 to-transparent blur-3xl pointer-events-none" />

      {/* Pure KRM Emblem Icon Centerpiece */}
      <div
        className={`relative z-10 flex items-center justify-center px-6 ${
          exiting ? 'krm-intro-stage-exit' : ''
        }`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="-8 -8 657 184"
          className="w-[280px] sm:w-[420px] md:w-[500px] h-auto overflow-visible drop-shadow-[0_18px_38px_rgba(0,20,65,0.08)]"
        >
          <defs>
            {/* Official KRM Blue Slash Gradient */}
            <linearGradient
              id="intro-krm-slash"
              x1="28"
              y1="140"
              x2="175"
              y2="20"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#001441" />
              <stop offset="35%" stopColor="#002B7A" />
              <stop offset="70%" stopColor="#0055E0" />
              <stop offset="100%" stopColor="#006AFE" />
            </linearGradient>

            {/* Official KRM Blue Leg Gradient */}
            <linearGradient
              id="intro-krm-leg"
              x1="150"
              y1="76"
              x2="235"
              y2="158"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#002E82" />
              <stop offset="48%" stopColor="#0052DC" />
              <stop offset="100%" stopColor="#006AFE" />
            </linearGradient>

            {/* Studio Specular Sheen Gradient */}
            <linearGradient id="intro-krm-sheen" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="40%" stopColor="#E0F2FE" stopOpacity="0.65" />
              <stop offset="52%" stopColor="#FFFFFF" stopOpacity="0.92" />
              <stop offset="65%" stopColor="#38BDF8" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>

            {/* Silhouette Clip for Light Sweep */}
            <clipPath id="intro-krm-clip">
              <path d={K_STEM_PATH} />
              <path d={K_SLASH_PATH} />
              <path d={K_LEG_PATH} />
              <path d={R_BODY_PATH} />
              <path d={M_BODY_PATH} />
              <path d={M_TRIANGLE_PATH} />
            </clipPath>
          </defs>

          {/* Act 1: Precision Blueprint Laser Trace */}
          <g
            fill="none"
            stroke="#0A7CFF"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="krm-intro-laser-group"
          >
            <path d={K_STEM_PATH} pathLength={1} className="krm-intro-laser" />
            <path
              d={K_SLASH_PATH}
              pathLength={1}
              className="krm-intro-laser"
              style={{ animationDelay: '0.08s' }}
            />
            <path
              d={R_BODY_PATH}
              pathLength={1}
              className="krm-intro-laser"
              style={{ animationDelay: '0.18s' }}
            />
            <path
              d={M_BODY_PATH}
              pathLength={1}
              className="krm-intro-laser"
              style={{ animationDelay: '0.28s' }}
            />
          </g>

          {/* Act 2: 6-Piece Architectural Lockup */}
          <path d={K_STEM_PATH} fill="#001441" className="krm-piece-k-stem" />
          <path d={R_BODY_PATH} fill="#001441" className="krm-piece-r-body" />
          <path d={M_BODY_PATH} fill="#001441" className="krm-piece-m-body" />
          <path d={K_SLASH_PATH} fill="url(#intro-krm-slash)" className="krm-piece-k-slash" />
          <path d={K_LEG_PATH} fill="url(#intro-krm-leg)" className="krm-piece-k-leg" />
          <path d={M_TRIANGLE_PATH} fill="#006AFE" className="krm-piece-m-tri" />

          {/* Act 3: Specular Titanium-Sapphire Sheen Across Assembled KRM */}
          <g clipPath="url(#intro-krm-clip)">
            <rect
              x="-240"
              y="-30"
              width="175"
              height="230"
              transform="skewX(-26)"
              fill="url(#intro-krm-sheen)"
              className="krm-intro-sheen-bar"
            />
          </g>
        </svg>
      </div>
    </div>
  );
};
