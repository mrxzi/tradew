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
      offsetClass: 'sm:ml-0',
      gradientClass:
        'from-[#262319]/95 via-[#111216]/80 to-[#05070B]/20 border-amber-200/15',
      icon: (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-400/25 bg-gradient-to-br from-[#23190C] to-[#0D0A06] shadow-inner">
          <BtcIcon className="h-7 w-7" />
        </div>
      ),
    },
    {
      symbol: 'WBSA',
      sub: 'BSA Logistics',
      roi: '+855.36%',
      entry: 'Rp148',
      target: 'Rp1,605',
      offsetClass: 'lg:ml-4',
      gradientClass:
        'from-[#2A1115]/95 via-[#140B0E]/85 to-[#05070B]/20 border-red-400/20',
      icon: (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-red-400/25 bg-gradient-to-br from-[#230B0E] to-[#0D0708] shadow-inner">
          <img
            src="/wbsa-logo.png"
            alt="Logo WBSA BSA Logistics"
            className="h-7 w-7 rounded-full object-cover"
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
      offsetClass: 'lg:ml-8',
      gradientClass:
        'from-[#261D13]/95 via-[#14100B]/85 to-[#05070B]/20 border-amber-300/20',
      icon: (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-300/25 bg-gradient-to-br from-[#231A10] to-[#0D0A07] shadow-inner">
          <img
            src="/anda-logo.png"
            alt="Logo ANDA Andalan Artha Primanusa Tbk"
            className="h-7 w-7 rounded-full object-cover"
          />
        </div>
      ),
    },
  ];

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-dvh items-center overflow-hidden bg-[#020306] pt-24 pb-14 sm:pt-32 sm:pb-20"
    >
      {/* Volumetric Blue Backdrop scoped strictly to Home / Hero */}
      <AmbientBackdrop />
      <div className="bg-hero-spotlight pointer-events-none absolute inset-0 z-0" />

      {/* 2-Column Split Hero: Left Cards + Right Headline & CTA */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid w-full grid-cols-1 items-center gap-9 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: 3D Tilted & Right-Faded Alpha Call Cards */}
          <div
            className="order-2 flex flex-col items-center gap-3 sm:gap-4 lg:order-1 lg:col-span-5 lg:items-start"
            style={{ perspective: '1000px' }}
          >
            {alphaCards.map((card, idx) => (
              <div
                key={card.symbol}
                ref={(el) => {
                  cardsRef.current[idx] = el;
                }}
                className={`w-full max-w-[385px] ${card.offsetClass}`}
              >
                <div
                  ref={(el) => {
                    floatRef.current[idx] = el;
                  }}
                >
                  <div
                    style={{
                      transform: 'rotateY(7deg) rotateZ(1.4deg)',
                      WebkitMaskImage:
                        'linear-gradient(to right, black 0%, black 84%, transparent 100%)',
                      maskImage:
                        'linear-gradient(to right, black 0%, black 84%, transparent 100%)',
                    }}
                    className={`relative flex w-full items-center overflow-hidden rounded-xl border bg-gradient-to-r px-3 py-2.5 shadow-[0_14px_35px_rgba(0,0,0,0.55)] transition-transform duration-300 lg:hover:scale-[1.02] sm:px-3.5 ${card.gradientClass}`}
                  >
                    {card.icon}

                    <div className="ml-2.5 min-w-[78px] max-w-[104px] sm:ml-3 sm:min-w-[90px] sm:max-w-[120px]">
                      <p className="text-xs font-bold tracking-tight text-white sm:text-sm">
                        {card.symbol}
                      </p>
                      <p className="truncate text-[10px] text-slate-400 sm:text-[11px]">
                        {card.sub}
                      </p>
                    </div>

                    <div className="mx-2.5 h-8 w-px shrink-0 bg-white/12 sm:mx-3" />

                    <div className="relative z-10 pr-2 sm:pr-6">
                      <p
                        className={`font-mono text-xs font-extrabold tracking-tight tabular-nums sm:text-sm ${
                          card.isPending ? 'text-amber-300' : 'text-[#00FF66]'
                        }`}
                      >
                        {card.roi}
                      </p>
                      {card.isPending ? (
                        <p className="mt-0.5 text-[10px] text-slate-300 sm:text-[11px]">
                          <span className="font-bold text-white">{card.pendingLabel}</span>{' '}
                          <span className="text-slate-400">{card.pendingSub}</span>
                        </p>
                      ) : (
                        <p className="mt-0.5 text-[10px] text-slate-300 tabular-nums sm:text-[11px]">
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
          <div className="order-1 text-center lg:order-2 lg:col-span-7 lg:text-left">
            <h1 className="font-bold tracking-[-0.02em] text-white">
              <span
                ref={headlineRef}
                className="block text-[1.35rem] leading-[1.2] sm:text-4xl lg:text-[2.35rem] xl:text-[2.95rem]"
              >
                Strategi Profit Jutaan Dari
              </span>
              <span
                ref={badgeRef}
                className="badge-blue-glossy mt-2 inline-block rounded-xl px-4 py-1 text-[1.3rem] leading-[1.2] font-bold tracking-[-0.02em] text-white sm:mt-2.5 sm:rounded-2xl sm:px-5 sm:py-1.5 sm:text-4xl lg:text-[2.25rem] xl:text-[2.85rem]"
              >
                Investasi dan Trading
              </span>
            </h1>

            <p
              ref={subRef}
              className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-300/90 sm:mt-5 sm:text-base lg:mx-0"
            >
              Akses riset, edukasi, trade setup, dan komunitas yang membantu kamu membaca market
              dan menyusun keputusan sendiri.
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
