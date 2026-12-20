'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

type BrandLogoProps = {
  className?: string
  mode?: 'static' | 'hover' | 'intro' | 'expressive'
  /** Play the wake-up jiggle once when the page loads (default: true) */
  jiggleOnLoad?: boolean
}

export function BrandLogo({
  className,
  mode = 'hover',
  jiggleOnLoad = true,
}: BrandLogoProps) {
  const [clicked, setClicked] = useState(false)
  const [isIntro, setIsIntro] = useState(mode === 'hover' && jiggleOnLoad)

  useEffect(() => {
    if (!isIntro) return
    const timer = setTimeout(() => setIsIntro(false), 1800)
    return () => clearTimeout(timer)
  }, [isIntro])

  const handleClick = () => {
    if (mode === 'static') return
    setClicked(false)
    requestAnimationFrame(() => setClicked(true))
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      aria-hidden="true"
      onClick={handleClick}
      onAnimationEnd={(e) => {
        if (e.animationName === 'nd-click-react') {
          setClicked(false)
        }
      }}
      className={cn(
        'shrink-0 overflow-visible select-none',
        mode === 'hover' && 'nd-logo-hover',
        (mode === 'intro' || isIntro) && 'nd-logo-intro',
        mode === 'expressive' && 'nd-logo-expressive',
        clicked && 'nd-logo-clicked',
        className,
      )}
    >
      <style>{`
        .nd-antenna-left,
        .nd-antenna-right,
        .nd-left-legs,
        .nd-right-legs,
        .nd-wing-left,
        .nd-wing-right,
        .nd-body,
        .nd-code {
          transform-box: fill-box;
          transform-origin: center;
        }

        .nd-antenna-left { transform-origin: 232px 142px; }
        .nd-antenna-right { transform-origin: 280px 142px; }
        .nd-wing-left { transform-origin: 250px 202px; }
        .nd-wing-right { transform-origin: 262px 202px; }

        /* HOVER MODE — calm at rest, wakes up once on hover */
        .group:hover .nd-logo-hover .nd-antenna-left,
        .nd-logo-hover:hover .nd-antenna-left {
          animation: nd-twitch-left 0.55s ease-in-out 1;
        }
        .group:hover .nd-logo-hover .nd-antenna-right,
        .nd-logo-hover:hover .nd-antenna-right {
          animation: nd-twitch-right 0.55s ease-in-out 0.08s 1;
        }
        .group:hover .nd-logo-hover .nd-left-legs,
        .nd-logo-hover:hover .nd-left-legs {
          animation: nd-walk-left 0.5s ease-in-out 1;
        }
        .group:hover .nd-logo-hover .nd-right-legs,
        .nd-logo-hover:hover .nd-right-legs {
          animation: nd-walk-right 0.5s ease-in-out 0.1s 1;
        }
        .group:hover .nd-logo-hover .nd-wing-left,
        .nd-logo-hover:hover .nd-wing-left {
          animation: nd-wing-left-flutter 0.55s ease-in-out 1;
        }
        .group:hover .nd-logo-hover .nd-wing-right,
        .nd-logo-hover:hover .nd-wing-right {
          animation: nd-wing-right-flutter 0.55s ease-in-out 1;
        }
        .group:hover .nd-logo-hover .nd-body,
        .group:hover .nd-logo-hover .nd-code,
        .nd-logo-hover:hover .nd-body,
        .nd-logo-hover:hover .nd-code {
          animation: nd-settle-bounce 0.55s cubic-bezier(0.34, 1.56, 0.64, 1) 1;
        }

        /* INTRO / LOAD JIGGLE — plays once on load, then settles */
        .nd-logo-intro {
          animation: nd-load-jiggle 1.2s ease-in-out 0.2s 1;
        }
        .nd-logo-intro .nd-antenna-left {
          animation: nd-twitch-left 0.55s ease-in-out 0.2s 2;
        }
        .nd-logo-intro .nd-antenna-right {
          animation: nd-twitch-right 0.55s ease-in-out 0.28s 2;
        }
        .nd-logo-intro .nd-left-legs {
          animation: nd-walk-left 0.45s ease-in-out 0.2s 3;
        }
        .nd-logo-intro .nd-right-legs {
          animation: nd-walk-right 0.45s ease-in-out 0.28s 3;
        }
        .nd-logo-intro .nd-body,
        .nd-logo-intro .nd-code {
          animation: nd-settle-bounce 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s 2;
        }

        /* CLICK MODE — quick debugging squash & shake */
        .nd-logo-clicked {
          animation: nd-click-react 0.4s cubic-bezier(0.36, 0.07, 0.19, 0.97) 1;
        }

        /* EXPRESSIVE MODE — continuous exploring loop (404 page) */
        .nd-logo-expressive {
          animation: nd-look-around 3.2s ease-in-out infinite;
        }
        .nd-logo-expressive .nd-antenna-left {
          animation: nd-twitch-left 1.6s ease-in-out infinite;
        }
        .nd-logo-expressive .nd-antenna-right {
          animation: nd-twitch-right 1.6s ease-in-out 0.25s infinite;
        }
        .nd-logo-expressive .nd-left-legs {
          animation: nd-walk-left 0.9s ease-in-out infinite alternate;
        }
        .nd-logo-expressive .nd-right-legs {
          animation: nd-walk-right 0.9s ease-in-out infinite alternate-reverse;
        }
        .nd-logo-expressive .nd-wing-left {
          animation: nd-wing-left-flutter 2.8s ease-in-out infinite;
        }
        .nd-logo-expressive .nd-wing-right {
          animation: nd-wing-right-flutter 2.8s ease-in-out infinite;
        }
        .nd-logo-expressive .nd-body,
        .nd-logo-expressive .nd-code {
          animation: nd-crawl-bob 1.2s ease-in-out infinite;
        }
        .nd-logo-expressive .nd-code {
          animation: nd-crawl-bob 1.2s ease-in-out infinite, nd-code-pulse 2.4s ease-in-out infinite;
        }

        @keyframes nd-load-jiggle {
          0%, 100% { transform: rotate(0deg) scale(1); }
          15%      { transform: rotate(-8deg) scale(1.06); }
          30%      { transform: rotate(8deg) scale(1.06); }
          45%      { transform: rotate(-6deg) scale(1.04); }
          60%      { transform: rotate(6deg) scale(1.04); }
          75%      { transform: rotate(-3deg) scale(1.02); }
        }
        @keyframes nd-twitch-left {
          0%, 100% { transform: rotate(0deg); }
          30%      { transform: rotate(-14deg); }
          60%      { transform: rotate(6deg); }
        }
        @keyframes nd-twitch-right {
          0%, 100% { transform: rotate(0deg); }
          30%      { transform: rotate(14deg); }
          60%      { transform: rotate(-6deg); }
        }
        @keyframes nd-walk-left {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50%      { transform: translateY(-4px) rotate(-5deg); }
        }
        @keyframes nd-walk-right {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50%      { transform: translateY(-4px) rotate(5deg); }
        }
        @keyframes nd-wing-left-flutter {
          0%, 100% { transform: rotate(0deg); }
          45%      { transform: rotate(-5deg); }
        }
        @keyframes nd-wing-right-flutter {
          0%, 100% { transform: rotate(0deg); }
          45%      { transform: rotate(5deg); }
        }
        @keyframes nd-settle-bounce {
          0%, 100% { transform: translateY(0px); }
          40%      { transform: translateY(-5px); }
        }
        @keyframes nd-crawl-bob {
          0%, 100% { transform: translateY(0px); }
          50%      { transform: translateY(-4px); }
        }
        @keyframes nd-look-around {
          0%, 100% { transform: rotate(0deg) translateY(0px); }
          25%      { transform: rotate(-5deg) translateY(-3px); }
          50%      { transform: rotate(0deg) translateY(0px); }
          75%      { transform: rotate(5deg) translateY(-3px); }
        }
        @keyframes nd-code-pulse {
          0%, 100% { opacity: 1; }
          50%      { opacity: 0.55; }
        }
        @keyframes nd-click-react {
          0%   { transform: scale(1, 1) rotate(0deg); }
          25%  { transform: scale(1.12, 0.88) rotate(-6deg); }
          55%  { transform: scale(0.94, 1.06) rotate(5deg); }
          80%  { transform: scale(1.03, 0.97) rotate(-2deg); }
          100% { transform: scale(1, 1) rotate(0deg); }
        }

        @media (prefers-reduced-motion: reduce) {
          .nd-logo-hover,
          .nd-logo-intro,
          .nd-logo-expressive,
          .nd-logo-clicked,
          .nd-antenna-left,
          .nd-antenna-right,
          .nd-left-legs,
          .nd-right-legs,
          .nd-wing-left,
          .nd-wing-right,
          .nd-body,
          .nd-code {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      {/* Brand Green Circular Badge */}
      <circle cx="256" cy="256" r="256" fill="#007A3D" />

      {/* Left & Right Antennae (independent) */}
      <g
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="14"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path className="nd-antenna-left" d="M 232 142 Q 222 108 192 102" />
        <path className="nd-antenna-right" d="M 280 142 Q 290 108 320 102" />
      </g>

      {/* Left Legs (independent) */}
      <g
        className="nd-left-legs"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="14"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M 192 222 Q 168 205 172 178 L 146 150" />
        <path d="M 164 282 Q 142 292 138 328 L 116 346" />
        <path d="M 178 348 Q 158 362 162 388 L 142 414" />
      </g>

      {/* Right Legs (independent) */}
      <g
        className="nd-right-legs"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="14"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M 320 222 Q 344 205 340 178 L 366 150" />
        <path d="M 348 282 Q 370 292 374 328 L 396 346" />
        <path d="M 334 348 Q 354 362 350 388 L 370 414" />
      </g>

      {/* Head, Thorax & Independent Wings */}
      <g className="nd-body" fill="#FFFFFF">
        <path d="M 224 148 A 34 30 0 0 1 288 148 Q 256 138 224 148 Z" />
        <path d="M 198 196 Q 256 168 314 196 Q 312 160 256 154 Q 200 160 198 196 Z" />
        <path
          className="nd-wing-left"
          d="M 250 202 Q 214 202 192 216 C 164 248 164 334 198 378 C 216 398 236 404 250 404 Z"
        />
        <path
          className="nd-wing-right"
          d="M 262 202 Q 298 202 320 216 C 348 248 348 334 314 378 C 296 398 276 404 262 404 Z"
        />
      </g>

      {/* Code Symbol </> */}
      <g
        className="nd-code"
        fill="none"
        stroke="#007A3D"
        strokeWidth="15"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M 232 276 L 196 300 L 232 324" />
        <path d="M 280 276 L 316 300 L 280 324" />
        <path d="M 266 264 L 246 336" />
      </g>
    </svg>
  )
}