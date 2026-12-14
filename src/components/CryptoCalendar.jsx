import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BrandLogo } from './Navbar';
import { BRAND_NAME } from '../data/landingData';

gsap.registerPlugin(ScrollTrigger);

// US PPI Dec 2026 release: 15 Dec 2026 20:30 WIB (21:30 WITA / 13:30 UTC)
const PPI_RELEASE_UTC_MS = Date.UTC(2026, 11, 15, 13, 30, 0);

function getWitaCalendarDay(nowMs = Date.now()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Makassar',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date(nowMs));

  const map = Object.fromEntries(parts.map((p) => [p.type, Number(p.value)]));
  if (map.year === 2026 && map.month === 12 && map.day >= 14 && map.day <= 20) {
    return map.day;
  }
  return map.year === 2026 && map.month === 12 && map.day < 14 ? 14 : 15;
}

function formatCountdown(targetUtcMs, nowMs) {
  const diff = targetUtcMs - nowMs;
  if (diff <= 0) return 'Sudah Rilis';

  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;

  const pad = (n) => String(n).padStart(2, '0');
  if (days > 0) {
    return `${days}h ${pad(hours)}j ${pad(mins)}m ${pad(secs)}d`;
  }
  return `${pad(hours)}j ${pad(mins)}m ${pad(secs)}d lagi`;
}

function useLiveCountdown(targetUtcMs) {
  const [text, setText] = useState(() => formatCountdown(targetUtcMs, Date.now()));

  useEffect(() => {
    const update = () => setText(formatCountdown(targetUtcMs, Date.now()));
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [targetUtcMs]);

  return text;
}

function UsFlagIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0 overflow-hidden rounded-full" aria-hidden="true">
      <rect width="24" height="24" fill="#FFFFFF" />
      <rect y="0" width="24" height="2" fill="#DC2626" />
      <rect y="4" width="24" height="2" fill="#DC2626" />
      <rect y="8" width="24" height="2" fill="#DC2626" />
      <rect y="12" width="24" height="2" fill="#DC2626" />
      <rect y="16" width="24" height="2" fill="#DC2626" />
      <rect y="20" width="24" height="2" fill="#DC2626" />
      <rect width="12.5" height="12.5" fill="#1E3A8A" />
      <circle cx="3.5" cy="3.5" r="0.8" fill="#FFFFFF" />
      <circle cx="6.5" cy="3.5" r="0.8" fill="#FFFFFF" />
      <circle cx="9.5" cy="3.5" r="0.8" fill="#FFFFFF" />
      <circle cx="5" cy="6.2" r="0.8" fill="#FFFFFF" />
      <circle cx="8" cy="6.2" r="0.8" fill="#FFFFFF" />
      <circle cx="3.5" cy="9" r="0.8" fill="#FFFFFF" />
      <circle cx="6.5" cy="9" r="0.8" fill="#FFFFFF" />
      <circle cx="9.5" cy="9" r="0.8" fill="#FFFFFF" />
    </svg>
  );
}

function StrkIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0 rounded-full" aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill="#16164D" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
      <path
        d="M5.5 14.5C8.5 10.5 13 9.2 18.5 9.8C14.8 11.4 10.5 13.6 7.5 16.5Z"
        fill="#FFFFFF"
      />
      <circle cx="7.5" cy="8.2" r="1.35" fill="#F87171" />
      <circle cx="16.2" cy="15.8" r="1.2" fill="#FBBF24" />
    </svg>
  );
}

function ArbIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
      <polygon
        points="12,1.5 21,6.7 21,17.3 12,22.5 3,17.3 3,6.7"
        fill="#1E293B"
        stroke="#FFFFFF"
        strokeWidth="1.5"
      />
      <path d="M10.4 7.5L6.8 16.2H9L12.5 7.5H10.4Z" fill="#FFFFFF" />
      <path d="M13.6 7.5L11.8 11.9L13.5 16.2H15.8L13.6 7.5Z" fill="#38BDF8" />
    </svg>
  );
}

function PumpIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill="#0A1F18" stroke="rgba(16,185,129,0.35)" strokeWidth="1" />
      <g transform="rotate(-38 12 12)">
        <rect x="6" y="8.5" width="12" height="7" rx="3.5" fill="#FFFFFF" />
        <path d="M6 12C6 10.07 7.57 8.5 9.5 8.5H12V15.5H9.5C7.57 15.5 6 13.93 6 12Z" fill="#34D399" />
      </g>
    </svg>
  );
}

function SeiIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill="#081C24" stroke="rgba(56,189,248,0.28)" strokeWidth="1" />
      <path
        d="M6.5 10.2C8.2 8.7 10.2 8.7 12 10.2C13.8 11.7 15.8 11.7 17.5 10.2"
        stroke="#E2E8F0"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M6.5 14C8.2 12.5 10.2 12.5 12 14C13.8 15.5 15.8 15.5 17.5 14"
        stroke="#38BDF8"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

function DayHeader({ day, label, isToday = false }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <div className="flex items-center gap-2 text-xs">
        <span className="font-mono font-bold text-white">{day}</span>
        <span className="h-3.5 w-px bg-white/20" />
        <span className="font-medium text-slate-400">{label}</span>
      </div>
      {isToday && (
        <span className="text-[11px] font-semibold tracking-tight text-white/75">
          Hari Ini
        </span>
      )}
    </div>
  );
}

function MacroBadge({ title, detail }) {
  return (
    <div className="flex min-h-[60px] flex-col justify-center rounded-xl border border-blue-400/20 bg-[#0E3168]/70 px-3.5 py-2.5">
      <p className="text-xs font-bold leading-snug text-white sm:text-[13px]">{title}</p>
      {detail && <p className="mt-1 text-[11px] text-slate-300">{detail}</p>}
    </div>
  );
}

function CountdownPill({ text }) {
  return (
    <span className="text-xs font-semibold tracking-tight text-white tabular-nums">
      {text}
    </span>
  );
}

