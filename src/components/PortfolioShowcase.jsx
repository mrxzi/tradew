import React, { useEffect, useRef, useState } from 'react';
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

const FUTURES_ITEMS = [
  {
    id: 'btc',
    name: 'Bitcoin',
    iconBoxClass: 'border-amber-400/30 bg-[#1B140A]',
    icon: <BtcIcon className="h-5 w-5 sm:h-6 sm:w-6" />,
    frameBgClass: 'bg-white',
    src: '/btc-profit.png',
    alt: 'Screenshot Profit Bitcoin BTCUSDT Open Long 20x +414.48%',
  },
  {
    id: 'xaut-pnl',
    name: 'XAUT (Gold)',
    iconBoxClass: 'border-yellow-400/30 bg-[#1A1407]',
    icon: (
      <img
        src="/xaut-logo.png"
        alt="Logo Tether Gold XAUT"
        className="h-5 w-5 object-contain sm:h-6 sm:w-6"
      />
    ),
    frameBgClass: 'bg-[#07090F]',
    src: '/xaut-pnl.jpg',
    alt: 'Screenshot Profit BingX XAUT(GOLD)USDT Perpetual Short 20X +138.33%',
  },
  {
    id: 'hype',
    name: 'HYPE',
    iconBoxClass: 'border-emerald-400/30 bg-[#081917]',
    icon: (
      <img
        src="/hype-logo.png"
        alt="Logo Hyperliquid HYPE"
        className="h-5 w-5 rounded-full object-cover sm:h-6 sm:w-6"
      />
    ),
    frameBgClass: 'bg-[#07090F]',
    src: '/hype-pnl.png',
    alt: 'Screenshot Profit BingX HYPEUSDT Long 40X +195.15%',
  },
];

export default function PortfolioShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const leftRef = useRef(null);
  const frameRef = useRef(null);
  const imgRef = useRef(null);
  const isFirstRender = useRef(true);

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

  useEffect(() => {
    if (!isFirstRender.current && imgRef.current) {
      gsap.fromTo(
        imgRef.current,
        { opacity: 0, y: 8, scale: 0.985 },
        { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: 'expo.out', clearProps: 'transform' }
      );
    }

    isFirstRender.current = false;
  }, [activeIdx]);

  const activeItem = FUTURES_ITEMS[activeIdx];

  return (
    <section
      ref={sectionRef}
      id="portofolio"
      aria-label="Futures tradewaves"
      className="relative flex w-full items-center justify-center overflow-hidden bg-[#020306] px-4 py-14 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* Section Header */}
        <div
          ref={headerRef}
          className="mb-6 text-center sm:mb-8 lg:mb-10 lg:grid lg:grid-cols-12 lg:gap-10 lg:text-left"
        >
          <h2 className="inline-block lg:col-span-8 lg:col-start-5">
            <span className="badge-blue-glossy inline-block rounded-2xl px-5 py-1.5 text-xl font-bold tracking-[-0.02em] text-white sm:px-7 sm:py-2.5 sm:text-3xl">
              FUTURES
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Asset Labels (clean single-row on mobile, vertical stack on desktop) */}
          <div ref={leftRef} className="flex justify-center lg:col-span-4 lg:justify-start">
            <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-2.5 sm:gap-x-5 lg:flex-col lg:items-start lg:gap-4">
              {FUTURES_ITEMS.map((item, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`flex shrink-0 items-center gap-2 whitespace-nowrap py-1 transition-opacity duration-300 cursor-pointer sm:gap-3.5 ${isActive ? 'opacity-100' : 'opacity-40 hover:opacity-75'
                      }`}
                  >
                    <div
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border sm:h-9 sm:w-9 sm:rounded-xl ${item.iconBoxClass}`}
                    >
                      {item.icon}
                    </div>
                    <span className="text-xs font-bold tracking-tight text-white sm:text-base lg:text-lg">
                      {item.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Clean Single Screenshot Frame (no blue border or glow) */}
          <div className="relative flex justify-center lg:col-span-8 lg:justify-start">
            <div
              ref={frameRef}
              className={`w-fit max-w-full overflow-hidden rounded-2xl border border-white/10 p-2 transition-colors duration-300 will-change-transform sm:p-3 ${activeItem.frameBgClass}`}
            >
              <img
                ref={imgRef}
                src={activeItem.src}
                alt={activeItem.alt}
                className="max-h-[360px] w-auto max-w-full rounded-xl object-contain sm:max-h-[500px] lg:max-h-[540px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
