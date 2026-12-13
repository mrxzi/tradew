import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });
gsap.ticker.lagSmoothing(0);

export function BtcIcon({ className = 'h-6 w-6' }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="15" fill="#F7931A" />
      <g transform="translate(0, 0.65)">
        <path
          d="M23.189 14.02c.314-2.096-1.283-3.223-3.465-3.975l.708-2.84-1.728-.43-.69 2.765c-.454-.114-.92-.22-1.385-.326l.695-2.783L15.596 6l-.708 2.839c-.376-.086-.746-.17-1.104-.26l.002-.009-2.384-.595-.46 1.846s1.283.294 1.256.312c.7.175.826.638.805 1.006l-.806 3.235c.048.012.11.03.18.057l-.183-.045-1.13 4.532c-.086.212-.303.531-.793.41.018.025-1.256-.313-1.256-.313l-.858 1.978 2.25.561c.418.105.828.215 1.231.318l-.715 2.872 1.727.43.708-2.84c.472.127.93.245 1.378.357l-.706 2.828 1.728.43.715-2.866c2.948.558 5.164.333 6.097-2.333.752-2.146-.037-3.385-1.588-4.192 1.13-.26 1.98-1.003 2.207-2.538zm-3.95 5.538c-.533 2.147-4.148.986-5.32.695l.95-3.805c1.172.293 4.929.872 4.37 3.11zm.535-5.569c-.487 1.953-3.495.96-4.47.717l.86-3.45c.975.243 4.118.696 3.61 2.733z"
          fill="#FFFFFF"
        />
      </g>
    </svg>
  );
}

export default function PortfolioShowcase() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const leftRef = useRef(null);
  const frameRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      tl.fromTo(
        headerRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'expo.out' }
      )
        .fromTo(
          leftRef.current,
          { opacity: 0, x: -20 },
          { opacity: 1, x: 0, duration: 0.7, ease: 'expo.out' },
          0.1
        )
        .fromTo(
          frameRef.current,
          { opacity: 0, y: 24, scale: 0.975 },
          { opacity: 1, y: 0, scale: 1, duration: 0.85, ease: 'expo.out' },
          0.15
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="portofolio"
      aria-label="Showcase Bitcoin TradeWave"
      className="relative flex w-full items-center justify-center overflow-hidden bg-[#020306] px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* Section Header */}
        <div ref={headerRef} className="mb-8 text-center lg:mb-10 lg:grid lg:grid-cols-12 lg:gap-10 lg:text-left">
          <h2 className="inline-block lg:col-span-8 lg:col-start-5">
            <span className="badge-blue-glossy inline-block rounded-2xl px-6 py-2 text-2xl font-bold tracking-[-0.02em] text-white sm:px-7 sm:py-2.5 sm:text-3xl">
              FUTURES
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Asset Label */}
          <div ref={leftRef} className="flex justify-center lg:col-span-4 lg:justify-start">
            <div className="relative flex items-center gap-3.5 pl-0 lg:pl-8">
              <div className="absolute bottom-0 left-2 top-0 hidden w-px bg-gradient-to-b from-transparent via-[#3B82F6] to-transparent lg:block" />
              <div className="absolute left-2 top-1/2 hidden h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3B82F6] shadow-[0_0_16px_#3B82F6] lg:block" />

              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-amber-400/30 bg-[#1B140A]">
                <BtcIcon className="h-6 w-6" />
              </div>
              <span className="text-lg font-bold tracking-tight text-white">
                Bitcoin
              </span>
            </div>
          </div>

          {/* Right: Clean Bitcoin Profit Screenshot Frame */}
          <div className="relative lg:col-span-8">
            <div
              ref={frameRef}
              className="relative rounded-2xl bg-gradient-to-b from-[#2563EB]/75 via-[#1D4ED8]/25 to-transparent p-[1px] shadow-[0_-18px_70px_rgba(37,99,235,0.22)] will-change-transform"
            >
              <div className="overflow-hidden rounded-2xl bg-white p-2 sm:p-4">
                <img
                  src="/btc-profit.png"
                  alt="Screenshot Profit Bitcoin BTCUSDT Open Long 20x +414.48%"
                  className="max-h-[300px] w-full rounded-xl object-contain sm:max-h-[400px]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
