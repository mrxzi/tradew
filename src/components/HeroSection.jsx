import React, { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import AmbientBackdrop from './AmbientBackdrop';

const BTC_ENTRY_USD = 42000;
const FALLBACK_BTC_USD = 47700;

function formatLiveUsd(value) {
  return `$${Math.round(value).toLocaleString('en-US')}`;
}

function formatRoi(entry, current) {
  const pct = ((current - entry) / entry) * 100;
  const sign = pct >= 0 ? '+' : '';
  return `${sign}${pct.toFixed(2)}%`;
}

export default function HeroSection({ onOpenAuth }) {
  const [btcPrice, setBtcPrice] = useState(FALLBACK_BTC_USD);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let rafId = null;
    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(() => {
          setScrollY(Math.min(window.scrollY, 500));
          rafId = null;
        });
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    let active = true;
    let timerId = null;
    let consecutiveFailures = 0;

    async function fetchLiveBtc() {
      if (document.hidden) {
        scheduleNext(5000);
        return;
      }

      try {
        const res = await fetch('/api/indodax/api/ticker/btcusdt', {
          signal: AbortSignal.timeout ? AbortSignal.timeout(5000) : undefined,
        });
        if (!res.ok) throw new Error('bad-status');
        const json = await res.json();
        const parsed = Number(json?.ticker?.last);
        if (active && Number.isFinite(parsed) && parsed > 0) {
          consecutiveFailures = 0;
          setBtcPrice(parsed);
        }
      } catch {
        consecutiveFailures += 1;
      }

      // Back off up to 30s when server is unreachable to avoid console spam
      const nextDelay = Math.min(30000, 5000 * Math.pow(2, consecutiveFailures));
      scheduleNext(nextDelay);
    }

    function scheduleNext(delay) {
      if (!active) return;
      timerId = setTimeout(fetchLiveBtc, delay);
    }

    fetchLiveBtc();

    return () => {
      active = false;
      if (timerId) clearTimeout(timerId);
    };
  }, []);

  const alphaCards = [
    {
      symbol: 'BTC',
      sub: 'Bitcoin',
      roi: formatRoi(BTC_ENTRY_USD, btcPrice),
      entry: '$42K',
      target: formatLiveUsd(btcPrice),
      offsetClass: 'sm:ml-0',
      gradientClass:
        'from-[#262319]/95 via-[#111216]/80 to-[#05070B]/20 border-amber-200/15',
      icon: (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-400/25 bg-gradient-to-br from-[#23190C] to-[#0D0A06] shadow-inner">
          <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
            <circle cx="16" cy="16" r="13" fill="#F7931A" />
            <path
              d="M20.6 14.3c.3-1.9-1.2-2.9-3.2-3.6l.6-2.6-1.6-.4-.6 2.5c-.4-.1-.9-.2-1.3-.3l.6-2.5-1.6-.4-.6 2.6c-.3-.1-.7-.2-1-.2l-2.2-.5-.4 1.7s1.2.3 1.2.3c.6.2.7.6.7.9l-.7 3c0 0 .1 0 .2.1h-.2l-1 4.1c-.1.2-.3.5-.7.4 0 0-1.2-.3-1.2-.3l-.8 1.8 2.1.5c.4.1.8.2 1.2.3l-.7 2.6 1.6.4.6-2.6c.4.1.9.2 1.3.3l-.6 2.6 1.6.4.7-2.6c2.7.5 4.7.3 5.5-2.1.7-1.9 0-3.1-1.4-3.8 1-.2 1.8-.9 2-2.3zm-3.6 5c-.5 1.9-3.7.9-4.7.6l.8-3.4c1 .3 4.4.8 3.9 2.8zm.5-5c-.4 1.8-3.1.9-4 .6l.8-3.1c.9.2 3.7.7 3.2 2.5z"
              fill="#FFFFFF"
            />
          </svg>
        </div>
      ),
    },
    {
      symbol: 'WBSA',
      sub: 'BSA Logistics',
      roi: '+200%',
      entry: 'Rp148',
      target: 'Rp444',
      offsetClass: 'sm:ml-4',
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
      roi: '+267.7%',
      entry: 'Rp189',
      target: 'Rp695',
      offsetClass: 'sm:ml-8',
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
    <section className="relative flex min-h-screen items-center overflow-hidden bg-[#020306] pt-24 pb-14 sm:pt-32 sm:pb-20">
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
                className={`animate-hero-enter w-full max-w-[385px] ${card.offsetClass}`}
                style={{ animationDelay: `${idx * 110}ms` }}
              >
                <div
                  style={{
                    transform: `translate3d(0, ${-scrollY * (0.04 + idx * 0.025)}px, 0) rotateY(7deg) rotateZ(1.4deg)`,
                    WebkitMaskImage:
                      'linear-gradient(to right, black 0%, black 74%, transparent 100%)',
                    maskImage:
                      'linear-gradient(to right, black 0%, black 74%, transparent 100%)',
                  }}
                  className={`relative flex w-full items-center overflow-hidden rounded-xl border bg-gradient-to-r px-3 py-2.5 shadow-[0_14px_35px_rgba(0,0,0,0.55)] transition-transform duration-300 hover:scale-[1.02] sm:px-3.5 ${card.gradientClass}`}
                >
                  {card.icon}

                  <div className="ml-2.5 min-w-[78px] max-w-[104px] sm:ml-3 sm:min-w-[90px] sm:max-w-[120px]">
                    <p className="text-xs font-bold tracking-tight text-white sm:text-sm">{card.symbol}</p>
                    <p className="truncate text-[10px] text-slate-400 sm:text-[11px]">{card.sub}</p>
                  </div>

                  <div className="mx-2.5 h-8 w-px shrink-0 bg-white/12 sm:mx-3" />

                  <div className="relative z-10 pr-2 sm:pr-6">
                    <p className="font-mono text-xs font-extrabold tracking-tight text-[#00FF66] tabular-nums sm:text-sm">
                      {card.roi}
                    </p>
                    <p className="mt-0.5 text-[10px] text-slate-300 tabular-nums sm:text-[11px]">
                      <span className="font-bold text-white">Calls</span>{' '}
                      <span className="text-slate-400">in {card.entry} &gt;</span>{' '}
                      <span className="font-bold text-white">{card.target}</span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Headline, Subheadline & CTAs */}
          <div
            className="order-1 text-center transition-opacity duration-200 lg:order-2 lg:col-span-7 lg:text-left"
            style={{
              transform: `translate3d(0, ${-scrollY * 0.05}px, 0)`,
              opacity: Math.max(0.25, 1 - scrollY / 620),
            }}
          >
            <h1 className="text-[1.7rem] font-bold leading-[1.3] tracking-[-0.02em] text-white sm:text-5xl sm:leading-[1.25] lg:text-[3.25rem]">
              <span
                className="animate-hero-enter inline-block"
                style={{ animationDelay: '80ms' }}
              >
                Strategi Profit Miliaran
              </span>{' '}
              <span
                className="animate-hero-enter badge-blue-glossy my-1 inline-block rounded-xl px-3.5 py-1 font-bold tracking-[-0.02em] text-white sm:rounded-2xl sm:px-5 sm:py-1.5"
                style={{ animationDelay: '180ms' }}
              >
                Investasi dan Trading
              </span>
            </h1>

            <p
              className="animate-hero-enter mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-300/90 sm:mt-5 sm:text-base lg:mx-0"
              style={{ animationDelay: '280ms' }}
            >
              Akses riset, edukasi, trade setup, dan komunitas yang membantu kamu membaca market
              dan menyusun keputusan sendiri.
            </p>

            <div
              className="animate-hero-enter mt-7 flex justify-center sm:mt-8 lg:justify-start"
              style={{ animationDelay: '380ms' }}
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
