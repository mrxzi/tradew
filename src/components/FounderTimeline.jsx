import React from 'react';
import { FileCheck2, ShieldAlert, TrendingUp } from 'lucide-react';
import { FOUNDER_TIMELINE } from '../data/landingData';
import Reveal from './Reveal';

export default function FounderTimeline() {
  return (
    <section id="track-record" className="relative border-t border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal variant="up" className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-white/15 bg-[#0A0F1A] px-4 py-1 text-xs font-semibold text-slate-200">
            Transparansi &amp; Rekam Jejak
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Belajar Dengan Praktisi yang Memiliki{' '}
            <span className="text-blue-accent">Track Record Terverifikasi</span>
          </h2>
          <p className="mt-4 text-sm text-[#94A3B8] sm:text-base">
            Bukan kisah sukses instan. Lihat perjalanan nyata dari modal awal terbatas, fase
            drawdown terberat, hingga membangun sistem riset terstruktur.
          </p>
        </Reveal>

        {/* Vertical Timeline */}
        <div className="relative mt-16">
          <div className="absolute bottom-0 left-4 top-0 w-px bg-gradient-to-b from-blue-500/70 via-white/15 to-transparent md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-10">
            {FOUNDER_TIMELINE.map((item, idx) => {
              const isSetback = item.type === 'setback';
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={item.year}
                  className="relative grid grid-cols-1 items-center gap-6 pl-11 md:grid-cols-2 md:gap-12 md:pl-0"
                >
                  {/* Timeline Node Dot */}
                  <div
                    className={`absolute left-4 top-6 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border-2 md:left-1/2 md:top-1/2 md:-translate-y-1/2 ${
                      isSetback
                        ? 'border-rose-400 bg-[#030509] shadow-[0_0_16px_rgba(244,63,94,0.6)]'
                        : 'border-[#3B82F6] bg-[#030509] shadow-[0_0_16px_rgba(59,130,246,0.7)]'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isSetback ? 'bg-rose-400' : 'bg-[#60A5FA]'
                      }`}
                    />
                  </div>

                  {/* Narrative Card */}
                  <Reveal
                    variant={isEven ? 'left' : 'right'}
                    delay={60}
                    className={isEven ? 'md:pr-6 md:text-right' : 'md:order-2 md:pl-6'}
                  >
                    <div
                      className={`glass-card rounded-2xl p-5 transition-all duration-300 hover:border-blue-500/40 sm:p-6 ${
                        isSetback ? 'border-rose-500/25 hover:border-rose-400/50' : ''
                      }`}
                    >
                      <div
                        className={`flex flex-wrap items-center gap-2 ${
                          isEven ? 'md:justify-end' : ''
                        }`}
                      >
                        <span className="font-mono text-xs font-bold text-[#94A3B8]">
                          {item.year}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold tabular-nums ${
                            isSetback
                              ? 'border border-rose-500/35 bg-rose-500/15 text-rose-300'
                              : 'border border-emerald-500/35 bg-emerald-500/15 text-[#00E676]'
                          }`}
                        >
                          {isSetback ? (
                            <ShieldAlert className="h-3 w-3" />
                          ) : (
                            <TrendingUp className="h-3 w-3" />
                          )}
                          {item.metric}
                        </span>
                      </div>

                      <h3 className="mt-2.5 text-lg font-extrabold text-white">{item.title}</h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#94A3B8] sm:text-sm">
                        {item.summary}
                      </p>
                    </div>
                  </Reveal>

                  {/* Documentary Proof Placeholder Card */}
                  <Reveal
                    variant={isEven ? 'right' : 'left'}
                    delay={140}
                    className={isEven ? 'md:pl-6' : 'md:order-1 md:pr-6'}
                  >
                    <div className="group flex items-center gap-4 rounded-2xl border border-dashed border-white/15 bg-[#070B13]/85 p-4 transition-colors hover:border-blue-500/40">
                      <div
                        className={`flex h-16 w-20 shrink-0 flex-col items-center justify-center rounded-xl border ${
                          isSetback
                            ? 'border-rose-500/25 bg-rose-500/10 text-rose-300'
                            : 'border-blue-500/25 bg-blue-500/10 text-blue-400'
                        }`}
                      >
                        <FileCheck2 className="h-5 w-5" />
                        <span className="mt-1 font-mono text-[9px] font-bold">BUKTI</span>
                      </div>
                      <div className="min-w-0">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-400">
                          {item.proofTag}
                        </span>
                        <p className="mt-0.5 text-sm font-bold text-white">{item.proofTitle}</p>
                        <p className="mt-1 font-mono text-[11px] text-[#94A3B8]">
                          Tersedia arsip dokumen &amp; log lengkap di portal member
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