export default function CryptoCalendar() {
  const sectionRef = useRef(null);
  const boardRef = useRef(null);
  const ppiCountdown = useLiveCountdown(PPI_RELEASE_UTC_MS);
  const todayDay = getWitaCalendarDay();
  const isRow1Today = todayDay >= 14 && todayDay <= 16;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        boardRef.current,
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="calendar"
      aria-label="Crypto Calendar"
      className="relative overflow-hidden bg-[#020306] px-3 py-12 sm:px-6 sm:py-24 lg:px-8"
    >
      <div
        ref={boardRef}
        className="relative mx-auto max-w-6xl overflow-hidden rounded-2xl border border-white/[0.1] bg-[#04070E] p-3.5 shadow-[0_24px_80px_rgba(0,0,0,0.65)] sm:p-7 lg:p-8"
      >
        {/* Subtle top-right blue radial ambient tint */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 55% 40% at 85% 0%, rgba(37, 99, 235, 0.22) 0%, rgba(29, 78, 216, 0.06) 45%, transparent 78%)',
          }}
        />

        <div className="relative z-10">
          {/* Clean Brand Mark + Heading + Week Pill */}
          <div className="flex items-center gap-2">
            <BrandLogo className="h-4 w-auto sm:h-5" />
            <span className="text-sm font-extrabold tracking-tight text-white sm:text-base">
              {BRAND_NAME}
            </span>
          </div>

          <div className="mt-2.5 flex items-center justify-between gap-2 sm:mt-4 sm:gap-3">
            <h2 className="text-xl font-extrabold tracking-tight text-white uppercase sm:text-3xl lg:text-4xl">
              CRYPTO{' '}
              <span className="bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
                CALENDAR
              </span>
            </h2>

            <span className="badge-blue-glossy inline-flex shrink-0 items-center rounded-xl px-3 py-1 text-[11px] font-extrabold tracking-wide sm:px-5 sm:py-2 sm:text-sm">
              DEC 2026 W3
            </span>
          </div>

          {/* Bento Calendar Grid (Mobile shows today's events only; lg+ shows full week) */}
          <div className="mt-4 overflow-hidden rounded-xl border border-white/[0.12] bg-[#05070B] sm:mt-6">
            {/* Row 1: 14 Mon (1 col) | 15 Tue (2 cols) | 16 Wed (1 col) */}
            <div
              className={`${
                isRow1Today ? 'grid' : 'hidden lg:grid'
              } grid-cols-1 divide-y divide-white/[0.14] lg:grid-cols-4 lg:divide-x lg:divide-y-0 lg:divide-white/[0.1]`}
            >
              {/* 14 Monday */}
              <div
                className={`${
                  todayDay === 14 ? 'flex' : 'hidden lg:flex'
                } flex-col divide-y divide-white/[0.07]`}
              >
                <div
                  className="flex flex-1 flex-col justify-between gap-3 p-3.5 sm:gap-4 sm:p-4"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(16, 40, 74, 0.35) 0%, rgba(5, 7, 11, 0.85) 100%)',
                  }}
                >
                  <DayHeader day="14" label="Monday" isToday={todayDay === 14} />
                  <div className="space-y-2 pt-1 sm:space-y-2.5 sm:pt-2">
                    <UsFlagIcon />
                    <MacroBadge title="G20 Leaders' Summit" />
                  </div>
                </div>

                <div
                  className="flex flex-col justify-between gap-2 p-3.5 sm:gap-2.5 sm:p-4 lg:min-h-[128px]"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(38, 30, 88, 0.35) 0%, rgba(14, 12, 32, 0.85) 100%)',
                  }}
                >
                  <StrkIcon />
                  <div className="rounded-xl border border-indigo-400/20 bg-[#272066]/80 px-3.5 py-2.5">
                    <p className="text-xs font-bold text-white sm:text-[13px]">STRK Token Unlock</p>
                    <p className="mt-0.5 text-[11px] text-indigo-200/80">
                      (2.88% of its released supply)
                    </p>
                  </div>
                </div>
              </div>

              {/* 15 Tuesday (Double-width on lg for dual PPI cards) */}
              <div
                className={`${
                  todayDay === 15 ? 'flex' : 'hidden lg:flex'
                } flex-col divide-y divide-white/[0.07] lg:col-span-2`}
              >
                <div
                  className="flex flex-1 flex-col justify-between gap-3 p-3.5 sm:gap-4 sm:p-4"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(14, 38, 68, 0.38) 0%, rgba(5, 7, 11, 0.88) 100%)',
                  }}
                >
                  <DayHeader day="15" label="Tuesday" isToday={todayDay === 15} />
                  <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2 sm:pt-2">
                    <div className="space-y-2 sm:space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <UsFlagIcon />
                        <CountdownPill text={ppiCountdown} />
                      </div>
                      <MacroBadge
                        title="Core PPI m/m (20:30 WIB)"
                        detail="Prev 0.3% ▸ Forecast 0.2%"
                      />
                    </div>
                    <div className="space-y-2 sm:space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <UsFlagIcon />
                        <CountdownPill text={ppiCountdown} />
                      </div>
                      <MacroBadge
                        title="PPI m/m (20:30 WIB)"
                        detail="Prev 0.3% ▸ Forecast -0.2%"
                      />
                    </div>
                  </div>
                </div>

                <div
                  className="grid grid-cols-1 gap-3 p-3.5 sm:grid-cols-2 sm:p-4 lg:min-h-[128px]"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(12, 54, 86, 0.25) 0%, rgba(5, 10, 18, 0.9) 100%)',
                  }}
                >
                  <div className="flex flex-col justify-between gap-2 sm:gap-2.5">
                    <ArbIcon />
                    <div className="rounded-xl border border-sky-300/30 bg-[#18A8F8] px-3.5 py-2.5">
                      <p className="text-xs font-extrabold text-white sm:text-[13px]">
                        ARB Token Unlock
                      </p>
                      <p className="mt-0.5 text-[11px] font-medium text-sky-50/90">
                        (1.32% of its released supply)
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* 16 Wednesday */}
              <div
                className={`${
                  todayDay === 16 ? 'flex' : 'hidden lg:flex'
                } flex-col divide-y divide-white/[0.07] lg:col-span-1`}
              >
                <div
                  className="flex flex-1 flex-col justify-between gap-3 p-3.5 sm:gap-4 sm:p-4"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(16, 40, 74, 0.35) 0%, rgba(5, 7, 11, 0.85) 100%)',
                  }}
                >
                  <DayHeader day="16" label="Wednesday" isToday={todayDay === 16} />
                  <div className="space-y-2 pt-1 sm:space-y-2.5 sm:pt-2">
                    <UsFlagIcon />
                    <MacroBadge
                      title="Core Retail Sales m/m (20:30)"
                      detail="Prev 0.6% ▸ Forecast -0.1%"
                    />
                  </div>
                </div>

                <div
                  className="flex flex-col justify-between gap-2 p-3.5 sm:gap-2.5 sm:p-4 lg:min-h-[128px]"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(14, 34, 62, 0.3) 0%, rgba(5, 7, 11, 0.9) 100%)',
                  }}
                >
                  <UsFlagIcon />
                  <MacroBadge
                    title="Retail Sales m/m (20:30)"
                    detail="Prev 0.2% ▸ Forecast 0.0%"
                  />
                </div>
              </div>
            </div>

            {/* Row 2: 17 Thu | 18 Fri | 19 Sat | 20 Sun */}
            <div
              className={`${
                !isRow1Today ? 'grid border-t-0 lg:border-t' : 'hidden lg:grid border-t'
              } grid-cols-1 border-white/[0.14] lg:grid-cols-4 lg:divide-x lg:divide-white/[0.1] lg:border-white/[0.1]`}
            >
              {/* 17 Thursday */}
              <div
                className={`${
                  todayDay === 17 ? 'flex' : 'hidden lg:flex'
                } min-h-[110px] flex-col justify-between bg-[#0E1015]/70 p-3.5 sm:p-4 lg:min-h-[200px]`}
              >
                <DayHeader day="17" label="Thursday" isToday={todayDay === 17} />
                <div className="flex flex-1 items-center pt-2 sm:pt-0">
                  <p className="text-xs font-medium text-slate-400">No Event</p>
                </div>
              </div>

              {/* 18 Friday */}
              <div
                className={`${
                  todayDay === 18 ? 'flex' : 'hidden lg:flex'
                } min-h-[110px] flex-col justify-between bg-[#0E1015]/70 p-3.5 sm:p-4 lg:min-h-[200px]`}
              >
                <DayHeader day="18" label="Friday" isToday={todayDay === 18} />
                <div className="flex flex-1 items-center pt-2 sm:pt-0">
                  <p className="text-xs font-medium text-slate-400">No Event</p>
                </div>
              </div>

              {/* 19 Saturday */}
              <div
                className={`${
                  todayDay === 19 ? 'flex' : 'hidden lg:flex'
                } min-h-[140px] flex-col justify-between p-3.5 sm:p-4 lg:min-h-[200px]`}
                style={{
                  background:
                    'linear-gradient(180deg, rgba(16, 48, 30, 0.55) 0%, rgba(7, 22, 14, 0.92) 100%)',
                }}
              >
                <DayHeader day="19" label="Saturday" isToday={todayDay === 19} />
                <div className="space-y-2 pt-3 sm:space-y-2.5 sm:pt-6">
                  <PumpIcon />
                  <div className="rounded-xl border border-emerald-400/20 bg-[#1B4232]/85 px-3.5 py-2.5">
                    <p className="text-xs font-bold text-white sm:text-[13px]">PUMP Token Unlock</p>
                    <p className="mt-0.5 text-[11px] text-emerald-100/80">
                      (1.96% of its released supply)
                    </p>
                  </div>
                </div>
              </div>

              {/* 20 Sunday */}
              <div
                className={`${
                  todayDay === 20 ? 'flex' : 'hidden lg:flex'
                } min-h-[140px] flex-col justify-between p-3.5 sm:p-4 lg:min-h-[200px]`}
                style={{
                  background:
                    'linear-gradient(180deg, rgba(10, 32, 46, 0.45) 0%, rgba(5, 11, 18, 0.92) 100%)',
                }}
              >
                <DayHeader day="20" label="Sunday" isToday={todayDay === 20} />
                <div className="space-y-2 pt-3 sm:space-y-2.5 sm:pt-6">
                  <SeiIcon />
                  <div className="rounded-xl border border-cyan-400/20 bg-[#0D2A3A]/85 px-3.5 py-2.5">
                    <p className="text-xs font-bold text-white sm:text-[13px]">SEI Token Unlock</p>
                    <p className="mt-0.5 text-[11px] text-cyan-100/80">
                      (1.78% of its released supply)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
