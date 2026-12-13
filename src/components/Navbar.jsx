import React, { useEffect, useState } from 'react';
import { BRAND_NAME } from '../data/landingData';

export const BRAND_LOGO_PATHS = [
  'M16.56 26.6A10.5 10.5 0 0 1 35.44 17.4L55.6 58.74A10.5 10.5 0 0 1 36.73 67.95Z',
  'M48.56 26.6A10.5 10.5 0 0 1 67.44 17.4L87.6 58.74A10.5 10.5 0 0 1 68.73 67.95Z',
  'M76.5 22A10.5 10.5 0 1 0 97.5 22A10.5 10.5 0 1 0 76.5 22Z',
];

export function BrandLogo({ className = 'h-7 w-auto' }) {
  return (
    <svg viewBox="9.5 6 94 73" fill="none" className={className} aria-hidden="true">
      {BRAND_LOGO_PATHS.map((d) => (
        <path key={d} d={d} fill="#FFFFFF" />
      ))}
    </svg>
  );
}

export default function Navbar({ onOpenAuth }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4 lg:px-8">
      <div
        style={{
          transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className={`relative mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-3.5 py-2.5 transition-transform duration-[850ms] will-change-transform sm:px-6 sm:py-4 ${
          scrolled ? 'translate-y-0.5 scale-[0.95]' : 'translate-y-0 scale-100'
        }`}
      >
        {/* Separate GPU-composited Liquid Glass background layer */}
        <div
          aria-hidden="true"
          style={{
            transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className={`liquid-glass-surface pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-[850ms] ${
            scrolled ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Logo & Brand */}
        <a
          href="#"
          style={{
            transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className={`relative z-10 flex items-center gap-2 transition-transform duration-[850ms] sm:gap-3 ${
            scrolled ? 'scale-[0.985]' : 'scale-100'
          }`}
        >
          <BrandLogo className="h-6 w-auto shrink-0 sm:h-7" />
          <span className="text-lg font-extrabold tracking-tight text-white sm:text-xl">
            {BRAND_NAME}
          </span>
        </a>

        {/* Login & Sign Up (accessible cleanly on mobile & desktop) */}
        <div
          style={{
            transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className={`relative z-10 flex items-center transition-all duration-[850ms] ${
            scrolled ? 'gap-2 sm:gap-4 scale-[0.985]' : 'gap-2.5 sm:gap-5 scale-100'
          }`}
        >
          <button
            type="button"
            onClick={() => onOpenAuth('login')}
            className="px-2.5 py-1.5 text-xs font-semibold text-white/90 transition-colors duration-500 hover:text-white cursor-pointer sm:px-4 sm:py-2 sm:text-[15px]"
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => onOpenAuth('signup')}
            className="btn-blue-glossy inline-flex items-center justify-center rounded-xl px-4 py-2 text-xs font-bold transition-all duration-500 sm:px-6 sm:py-2.5 sm:text-[15px] cursor-pointer"
          >
            Sign Up
          </button>
        </div>
      </div>
    </header>
  );
}
