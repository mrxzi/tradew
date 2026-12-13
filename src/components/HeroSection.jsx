import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';
import AmbientBackdrop from './AmbientBackdrop';
import { BTC_ENTRY_USD, useLiveBtcPrice } from '../hooks/useLiveBtcPrice';
import { BtcIcon } from './PortfolioShowcase';

function formatLiveUsd(value) {
  return `$${Math.round(value).toLocaleString('en-US')}`;
}

function formatRoi(entry, current, leverage = 1) {
  const pct = ((current - entry) / entry) * 100 * leverage;
  const sign = pct >= 0 ? '+' : '';
  return `${sign}${pct.toFixed(2)}%`;
}

export default function HeroSection({ onOpenAuth }) {
  const btcPrice = useLiveBtcPrice();
  const heroRef = useRef(null);
  const cardsRef = useRef([]);
  const floatRef = useRef([]);
  const headlineRef = useRef(null);
  const badgeRef = useRef(null);
  const subRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = cardsRef.current.filter(Boolean);
      const floats = floatRef.current.filter(Boolean);

      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });

      tl.fromTo(
        headlineRef.current,
        { opacity: 0, y: 26 },
        { opacity: 1, y: 0, duration: 0.9 },
        0.05
      )
        .fromTo(
          badgeRef.current,
          { opacity: 0, y: 22, scale: 0.94 },
          { opacity: 1, y: 0, scale: 1, duration: 0.9 },
          0.18
        )
        .fromTo(
          subRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.8 },
          0.3
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.8 },
          0.42
        )
        .fromTo(
          cards,
          { opacity: 0, x: -32, y: 14 },
          { opacity: 1, x: 0, y: 0, duration: 0.95, stagger: 0.12 },
          0.12
        );

      // Gentle independent ambient float on desktop only (zero scroll interference)
      if (window.matchMedia('(min-width: 1024px)').matches) {
        floats.forEach((el, idx) => {
          gsap.to(el, {
            y: -5,
            duration: 2.8 + idx * 0.4,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: 0.8 + idx * 0.35,
          });
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const alphaCards = [
    {
      symbol: 'BTC',
      sub: 'Bitcoin',
      roi: formatRoi(BTC_ENTRY_USD, btcPrice, 20),
      entry: '$42K',
      target: formatLiveUsd(btcPrice),
      offsetClass: 'lg:ml-3',
      gradientClass:
        'from-[#262319]/95 via-[#111216]/80 to-[#05070B]/20 border-amber-200/15',
      icon: (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-400/25 bg-gradient-to-br from-[#23190C] to-[#0D0A06] shadow-inner sm:h-14 sm:w-14">
          <BtcIcon className="h-6 w-6 sm:h-9 sm:w-9" />
        </div>
      ),
    },
    {
      symbol: 'WBSA',
      sub: 'BSA Logistics',
      roi: '+855.36%',
      entry: 'Rp148',
      target: 'Rp1,605',
      offsetClass: 'lg:ml-0',
      gradientClass:
        'from-[#2A1115]/95 via-[#140B0E]/85 to-[#05070B]/20 border-red-400/20',
      icon: (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-red-400/25 bg-gradient-to-br from-[#230B0E] to-[#0D0708] shadow-inner sm:h-14 sm:w-14">
          <img
            src="/wbsa-logo.png"
            alt="Logo WBSA BSA Logistics"
            className="h-6 w-6 rounded-full object-cover sm:h-9 sm:w-9"
          />
        </div>
      ),
    },
    {
      symbol: 'ANDA',
      sub: 'Andalan Artha Primanusa Tbk',
      roi: 'Upcoming',
      isPending: true,
      pendingLabel: 'Launch',
      pendingSub: 'Senin Ini',
      offsetClass: 'lg:ml-6',
      gradientClass:
        'from-[#261D13]/95 via-[#14100B]/85 to-[#05070B]/20 border-amber-300/20',
      icon: (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-300/25 bg-gradient-to-br from-[#231A10] to-[#0D0A07] shadow-inner sm:h-14 sm:w-14">
          <img
            src="/anda-logo.png"
            alt="Logo ANDA Andalan Artha Primanusa Tbk"
            className="h-6 w-6 rounded-full object-cover sm:h-9 sm:w-9"
          />
        </div>
      ),
    },
  ];

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-dvh items-center overflow-hidden bg-[#020306] pt-22 pb-12 sm:pt-32 sm:pb-20"
    >
      {/* Volumetric Blue Backdrop scoped strictly to Home / Hero */}
      <AmbientBackdrop />
      <div className="bg-hero-spotlight pointer-events-none absolute inset-0 z-0" />

      {/* 2-Column Split Hero: Left Cards + Right Headline & CTA */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid w-full grid-cols-1 items-center gap-7 sm:gap-9 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: 3D Inward-Receding & Right-Faded Alpha Cards */}
          <div className="relative order-2 flex flex-col items-center gap-3 sm:gap-5 lg:order-1 lg:col-span-6 lg:items-start">
            {/* Soft blue atmospheric depth behind receding right edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 top-1/2 hidden h-[380px] w-[280px] -translate-y-1/2 lg:block"
              style={{
                background:
                  'radial-gradient(ellipse 65% 60% at 60% 50%, rgba(37, 99, 235, 0.28) 0%, rgba(29, 78, 216, 0.08) 50%, transparent 80%)',
              }}
            />

            {alphaCards.map((card, idx) => (
              <div
                key={card.symbol}
                ref={(el) => {
                  cardsRef.current[idx] = el;
                }}
                className={`relative z-10 w-full max-w-[480px] sm:max-w-[540px] ${card.offsetClass}`}
              >
                <div
                  ref={(el) => {
                    floatRef.current[idx] = el;
                  }}
                >
                  <div
                    className={`hero-card-3d relative flex w-full items-center overflow-hidden rounded-2xl border bg-gradient-to-r px-3 py-2.5 pr-4 shadow-[0_18px_40px_rgba(0,0,0,0.65)] transition-transform duration-300 sm:px-5 sm:py-4 sm:pr-14 ${card.gradientClass}`}
                  >
                    {card.icon}

                    <div className="ml-2.5 min-w-[70px] max-w-[96px] sm:ml-4 sm:min-w-[112px] sm:max-w-[148px]">
                      <p className="text-sm font-bold tracking-tight text-white sm:text-lg">
                        {card.symbol}
                      </p>
                      <p className="truncate text-[10.5px] text-slate-400 sm:text-[13px]">
                        {card.sub}
                      </p>
                    </div>

                    <div className="mx-2.5 h-8 w-px shrink-0 bg-white/12 sm:mx-4 sm:h-10" />

                    <div className="relative z-10 min-w-0 pr-1 sm:pr-4">
                      <p
                        className={`font-mono text-sm font-extrabold tracking-tight tabular-nums sm:text-lg ${
                          card.isPending ? 'text-amber-300' : 'text-[#00FF66]'
                        }`}
                      >
                        {card.roi}
                      </p>
                      {card.isPending ? (
                        <p className="mt-0.5 whitespace-nowrap text-[10.5px] text-slate-300 sm:text-[13px]">
                          <span className="font-bold text-white">{card.pendingLabel}</span>{' '}
                          <span className="text-slate-400">{card.pendingSub}</span>
                        </p>
                      ) : (
                        <p className="mt-0.5 whitespace-nowrap text-[10.5px] text-slate-300 tabular-nums sm:text-[13px]">
                          <span className="font-bold text-white">Entry</span>{' '}
                          <span className="text-slate-400">in {card.entry} &gt;</span>{' '}
                          <span className="font-bold text-white">{card.target}</span>
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Headline, Subheadline & CTAs */}
          <div className="order-1 text-center lg:order-2 lg:col-span-6 lg:text-left">
            <h1 className="font-bold tracking-[-0.02em] text-white">
              <span
                ref={headlineRef}
                className="block text-[1.35rem] leading-[1.2] sm:text-4xl lg:text-[2.05rem] xl:text-[2.7rem]"
              >
                Strategi Profit Jutaan Dari
              </span>
              <span
                ref={badgeRef}
                className="badge-blue-glossy mt-2 inline-block rounded-xl px-4 py-1 text-[1.3rem] leading-[1.2] font-bold tracking-[-0.02em] text-white sm:mt-2.5 sm:rounded-2xl sm:px-5 sm:py-1.5 sm:text-4xl lg:text-[1.95rem] xl:text-[2.6rem]"
              >
                Investasi dan Trading
              </span>
            </h1>

            <p
              ref={subRef}
              className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-300/90 sm:mt-5 sm:text-base lg:mx-0"
            >
              Belajar membaca arah market saham dan crypto secara bertahap bersama komunitas—saling
              bertukar riset, sudut pandang, dan strategi yang terukur.
            </p>

            <div
              ref={ctaRef}
              className="mt-7 flex justify-center sm:mt-8 lg:justify-start"
            >
              <button
                type="button"
                onClick={() => onOpenAuth('signup')}
                className="group btn-blue-glossy inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold tracking-wide cursor-pointer sm:w-auto sm:px-7"
              >
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white text-[#1D4ED8] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-3 w-3 stroke-[3]" />
                </span>
                Gabung Sekarang
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Seamless multi-stop bottom fade into #020306 (zero seam) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-44 bg-gradient-to-t from-[#020306] via-[#020306]/75 to-transparent"
      />
    </section>
  );
}
