import React, { useEffect, useState } from 'react';
import { BRAND_NAME } from '../data/landingData';

export function BrandLogo({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <path
        d="M6 25L15 9"
        stroke="#FFFFFF"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M13.5 27L23.5 7"
        stroke="#FFFFFF"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M21 27L30 11"
        stroke="#FFFFFF"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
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
        className={`relative mx-auto flex items-center justify-between rounded-2xl transition-[max-width,padding,transform] duration-[850ms] ${
          scrolled
            ? 'max-w-6xl translate-y-0.5 px-4 py-2.5 sm:px-6 sm:py-3.5'
            : 'max-w-7xl translate-y-0 px-4 py-3 sm:px-6 sm:py-4'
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
          <BrandLogo className="h-7 w-7 sm:h-8 sm:w-8" />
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
