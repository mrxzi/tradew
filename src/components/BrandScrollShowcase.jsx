import React, { useEffect, useRef, useState } from 'react';

const LETTER_PATHS = [
  {
    id: 'T',
    d: 'M 374 85 H 442 V 100 H 416 V 175 H 400 V 100 H 374 Z',
    start: 0.16,
    end: 0.48,
  },
  {
    id: 'W',
    d: 'M 456 85 H 472 L 489 152 L 506 85 H 519 L 536 152 L 553 85 H 568 L 544 175 H 529 L 512 112 L 495 175 H 480 Z',
    start: 0.3,
    end: 0.64,
  },
  {
    id: 'V',
    d: 'M 580 85 H 597 L 618 154 L 639 85 H 656 L 626 175 H 610 Z',
    start: 0.44,
    end: 0.78,
  },
];

const VERTICAL_GUIDES = [374, 442, 456, 568, 580, 656];

function clamp01(val) {
  return Math.max(0, Math.min(1, val));
}

function rangeProgress(progress, start, end) {
  return clamp01((progress - start) / (end - start));
}

export default function BrandScrollShowcase() {
  const containerRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = null;
    let targetProgress = 0;
    let currentProgress = 0;

    const computeTarget = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const leadIn = window.innerHeight * 0.45;
      const totalTravel = Math.max(1, el.offsetHeight - window.innerHeight + leadIn);
      targetProgress = clamp01((leadIn - rect.top) / totalTravel);
    };

    const tick = () => {
      const diff = targetProgress - currentProgress;
      if (Math.abs(diff) > 0.0005) {
        currentProgress += diff * 0.065;
        setProgress(currentProgress);
        rafId = requestAnimationFrame(tick);
      } else {
        currentProgress = targetProgress;
        setProgress(currentProgress);
        rafId = null;
      }
    };

    const onScroll = () => {
      computeTarget();
      if (rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    };

    computeTarget();
    currentProgress = targetProgress;
    setProgress(currentProgress);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  const gridOpacity = rangeProgress(progress, 0.0, 0.25);
  const logoDraw = rangeProgress(progress, 0.04, 0.42);
  const wordFill = rangeProgress(progress, 0.72, 0.94);

  return (
    <section
      ref={containerRef}
      aria-label="TWV TradeWave Brand Scroll Reveal"
      className="relative h-[280vh] bg-[#020306]"
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden px-3 sm:px-4">
        {/* Smooth radial glow without heavy CSS blur filter */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[620px] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300"
          style={{
            opacity: 0.18 + wordFill * 0.45,
            background:
              'radial-gradient(ellipse 55% 50% at 50% 50%, rgba(37, 99, 235, 0.28) 0%, rgba(29, 78, 216, 0.08) 45%, rgba(2, 3, 6, 0) 75%)',
          }}
        />

        <div className="relative w-full max-w-5xl">
          <svg
            viewBox="165 25 570 210"
            className="h-auto w-full scale-[1.14] select-none sm:scale-100"
            fill="none"
          >
            <defs>
              <linearGradient id="guideFadeH" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                <stop offset="15%" stopColor="rgba(255,255,255,0.13)" />
                <stop offset="85%" stopColor="rgba(255,255,255,0.13)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0)" />
              </linearGradient>
              <linearGradient id="guideFadeV" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                <stop offset="22%" stopColor="rgba(255,255,255,0.11)" />
                <stop offset="78%" stopColor="rgba(255,255,255,0.11)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0)" />
              </linearGradient>
              <linearGradient id="guideFadeDiag" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                <stop offset="50%" stopColor="rgba(255,255,255,0.12)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0)" />
              </linearGradient>
            </defs>

            {/* Architectural Blueprint Construction Lines */}
            <g style={{ opacity: gridOpacity * (1 - wordFill * 0.45) }}>
              <line x1="110" y1="85" x2="810" y2="85" stroke="url(#guideFadeH)" strokeWidth="1" />
              <line x1="110" y1="175" x2="810" y2="175" stroke="url(#guideFadeH)" strokeWidth="1" />

              {VERTICAL_GUIDES.map((x) => (
                <line
                  key={x}
                  x1={x}
                  y1="15"
                  x2={x}
                  y2="245"
                  stroke="url(#guideFadeV)"
                  strokeWidth="1"
                />
              ))}

              {/* Diagonal X-guide lines centered behind the emblem */}
              <line
                x1="175"
                y1="10"
                x2="415"
                y2="250"
                stroke="url(#guideFadeDiag)"
                strokeWidth="1"
              />
              <line
                x1="415"
                y1="10"
                x2="175"
                y2="250"
                stroke="url(#guideFadeDiag)"
                strokeWidth="1"
              />
            </g>

            {/* 3 Simple Slanted Lines Emblem centered to the left of TWV */}
            <g
              transform="translate(230, 68) scale(3.45)"
              style={{ opacity: logoDraw > 0.005 ? 1 : 0 }}
            >
              <path
                d="M6 25L15 9"
                pathLength="1"
                stroke={`rgba(255,255,255,${0.25 + logoDraw * 0.75})`}
                strokeWidth="4.2"
                strokeLinecap="round"
                strokeDasharray="1 2"
                strokeDashoffset={1 - logoDraw}
              />
              <path
                d="M13.5 27L23.5 7"
                pathLength="1"
                stroke={`rgba(255,255,255,${0.25 + logoDraw * 0.75})`}
                strokeWidth="4.2"
                strokeLinecap="round"
                strokeDasharray="1 2"
                strokeDashoffset={1 - logoDraw}
              />
              <path
                d="M21 27L30 11"
                pathLength="1"
                stroke={`rgba(255,255,255,${0.25 + logoDraw * 0.75})`}
                strokeWidth="4.2"
                strokeLinecap="round"
                strokeDasharray="1 2"
                strokeDashoffset={1 - logoDraw}
              />
            </g>

            {/* TWV Blueprint Wireframe-to-Solid Lettering */}
            {LETTER_PATHS.map((letter) => {
              const draw = rangeProgress(progress, letter.start, letter.end);
              return (
                <path
                  key={letter.id}
                  d={letter.d}
                  fillRule="evenodd"
                  pathLength="1"
                  stroke="rgba(255, 255, 255, 0.92)"
                  strokeOpacity={draw > 0.005 ? 1 : 0}
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                  strokeDasharray="1 2"
                  strokeDashoffset={1 - draw}
                  fill={`rgba(255, 255, 255, ${wordFill})`}
                />
              );
            })}
          </svg>
        </div>
      </div>
    </section>
  );
}
