import React, { useState } from 'react';
import {
  Award,
  Bot,
  Briefcase,
  Calendar,
  Clock,
  ExternalLink,
  Send,
  Sparkles,
  TrendingUp,
  Video,
  AlertTriangle,
} from 'lucide-react';
import {
  AI_PROMPTS,
  BACKTEST_PORTFOLIOS,
  BRAND_NAME,
  JOB_OPPORTUNITIES_ROW1,
  JOB_OPPORTUNITIES_ROW2,
  VERIFIED_CASE_STUDIES,
} from '../data/landingData';
import Reveal from './Reveal';

function BonusPill({ value }) {
  return (
    <div className="badge-bonus-gold inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-xs font-bold tracking-wider uppercase">
      <Award className="h-3.5 w-3.5" />
      <span>BONUS VALUE: {value}</span>
    </div>
  );
}

export default function BonusStackSection() {
  const [selectedPromptId, setSelectedPromptId] = useState('news');
  const [customInput, setCustomInput] = useState('');
  const [customReply, setCustomReply] = useState(null);

  const activePrompt = AI_PROMPTS.find((p) => p.id === selectedPromptId) || AI_PROMPTS[0];

  const handleCustomAsk = (e) => {
    e.preventDefault();
    if (!customInput.trim()) return;
    setCustomReply({
      userMsg: customInput.trim(),
      aiResponse: `Analisa Cepat ${BRAND_NAME} AI untuk "${customInput.trim()}": Pastikan selalu mengecek struktur timeframe tinggi (Daily/4H), konfirmasi volume spot, dan tetapkan batas risiko maksimal 1% dari total portofolio sebelum melakukan eksekusi.`,
      highlights: ['Cek Struktur HTF', 'Konfirmasi Volume', 'Max Risk 1%'],
    });
    setCustomInput('');
  };

  const row1Items = [...JOB_OPPORTUNITIES_ROW1, ...JOB_OPPORTUNITIES_ROW1];
  const row2Items = [...JOB_OPPORTUNITIES_ROW2, ...JOB_OPPORTUNITIES_ROW2];
  const displayChat = customReply || activePrompt;

  return (
    <section id="bonus" className="relative border-t border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl space-y-24 px-4 sm:px-6 lg:px-8">
        {/* Intro */}
        <Reveal variant="up" className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-amber-400">
            VALUE-STACKING EKOSISTEM
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            4 Bonus Senilai <span className="font-mono text-amber-400">Rp 59.100.000+</span>{' '}
            Sudah Termasuk di Keanggotaan
          </h2>
          <p className="mt-4 text-sm text-[#94A3B8] sm:text-base">
            Kamu tidak hanya mendapat akses edukasi, tapi juga alat kerja kuantitatif, AI Assistant,
            konsultasi mentor, dan akselerasi karier Web3.
          </p>
        </Reveal>

        {/* BONUS 1: Verified Ideas / Case Studies (Open Architectural Layout) */}
        <div>
          <Reveal variant="up" className="mx-auto max-w-3xl text-center">
            <BonusPill value="Rp 14.700.000" />
            <h3 className="mt-4 text-2xl font-extrabold text-white sm:text-3xl">
              Arsip Verified Ideas &amp; Bedah Studi Kasus Nyata
            </h3>
            <p className="mt-2 text-sm text-[#94A3B8] sm:text-base">
              Pelajari bagaimana tim riset menangkap aset berpotensi ratusan hingga ribuan persen
              lengkap dengan tanggal panggilan Discord, tesis fundamental, dan titik keluarnya.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VERIFIED_CASE_STUDIES.map((cs, idx) => (
              <Reveal key={cs.token} variant="up" delay={idx * 90} className="flex">
                <div className="glass-card flex w-full flex-col justify-between rounded-2xl p-5 transition-all hover:border-blue-500/40">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-base font-extrabold text-white">{cs.token}</span>
                    <span className="rounded-full border border-emerald-500/35 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-xs font-bold text-[#00E676] tabular-nums">
                      {cs.roi}
                    </span>
                  </div>
                  <span className="mt-1 inline-block font-mono text-[10px] uppercase tracking-wider text-[#94A3B8]">
                    {cs.category}
                  </span>

                  <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl border border-white/[0.06] bg-[#04070D] p-2.5 font-mono text-xs tabular-nums">
                    <div>
                      <span className="block text-[10px] text-[#94A3B8]">Entry</span>
                      <span className="font-bold text-white">{cs.entryPrice}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-[#94A3B8]">Peak</span>
                      <span className="font-bold text-[#00E676]">{cs.exitPrice}</span>
                    </div>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-[#94A3B8]">{cs.note}</p>
                </div>

                <div className="mt-4 border-t border-white/[0.06] pt-3 font-mono text-[10px] text-blue-400">
                  ● {cs.callDate}
                </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* BONUS 2: Backtested Reference Portfolios */}
        <div>
          <Reveal variant="up" className="mx-auto max-w-3xl text-center">
            <BonusPill value="Rp 24.700.000" />
            <h3 className="mt-4 text-2xl font-extrabold text-white sm:text-3xl">
              3 Template Portofolio Backtested Siap Pakai
            </h3>
            <p className="mt-2 text-sm text-[#94A3B8] sm:text-base">
              Tidak perlu menebak pembagian modal. Duplikasi kerangka alokasi yang sudah diuji data
              historis lintas siklus market lengkap dengan metrik risiko terukur.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {BACKTEST_PORTFOLIOS.map((pf, idx) => (
              <Reveal key={pf.name} variant="up" delay={idx * 110} className="flex">
                <div className="glass-card flex w-full flex-col justify-between rounded-2xl p-6 transition-all hover:border-blue-500/40">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-blue-500/15 px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-blue-300">
                      {pf.tag}
                    </span>
                    <TrendingUp className="h-4 w-4 text-[#00E676]" />
                  </div>
                  <h4 className="mt-3 text-lg font-extrabold text-white">{pf.name}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">{pf.description}</p>

                  <div className="mt-4 rounded-xl border border-white/[0.06] bg-[#04070D] p-3">
                    <div className="mb-1 flex items-center justify-between gap-2 font-mono text-[10px] text-[#94A3B8]">
                      <span>Kurva Ekuitas</span>
                      <span className="truncate text-white">{pf.allocation}</span>
                    </div>
                    <svg viewBox="0 0 180 54" className="h-12 w-full">
                      <path
                        d={pf.curve}
                        fill="none"
                        stroke="#00E676"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5 font-mono tabular-nums">
                  {pf.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-white/[0.06] bg-[#04070D] p-2.5"
                    >
                      <span className="block text-[10px] text-[#94A3B8]">{m.label}</span>
                      <span
                        className={`mt-0.5 block text-sm font-bold ${
                          m.positive
                            ? 'text-[#00E676]'
                            : m.negative
                              ? 'text-rose-400'
                              : 'text-white'
                        }`}
                      >
                        {m.value}
                      </span>
                    </div>
                  ))}
                </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* BONUS 3: Built-in AI Assistant Preview */}
        <Reveal variant="scale">
          <div className="glass-card rounded-3xl p-6 transition-all duration-300 hover:border-blue-500/40 sm:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <BonusPill value="Rp 19.700.000" />
              <h3 className="mt-4 text-2xl font-extrabold text-white sm:text-3xl">
                {BRAND_NAME} AI Assistant 24/7
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                Asisten riset berbasis AI yang terhubung dengan database kurikulum, berita makro
                harian, dan struktur teknikal. Klik salah satu topik untuk mencoba simulasinya.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {AI_PROMPTS.map((item) => {
                  const active = !customReply && selectedPromptId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setCustomReply(null);
                        setSelectedPromptId(item.id);
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                        active
                          ? 'border-blue-500/60 bg-blue-500/15 text-blue-300'
                          : 'border-white/10 bg-[#05080F] text-[#94A3B8] hover:border-white/25 hover:text-white'
                      }`}
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      {item.pill}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-white/[0.1] bg-[#04070D]">
                <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#0B101A] px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
                      <Bot className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white">{BRAND_NAME} AI Assistant</p>
                      <p className="font-mono text-[10px] text-[#00E676]">
                        ● Online · Riset Engine v2.4
                      </p>
                    </div>
                  </div>
                  <span className="rounded-md bg-white/[0.05] px-2 py-1 font-mono text-[10px] text-[#94A3B8]">
                    SIMULASI
                  </span>
                </div>

                <div className="space-y-4 p-4 sm:p-5">
                  <div className="flex justify-end">
                    <div className="max-w-md rounded-2xl rounded-tr-sm border border-blue-500/35 bg-blue-500/15 px-4 py-2.5 text-xs font-medium text-white">
                      {displayChat.userMsg}
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#2563EB] text-white">
                      <Bot className="h-4 w-4" />
                    </div>
                    <div className="flex-1 rounded-2xl rounded-tl-sm border border-white/[0.08] bg-[#0A0F1A] p-4">
                      <p className="text-xs leading-relaxed text-slate-200 sm:text-sm">
                        {displayChat.aiResponse}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {displayChat.highlights.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#00E676]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/[0.07] bg-[#080C14] p-3.5">
                  <form onSubmit={handleCustomAsk} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={customInput}
                      onChange={(e) => setCustomInput(e.target.value)}
                      placeholder="Ketik pertanyaan riset (contoh: Outlook ETH minggu ini)..."
                      className="flex-1 rounded-xl border border-white/10 bg-[#04070D] px-3.5 py-2 text-xs text-white placeholder:text-slate-500 focus:border-blue-500/50 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="btn-blue-glossy flex h-9 w-9 shrink-0 items-center justify-center rounded-xl cursor-pointer"
                      aria-label="Kirim pertanyaan"
                    >
                      <Send className="h-4 w-4" />
                    </button>
                  </form>
                  <p className="mt-2 flex items-center gap-1.5 text-[10px] text-[#94A3B8]">
                    <AlertTriangle className="h-3 w-3 shrink-0 text-amber-400" />
                    Disclaimer: Output AI bersifat edukatif &amp; referensi riset, bukan ajakan membeli atau menjual aset finansial.
                  </p>
                </div>
              </div>
            </div>
          </div>
          </div>
        </Reveal>

        {/* BONUS 4: Exclusive 1-on-1 Consultation & Career Opportunities */}
        <div>
          <Reveal variant="up" className="mx-auto max-w-3xl text-center">
            <BonusPill value="PRICELESS" />
            <h3 className="mt-4 text-2xl font-extrabold text-white sm:text-3xl">
              Konsultasi Live 1-on-1 &amp; Papan Peluang Karier Web3 Global
            </h3>
            <p className="mt-2 text-sm text-[#94A3B8] sm:text-base">
              Bedah portofolio pribadi secara langsung bersama moderator &amp; tim analis, sekaligus
              akses eksklusif ke lowongan remote industri crypto &amp; fintech bergaji dolar.
            </p>
          </Reveal>

          {/* Live Video-Call UI Mockup */}
          <Reveal variant="up" delay={100}>
            <div className="glass-card mt-10 rounded-2xl p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.07] pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-500/15 text-blue-400">
                  <Video className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/20 px-2 py-0.5 font-mono text-[10px] font-bold text-rose-400">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-rose-400" />
                      SESI EKSKLUSIF
                    </span>
                    <span className="font-mono text-xs text-[#94A3B8]">Portfolio Audit &amp; Q&amp;A</span>
                  </div>
                  <h4 className="mt-0.5 text-base font-bold text-white">
                    1-on-1 Strategic Review bersama Mentor S. &amp; Tim Riset
                  </h4>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#04070D] px-3 py-1.5">
                  <Calendar className="h-3.5 w-3.5 text-blue-400" />
                  Setiap Kamis
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#04070D] px-3 py-1.5">
                  <Clock className="h-3.5 w-3.5 text-blue-400" />
                  19:30 – 21:00 WIB
                </span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-[#94A3B8]">Peserta Terjadwal (Disamarkan):</span>
                {['R***a P.', 'D***y W.', 'A***f K.', 'M***l S.'].map((name) => (
                  <span
                    key={name}
                    className="rounded-full border border-white/10 bg-[#04070D] px-3 py-1 font-mono text-[11px] font-medium text-white"
                  >
                    {name}
                  </span>
                ))}
              </div>
              <span className="font-mono text-xs font-semibold text-blue-400">
                Moderator: Tim Analis {BRAND_NAME}
              </span>
            </div>
            </div>
          </Reveal>

          {/* Dual-Row Infinite Marquee with smooth edge masks */}
          <div className="mt-8 space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                <Briefcase className="h-3.5 w-3.5 text-blue-400" />
                Peluang Karier Remote &amp; Industri Web3 Terkurasi
              </span>
              <span className="hidden font-mono text-[11px] text-[#94A3B8] sm:inline">
                Arahkan kursor untuk jeda
              </span>
            </div>

            <div className="marquee-container marquee-mask overflow-hidden">
              <div className="animate-marquee-left gap-3 py-1">
                {row1Items.map((job, i) => (
                  <div
                    key={`${job.role}-${i}`}
                    className="glass-card w-72 shrink-0 rounded-2xl p-4 transition-colors hover:border-blue-500/40"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#94A3B8]">
                        {job.badge}
                      </span>
                      <span className="font-mono text-[10px] text-blue-400">{job.type}</span>
                    </div>
                    <h5 className="mt-2.5 text-sm font-bold text-white">{job.role}</h5>
                    <p className="text-xs text-[#94A3B8]">{job.company}</p>
                    <div className="mt-3 flex items-center justify-between border-t border-white/[0.06] pt-2.5">
                      <span className="font-mono text-xs font-bold text-[#00E676] tabular-nums">
                        {job.salary}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 text-[#94A3B8]" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="marquee-container marquee-mask overflow-hidden">
              <div className="animate-marquee-right gap-3 py-1">
                {row2Items.map((job, i) => (
                  <div
                    key={`${job.role}-r2-${i}`}
                    className="glass-card w-72 shrink-0 rounded-2xl p-4 transition-colors hover:border-blue-500/40"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#94A3B8]">
                        {job.badge}
                      </span>
                      <span className="font-mono text-[10px] text-blue-400">{job.type}</span>
                    </div>
                    <h5 className="mt-2.5 text-sm font-bold text-white">{job.role}</h5>
                    <p className="text-xs text-[#94A3B8]">{job.company}</p>
                    <div className="mt-3 flex items-center justify-between border-t border-white/[0.06] pt-2.5">
                      <span className="font-mono text-xs font-bold text-[#00E676] tabular-nums">
                        {job.salary}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 text-[#94A3B8]" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
