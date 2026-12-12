import React, { useState } from 'react';
import {
  CheckCircle2,
  CircleDot,
  Lock,
  Play,
  BookOpen,
  Check,
  XCircle,
  Sparkles,
} from 'lucide-react';
import {
  BRAND_NAME,
  CURRICULUM_MODULES,
  MASTERY_PATHS,
  QUIZ_DATA,
} from '../data/landingData';
import { BrandLogo } from './Navbar';
import Reveal from './Reveal';

export default function BentoEcosystem() {
  const [selectedPath, setSelectedPath] = useState('trading');
  const [selectedOption, setSelectedOption] = useState(null);

  const activePathData = MASTERY_PATHS[selectedPath];
  const answeredOption = QUIZ_DATA.options.find((opt) => opt.id === selectedOption);

  return (
    <section id="ekosistem" className="bg-benefit-beams relative overflow-hidden py-20 sm:py-28">
      <div className="bg-starfield pointer-events-none absolute inset-0 opacity-55" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <Reveal variant="up" className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-white/15 bg-[#0A0F1A]/90 px-4 py-1 text-xs font-semibold text-slate-200 shadow-lg">
            Benefit Bergabung
          </span>

          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
            Apa yang Kamu Dapatkan
            <br />
            <span className="text-blue-accent">Saat Gabung {BRAND_NAME}</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#94A3B8] sm:text-base">
            Kita buatkan <strong className="text-white">guidance</strong> untuk kamu belajar,
            ruang <strong className="text-white">diskusi</strong>, sampai{' '}
            <strong className="text-white">hadiah apresiasi</strong> hasil belajar kamu.
          </p>
        </Reveal>

        {/* Clean 12-Col Bento Grid */}
        <div className="mt-16 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Left Column: Mastery Path Description & Levels (4 cols) */}
          <Reveal variant="left" delay={80} className="lg:col-span-4 flex">
            <div className="glass-card flex w-full flex-col justify-between rounded-3xl p-6 transition-all duration-300 hover:border-blue-500/40 sm:p-7">
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <BrandLogo className="h-5 w-6" />
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#94A3B8]">
                    MASTERY PATH
                  </span>
                </div>
                <div className="inline-flex rounded-full border border-white/10 bg-[#05080F] p-0.5">
                  {['trading', 'investing'].map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSelectedPath(key)}
                      className={`rounded-full px-2.5 py-1 text-[10px] font-bold capitalize transition-colors cursor-pointer ${
                        selectedPath === key
                          ? 'bg-[#2563EB] text-white'
                          : 'text-[#94A3B8] hover:text-white'
                      }`}
                    >
                      {key}
                    </button>
                  ))}
                </div>
              </div>

              <h3 className="mt-5 text-2xl font-extrabold leading-snug text-white">
                Edukasi Terstruktur.
                <br />
                <span className="text-blue-accent">Mastery Path</span>
              </h3>

              <p className="mt-2.5 text-xs leading-relaxed text-[#94A3B8] sm:text-sm">
                Learning Path buat guide kamu untuk belajar beserta test dari basic sampai
                advanced.
              </p>
            </div>

            <div className="mt-6 space-y-2.5">
              {activePathData.levels.map((lvl) => {
                const isDone = lvl.status === 'Selesai';
                const isCurrent = lvl.status === 'Aktif';
                return (
                  <div
                    key={lvl.level}
                    className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-xs transition-all ${
                      isCurrent
                        ? 'border-blue-500/45 bg-blue-500/10'
                        : 'border-white/[0.07] bg-white/[0.02]'
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] font-bold text-blue-400">
                        {lvl.level} · {lvl.duration}
                      </span>
                      <p className="truncate font-semibold text-white">{lvl.title}</p>
                    </div>
                    {isDone ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00E676]" />
                    ) : isCurrent ? (
                      <CircleDot className="h-4 w-4 shrink-0 text-blue-400" />
                    ) : (
                      <Lock className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                    )}
                  </div>
                );
              })}
            </div>
            </div>
          </Reveal>

          {/* Right 8 Columns: Two Spacious Interactive Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8">
            {/* Card 1: Select Path Card */}
            <Reveal variant="up" delay={160} className="flex">
              <div className="glass-card flex w-full flex-col justify-between rounded-3xl p-6 transition-all duration-300 hover:border-blue-500/40 sm:p-7">
              <div>
                <h4 className="text-lg font-bold text-white">
                  Select Path kamu: Trading &amp; Investing
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8] sm:text-sm">
                  Select Path kamu sebagai Trader atau menjadi Investor
                </p>
              </div>

              <div className="relative mt-6 flex min-h-[260px] items-center justify-center rounded-2xl border border-white/[0.06] bg-[#04070D] px-4 py-6">
                <div
                  className="pointer-events-none absolute inset-0 rounded-2xl opacity-60"
                  style={{
                    background:
                      selectedPath === 'trading'
                        ? 'radial-gradient(circle at 35% 55%, rgba(139,92,246,0.28), transparent 65%)'
                        : 'radial-gradient(circle at 65% 55%, rgba(16,185,129,0.28), transparent 65%)',
                  }}
                />

                <div className="relative z-10 flex items-center justify-center">
                  {/* Trading Path Card */}
                  <button
                    type="button"
                    onClick={() => setSelectedPath('trading')}
                    className={`flex h-52 w-36 -rotate-3 flex-col items-center justify-between rounded-2xl border p-3.5 text-center transition-all duration-300 cursor-pointer ${
                      selectedPath === 'trading'
                        ? 'z-20 scale-105 border-violet-400/75 bg-gradient-to-b from-violet-950/95 via-[#130E26] to-[#080B12] shadow-[0_0_32px_rgba(139,92,246,0.35)]'
                        : 'z-10 border-white/10 bg-[#0B0F19]/90 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="mt-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-500/20 shadow-[0_0_20px_rgba(167,139,250,0.4)]">
                      <svg viewBox="0 0 32 32" className="h-7 w-7 text-violet-300" fill="currentColor">
                        <path d="M16 3L6 16l10 6 10-6L16 3zm0 21L6 18l10 11 10-11-10 6z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs font-extrabold text-white">Trading Path</p>
                      <p className="mt-0.5 text-[10px] text-slate-300">Price Action &amp; Setup</p>
                    </div>
                    <span
                      className={`w-full rounded-lg py-1.5 text-[10px] font-bold ${
                        selectedPath === 'trading'
                          ? 'bg-violet-500 text-white'
                          : 'border border-white/15 bg-white/[0.05] text-slate-300'
                      }`}
                    >
                      {selectedPath === 'trading' ? 'Path Aktif ✓' : 'Pilih Path'}
                    </span>
                  </button>

                  {/* Investing Path Card */}
                  <button
                    type="button"
                    onClick={() => setSelectedPath('investing')}
                    className={`-ml-3 flex h-52 w-36 rotate-3 flex-col items-center justify-between rounded-2xl border p-3.5 text-center transition-all duration-300 cursor-pointer ${
                      selectedPath === 'investing'
                        ? 'z-20 scale-105 border-emerald-400/75 bg-gradient-to-b from-emerald-950/95 via-[#0B1E19] to-[#080B12] shadow-[0_0_32px_rgba(16,185,129,0.35)]'
                        : 'z-10 border-white/10 bg-[#0B0F19]/90 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="mt-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.4)]">
                      <Sparkles className="h-6 w-6 text-[#00E676]" />
                    </div>
                    <div>
                      <p className="text-xs font-extrabold text-white">Investing Path</p>
                      <p className="mt-0.5 text-[10px] text-slate-300">Tokenomics &amp; Makro</p>
                    </div>
                    <span
                      className={`w-full rounded-lg py-1.5 text-[10px] font-bold ${
                        selectedPath === 'investing'
                          ? 'bg-[#00E676] text-[#04120B]'
                          : 'border border-white/15 bg-white/[0.05] text-slate-300'
                      }`}
                    >
                      {selectedPath === 'investing' ? 'Path Aktif ✓' : 'Pilih Path'}
                    </span>
                  </button>
                </div>
              </div>
              </div>
            </Reveal>

            {/* Card 2: Video & Interactive Quiz Gate */}
            <Reveal variant="right" delay={240} className="flex">
              <div className="glass-card flex w-full flex-col justify-between rounded-3xl p-6 transition-all duration-300 hover:border-blue-500/40 sm:p-7">
              <div>
                <h4 className="text-lg font-bold text-white">Nonton dan Selesaikan Quiz</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8] sm:text-sm">
                  Selesaikan videonya dan jawab quiznya untuk lanjut ke level berikutnya.
                </p>
              </div>

              <div className="mt-6 space-y-3 rounded-2xl border border-white/[0.07] bg-[#04070D] p-4">
                <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-500/20 text-blue-400">
                      <Play className="h-3.5 w-3.5 fill-current" />
                    </span>
                    <div>
                      <p className="font-mono text-[9px] text-blue-400">{QUIZ_DATA.module}</p>
                      <p className="text-[11px] font-bold text-white">Reversal Structure</p>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] font-bold text-[#00E676]">100%</span>
                </div>

                <p className="text-xs font-semibold leading-relaxed text-slate-200">
                  {QUIZ_DATA.question}
                </p>

                <div className="space-y-1.5">
                  {QUIZ_DATA.options.map((opt) => {
                    const isPicked = selectedOption === opt.id;
                    let style =
                      'border-white/[0.08] bg-white/[0.02] text-[#94A3B8] hover:border-white/25 hover:text-white';
                    if (isPicked && opt.correct) {
                      style = 'border-emerald-500/60 bg-emerald-500/15 text-white';
                    } else if (isPicked && !opt.correct) {
                      style = 'border-rose-500/60 bg-rose-500/15 text-rose-200';
                    }

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSelectedOption(opt.id)}
                        className={`flex w-full items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-xs transition-all cursor-pointer ${style}`}
                      >
                        <span className="flex items-center gap-2">
                          <span className="font-mono text-[10px] font-bold text-slate-400">
                            {opt.id}.
                          </span>
                          <span>{opt.label}</span>
                        </span>
                        {isPicked && opt.correct && (
                          <Check className="h-3.5 w-3.5 shrink-0 text-[#00E676]" />
                        )}
                        {isPicked && !opt.correct && (
                          <XCircle className="h-3.5 w-3.5 shrink-0 text-rose-400" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {answeredOption && (
                  <div
                    className={`rounded-lg border px-3 py-2 text-[11px] leading-relaxed ${
                      answeredOption.correct
                        ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-200'
                        : 'border-rose-500/40 bg-rose-500/15 text-rose-200'
                    }`}
                  >
                    {answeredOption.correct
                      ? 'Correct! Kamu membuka Level berikutnya.'
                      : 'Sorry! Jawaban kurang tepat — coba perhatikan opsi B.'}
                  </div>
                )}
              </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Structured Curriculum Grid Card */}
        <Reveal variant="up" delay={120}>
          <div className="glass-card mt-6 rounded-3xl p-6 transition-all duration-300 hover:border-blue-500/40 sm:p-8">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-400">
                <BookOpen className="h-4 w-4" />
                Kurikulum Lengkap &amp; Terstruktur
              </span>
              <h3 className="mt-1.5 text-xl font-bold text-white sm:text-2xl">
                10+ Pilar Kompetensi Market Digital dalam Satu Portal
              </h3>
            </div>
            <p className="font-mono text-xs text-[#94A3B8] tabular-nums">
              Total <span className="font-bold text-white">104 Video HD</span> · Update Berkala
            </p>
          </div>

          <div className="mt-5 flex flex-wrap gap-2.5">
            {CURRICULUM_MODULES.map((mod) => (
              <div
                key={mod.name}
                className="group/pill inline-flex items-center gap-2.5 rounded-full border border-white/[0.08] bg-[#04070D]/90 px-4 py-2 transition-all hover:border-blue-500/45 hover:bg-blue-500/[0.08]"
              >
                <span className="h-2 w-2 rounded-full bg-blue-400 transition-colors group-hover/pill:bg-[#00E676]" />
                <span className="text-xs font-semibold text-white sm:text-sm">{mod.name}</span>
                <span className="rounded-full bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-[#94A3B8] tabular-nums">
                  {mod.count}
                </span>
              </div>
            ))}
          </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
