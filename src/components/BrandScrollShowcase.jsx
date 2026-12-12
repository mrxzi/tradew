import React, { useEffect, useRef, useState } from 'react';

const LETTER_PATHS = [
  {
    id: 'T',
    d: 'M 280 85 H 346 V 99 H 320 V 175 H 306 V 99 H 280 Z',
    start: 0.16,
    end: 0.5,
  },
  {
    id: 'R',
    d: 'M 362 85 H 404 C 418 85 426 94 426 108 C 426 119 419 127 409 130 L 427 175 H 411 L 395 133 H 376 V 175 H 362 Z M 376 99 V 120 H 401 C 408 120 412 116 412 109.5 C 412 103 408 99 401 99 Z',
    start: 0.22,
    end: 0.56,
  },
  {
    id: 'A',
    d: 'M 472 85 H 486 L 516 175 H 501 L 494 152 H 464 L 457 175 H 442 Z M 479 102 L 468 139 H 490 Z',
    start: 0.28,
    end: 0.62,
  },
  {
    id: 'D',
    d: 'M 532 85 H 566 C 587 85 598 100 598 130 C 598 160 587 175 566 175 H 532 Z M 546 99 V 161 H 565 C 578 161 584 150 584 130 C 584 110 578 99 565 99 Z',
    start: 0.34,
    end: 0.68,
  },
  {
    id: 'E',
    d: 'M 616 85 H 674 V 99 H 630 V 123 H 668 V 136 H 630 V 161 H 674 V 175 H 616 Z',
    start: 0.4,
    end: 0.74,
  },
  {
    id: 'W',
    d: 'M 690 85 H 705 L 721 153 L 737 85 H 750 L 766 153 L 782 85 H 796 L 773 175 H 759 L 743 111 L 727 175 H 713 Z',
    start: 0.46,
    end: 0.8,
  },
];

const VERTICAL_GUIDES = [280, 346, 362, 426, 442, 516, 532, 598, 616, 674, 690, 796];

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

    const updateScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const leadIn = window.innerHeight * 0.35;
      const totalTravel = Math.max(1, el.offsetHeight - window.innerHeight + leadIn);
      const raw = (leadIn - rect.top) / totalTravel;
      setProgress(clamp01(raw));
      rafId = null;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  const gridOpacity = rangeProgress(progress, 0.0, 0.25);
  const logoDraw = rangeProgress(progress, 0.06, 0.45);
  const logoFill = rangeProgress(progress, 0.25, 0.55);
  const wordFill = rangeProgress(progress, 0.68, 0.94);

  return (
    <section
      ref={containerRef}
      aria-label="TRADEW Brand Scroll Reveal"
      className="relative h-[120vh] bg-[#020306] sm:h-[165vh]"
    >
      <div className="sticky top-0 flex h-[76vh] w-full items-center justify-center overflow-hidden px-3 sm:h-screen sm:px-4">
        {/* Subtle ambient radial royal-blue glow behind completed brand */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[220px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[90px] transition-opacity duration-300 sm:h-[320px] sm:w-[680px] sm:blur-[120px]"
          style={{
            opacity: 0.15 + wordFill * 0.4,
            background:
              'radial-gradient(circle, rgba(37, 99, 235, 0.35) 0%, rgba(2, 3, 6, 0) 72%)',
          }}
        />

        <div className="relative w-full max-w-6xl">
          <svg
            viewBox="60 20 800 220"
            className="h-auto w-full select-none"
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
              {/* Cap-height & Baseline horizontal guides */}
              <line x1="60" y1="85" x2="860" y2="85" stroke="url(#guideFadeH)" strokeWidth="1" />
              <line x1="60" y1="175" x2="860" y2="175" stroke="url(#guideFadeH)" strokeWidth="1" />

              {/* Vertical letter-stem construction lines */}
              {VERTICAL_GUIDES.map((x) => (
                <line
                  key={x}
                  x1={x}
                  y1="10"
                  x2={x}
                  y2="250"
                  stroke="url(#guideFadeV)"
                  strokeWidth="1"
                />
              ))}

              {/* Diagonal X-guide lines across the emblem */}
              <line
                x1="40"
                y1="5"
                x2="295"
                y2="255"
                stroke="url(#guideFadeDiag)"
                strokeWidth="1"
              />
              <line
                x1="315"
                y1="5"
                x2="60"
                y2="255"
                stroke="url(#guideFadeDiag)"
                strokeWidth="1"
              />
            </g>

            {/* TRADEW 3-Wave Emblem scaled on the left */}
            <g transform="translate(118, 68) scale(3.45)">
              <path
                d="M5.2 16.5C7.6 10.6 14.5 11.4 18.8 5.4L21.9 7.9C17.4 14.2 10.7 13.7 8.4 19.3L5.2 16.5Z"
                pathLength="1"
                stroke="rgba(255,255,255,0.9)"
                strokeWidth="0.45"
                strokeDasharray="1"
                strokeDashoffset={1 - logoDraw}
                fill={`rgba(255, 255, 255, ${logoFill})`}
              />
              <path
                d="M9.4 22.8C12.2 16.2 20.1 17.1 24.8 10.2L27.9 12.8C23.1 19.8 15.2 19.1 12.6 25.5L9.4 22.8Z"
                pathLength="1"
                stroke="rgba(255,255,255,0.9)"
                strokeWidth="0.45"
                strokeDasharray="1"
                strokeDashoffset={1 - logoDraw}
                fill={`rgba(255, 255, 255, ${logoFill})`}
              />
              <path
                d="M15.8 27.6C18.6 21.5 25.4 22.2 29.5 16.2L32.6 18.8C28.4 24.9 21.6 24.4 19.0 30.2L15.8 27.6Z"
                pathLength="1"
                stroke="rgba(255,255,255,0.9)"
                strokeWidth="0.45"
                strokeDasharray="1"
                strokeDashoffset={1 - logoDraw}
                fill={`rgba(255, 255, 255, ${logoFill})`}
              />
            </g>

            {/* TRADEW Blueprint Wireframe-to-Solid Lettering */}
            {LETTER_PATHS.map((letter) => {
              const draw = rangeProgress(progress, letter.start, letter.end);
              return (
                <path
                  key={letter.id}
                  d={letter.d}
                  fillRule="evenodd"
                  pathLength="1"
                  stroke="rgba(255, 255, 255, 0.92)"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                  strokeDasharray="1"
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
