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

// Individual letter paths for staggered "G R O U P" reveal
const GROUP_LETTER_PATHS = [
  // G
  'M5.72 200.5 L3.29 203.5 L1.17 208.5 L0 214.5 L0.47 217.5 L1.13 222.5 L3.36 227.5 L5.5 230.44 L9.5 233.92 L15.5 236.87 L19.5 237.83 L27.5 238.73 L34.5 238.71 L42.5 237.93 L47.5 236.96 L50.5 235.96 L51.5 236.36 L51.92 237.5 L52.5 237.93 L58.66 236.5 L58.99 235.5 L59.03 218.5 L58.97 213.5 L58.5 212.24 L33.5 212.11 L31.5 212.13 L30.78 212.5 L30.56 219.5 L31.5 220.03 L47.5 220.1 L48.77 220.5 L48.85 227.5 L48.11 228.5 L42.5 229.81 L35.5 230.58 L28.5 230.63 L22.5 229.84 L19.5 228.88 L17.5 227.75 L15.5 226.22 L13.19 223.5 L12.05 220.5 L11.38 216.5 L11.4 214.5 L12.12 210.5 L13.42 207.5 L16.5 203.96 L19.5 202.26 L22.5 201.17 L32.5 200.46 L44.5 201.2 L50.5 202.77 L54.5 203.5 L55.5 203.24 L56.66 199.5 L57.12 196.5 L56.5 195.37 L47.5 193.22 L35.5 192.15 L26.5 192.18 L18.5 193.19 L13.5 194.98 L9.5 197.22 Z',
  // R
  'M152.5 193.2 L152.22 193.5 L152.19 196.5 L152.16 231.5 L152.24 236.5 L152.5 237.54 L153.5 237.88 L159.5 237.92 L161.5 237.9 L162.64 237.5 L162.84 222.5 L163.11 221.5 L163.5 221.21 L167.5 221.13 L179.5 221.4 L193.6 237.5 L194.5 237.86 L196.5 237.94 L205.5 237.9 L206.18 237.5 L204.77 235.5 L192.19 221.5 L193.2 220.5 L195.5 219.95 L198.5 218.75 L200.19 217.5 L202.94 214.5 L204.76 210.5 L204.96 206.5 L204.65 203.5 L202.96 199.5 L200.18 196.5 L198.5 195.23 L195.5 194.06 L191.5 193.11 L185.5 192.88 L153.5 192.91 Z M162.87 201.5 L163.5 200.98 L186.5 200.92 L189.5 201.17 L192.08 202.5 L193.02 203.5 L194.03 205.5 L194.14 207.5 L193.76 209.5 L192.17 211.5 L189.5 212.92 L187.5 213.13 L163.5 213.1 L162.87 212.5 Z',
  // O
  'M300.5 199.45 L297.39 203.5 L295.2 208.5 L294.58 214.5 L294.87 219.5 L295.29 222.5 L298.05 228.5 L299.68 230.5 L303.5 233.81 L309.5 236.81 L313.5 237.75 L320.5 238.64 L328.5 238.7 L337.5 237.87 L341.5 236.94 L346.5 234.85 L350.5 231.97 L352.83 229.5 L354.71 226.5 L355.88 223.5 L356.87 219.5 L356.97 213.5 L356.59 210.5 L354.71 204.5 L352.5 201.16 L348.5 197.34 L344.5 195.06 L339.5 193.24 L331.5 192.19 L320.5 192.15 L312.5 193.16 L309.5 194.1 L306.5 195.3 L303.5 197.05 Z M342.5 225.92 L340.5 227.64 L338.5 228.85 L334.5 229.97 L328.5 230.57 L323.5 230.63 L316.5 229.87 L312.5 228.55 L311.5 227.92 L309.5 226.28 L307.17 223.5 L306.28 221.5 L305.19 217.5 L305.32 213.5 L306.02 210.5 L307.17 207.5 L309.56 204.5 L311.5 203.1 L315.5 201.24 L324.5 200.38 L327.5 200.39 L335.5 201.15 L340.5 203.27 L342.96 205.5 L344.5 207.71 L345.65 210.5 L346.19 213.5 L346.21 216.5 L345.64 220.5 L344.5 223.31 Z',
  // U
  'M445.53 193.5 L445.35 197.5 L445.54 221.5 L446.11 224.5 L447.5 228.14 L449.87 231.5 L452.5 233.98 L455.5 235.76 L461.5 237.79 L468.5 238.67 L475.5 238.73 L482.5 237.94 L486.5 236.78 L490.5 235.0 L493.92 232.5 L494.89 231.5 L496.84 228.5 L498.76 223.5 L499.04 219.5 L499.03 194.5 L498.95 193.5 L498.5 193.01 L489.5 192.96 L488.75 193.5 L488.74 218.5 L488.02 222.5 L486.59 225.5 L485.5 226.76 L482.5 228.91 L479.5 229.98 L473.5 230.76 L469.5 230.71 L464.5 229.89 L460.5 227.97 L457.91 225.5 L457.18 224.5 L456.44 222.5 L455.98 219.5 L455.91 193.5 L455.5 193.03 L454.5 192.92 L449.5 192.87 L446.5 192.91 Z',
  // P
  'M588.54 193.5 L588.25 229.5 L588.5 237.54 L589.5 237.91 L593.5 237.92 L597.5 237.86 L598.66 237.5 L598.92 223.5 L598.98 222.5 L599.5 222.09 L626.5 221.87 L631.5 220.74 L634.5 219.02 L636.45 217.5 L638.83 214.5 L639.87 211.5 L640.6 207.5 L639.93 203.5 L638.92 200.5 L637.54 198.5 L636.5 197.3 L633.5 195.21 L627.5 193.21 L623.5 192.92 L589.5 192.93 Z M598.92 201.5 L599.5 201.01 L602.5 200.95 L622.5 201.0 L625.5 201.25 L627.5 202.27 L628.75 203.5 L629.61 205.5 L629.79 208.5 L629.02 210.5 L627.5 212.41 L625.5 213.42 L623.5 213.98 L599.5 213.98 L598.9 213.5 Z',
];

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
    }, 3150);

    const doneTimer = window.setTimeout(() => {
      document.body.style.overflow = prevOverflow;
      setHidden(true);
      onComplete?.();
    }, 3850);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [onComplete]);

  const handleSkip = () => {
    setExiting(true);
    window.setTimeout(() => {
      document.body.style.overflow = '';
      setHidden(true);
      onComplete?.();
    }, 550);
  };

  if (hidden) return null;

  return (
    <div
      aria-label="KRM Group Brand Intro"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white select-none overflow-hidden ${
        exiting ? 'krm-intro-overlay-exit pointer-events-none' : ''
      }`}
    >
      {/* Subtle Studio Architectural Grid & Radial Sapphire Halo */}
      <div className="absolute inset-0 bg-krm-grid-light opacity-80 pointer-events-none" />
      <div className="krm-intro-aura absolute w-[540px] h-[540px] sm:w-[760px] sm:h-[760px] rounded-full bg-gradient-to-tr from-blue-600/12 via-sky-400/10 to-transparent blur-3xl pointer-events-none" />

      {/* Precision Center Stage */}
      <div
        className={`relative z-10 flex flex-col items-center px-6 w-full max-w-[540px] sm:max-w-[620px] ${
          exiting ? 'krm-intro-stage-exit' : ''
        }`}
      >
        {/* Main Choreographed Vector Emblem & Wordmark */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="-8 -8 657 256"
          className="w-[290px] sm:w-[420px] md:w-[480px] h-auto overflow-visible drop-shadow-[0_18px_38px_rgba(0,20,65,0.08)]"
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

          {/* Act 3A: Specular Titanium-Sapphire Sheen Across Assembled KRM */}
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

          {/* Act 3B: Staggered Official "G R O U P" Geometric Lettering */}
          <g fill="#001441" fillRule="evenodd">
            {GROUP_LETTER_PATHS.map((d, index) => (
              <path
                key={index}
                d={d}
                className="krm-intro-group-letter"
                style={{ animationDelay: `${1.52 + index * 0.08}s` }}
              />
            ))}
          </g>
        </svg>

        {/* Precision Laser Progress Rule & Subtitle */}
        <div className="mt-8 flex flex-col items-center w-56 sm:w-72">
          <div className="w-full h-[2px] rounded-full bg-slate-200/80 overflow-hidden">
            <div className="krm-intro-progress-bar h-full rounded-full bg-gradient-to-r from-[#001441] via-[#0055E0] to-[#38BDF8]" />
          </div>
          <div className="krm-intro-subtitle mt-3.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.32em] text-slate-500 font-semibold text-center">
            KRM Technologies <span className="text-blue-600 mx-1">•</span> Engineering Excellence
          </div>
        </div>
      </div>

      {/* Minimalist Skip Control */}
      <button
        type="button"
        onClick={handleSkip}
        className="absolute bottom-7 right-7 z-20 px-3.5 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-widest text-slate-400 hover:text-[#001441] bg-slate-100/70 hover:bg-slate-200/70 border border-slate-200/80 transition-all cursor-pointer"
      >
        Skip →
      </button>
    </div>
  );
};
