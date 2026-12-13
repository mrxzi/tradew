import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BRAND_LOGO_PATHS } from './Navbar';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });
gsap.ticker.lagSmoothing(0);

const LETTER_PATHS = [
  {
    id: 'T',
    d: 'M 374 85 H 442 V 100 H 416 V 175 H 400 V 100 H 374 Z',
  },
  {
    id: 'W',
    d: 'M 456 85 H 472 L 489 152 L 506 85 H 519 L 536 152 L 553 85 H 568 L 544 175 H 529 L 512 112 L 495 175 H 480 Z',
  },
  {
    id: 'V',
    d: 'M 580 85 H 597 L 618 154 L 639 85 H 656 L 626 175 H 610 Z',
  },
];

const VERTICAL_GUIDES = [374, 442, 456, 568, 580, 656];

export default function BrandScrollShowcase() {
  const sectionRef = useRef(null);
  const svgWrapRef = useRef(null);
  const gridRef = useRef(null);
  const glowRef = useRef(null);
  const logoLinesRef = useRef([]);
  const lettersRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const logoPaths = logoLinesRef.current.filter(Boolean);
      const letterPaths = lettersRef.current.filter(Boolean);

      gsap.set(svgWrapRef.current, { scale: 0.93 });
      gsap.set(gridRef.current, { opacity: 0 });
      gsap.set(glowRef.current, { opacity: 0.14, scale: 0.9 });
      gsap.set(logoPaths, { strokeDashoffset: 1, opacity: 0, fillOpacity: 0 });
      gsap.set(letterPaths, { strokeDashoffset: 1, strokeOpacity: 0, fillOpacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=2200',
          pin: true,
          scrub: 1.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Gentle continuous cinematic scale forward
      tl.to(
        svgWrapRef.current,
        { scale: 1.02, duration: 3.8, ease: 'power1.inOut' },
        0
      );

      // Step 1: Blueprint construction grid fades in
      tl.to(gridRef.current, { opacity: 1, duration: 0.85, ease: 'power2.out' }, 0);

      // Step 2: Wave-W logo outlines draw smoothly then fill white
      tl.set(logoPaths, { opacity: 1 }, 0.28);
      tl.to(
        logoPaths,
        {
          strokeDashoffset: 0,
          duration: 1.2,
          stagger: 0.18,
          ease: 'power2.inOut',
        },
        0.28
      );
      tl.to(
        logoPaths,
        {
          fillOpacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power2.out',
        },
        1.45
      );

      // Step 3: T -> W -> V wireframe outline draws stroke-by-stroke
      tl.set(letterPaths, { strokeOpacity: 1 }, 0.95);
      tl.to(
        letterPaths,
        {
          strokeDashoffset: 0,
          duration: 1.65,
          stagger: 0.48,
          ease: 'power2.inOut',
        },
        0.95
      );

      // Step 4: Solid white fill illuminates with soft blue halo and blueprint dims softly
      tl.to(
        letterPaths,
        {
          fillOpacity: 1,
          duration: 1.15,
          stagger: 0.14,
          ease: 'power2.out',
        },
        2.85
      );
      tl.to(
        glowRef.current,
        { opacity: 0.7, scale: 1.08, duration: 1.15, ease: 'power2.out' },
        2.85
      );
      tl.to(gridRef.current, { opacity: 0.4, duration: 1.0, ease: 'power1.out' }, 3.05);
      tl.to({}, { duration: 0.55 });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="TWV tradewaves Brand Scroll Reveal"
      className="relative flex h-dvh w-full items-center justify-center overflow-hidden bg-[#020306] px-3 sm:px-4"
    >
      {/* Smooth radial glow without heavy CSS blur filter */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[620px] -translate-x-1/2 -translate-y-1/2"
        style={{
          background:
            'radial-gradient(ellipse 55% 50% at 50% 50%, rgba(37, 99, 235, 0.3) 0%, rgba(29, 78, 216, 0.08) 45%, rgba(2, 3, 6, 0) 75%)',
        }}
      />

      <div ref={svgWrapRef} className="relative w-full max-w-5xl will-change-transform">
        <svg
          viewBox="180 25 530 210"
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
          <g ref={gridRef}>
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

          {/* Rounded Pill-W + Dot Emblem centered to the left of TWV */}
          <g transform="translate(216, 78) scale(1.22)">
            {BRAND_LOGO_PATHS.map((d, idx) => (
              <path
                key={d}
                ref={(el) => {
                  logoLinesRef.current[idx] = el;
                }}
                d={d}
                pathLength="1"
                stroke="rgba(255, 255, 255, 0.94)"
                strokeWidth="1.5"
                strokeLinejoin="round"
                strokeDasharray="1 2"
                strokeDashoffset="1"
                fill="#FFFFFF"
                fillOpacity="0"
              />
            ))}
          </g>

          {/* TWV Blueprint Wireframe-to-Solid Lettering */}
          {LETTER_PATHS.map((letter, idx) => (
            <path
              key={letter.id}
              ref={(el) => {
                lettersRef.current[idx] = el;
              }}
              d={letter.d}
              fillRule="evenodd"
              pathLength="1"
              stroke="rgba(255, 255, 255, 0.92)"
              strokeWidth="1.4"
              strokeLinejoin="round"
              strokeDasharray="1 2"
              strokeDashoffset="1"
              fill="#FFFFFF"
              fillOpacity="0"
            />
          ))}
        </svg>
      </div>
    </section>
  );
}
