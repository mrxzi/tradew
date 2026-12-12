import React, { useState } from 'react';
import {
  Hash,
  Bell,
  Users,
  Radio,
  MailCheck,
  Network,
  CheckCircle2,
  TrendingUp,
} from 'lucide-react';
import { BRAND_NAME, DISCORD_CHANNELS } from '../data/landingData';
import Reveal from './Reveal';

export default function CommunityDiscord() {
  const [activeChannelId, setActiveChannelId] = useState('analisa-chart');
  const activeChannel =
    DISCORD_CHANNELS.find((ch) => ch.id === activeChannelId) || DISCORD_CHANNELS[0];

  const highlights = [
    {
      icon: Radio,
      title: '24/7 Market Outlook & Live Setup',
      desc: 'Pantau pergerakan market Bitcoin, altcoin, dan data makro (CPI/FOMC) bersama tim analis yang siaga membedah level harga krusial.',
    },
    {
      icon: MailCheck,
      title: 'Daily Briefing & Newsletter Pagi',
      desc: 'Rangkuman sentimen global, arus masuk ETF, dan watchlist token potensial langsung ke layar kamu sebelum sesi market aktif.',
    },
    {
      icon: Network,
      title: 'High-Value Networking & Peer Audit',
      desc: 'Terhubung dengan 12.400+ trader, investor, developer Web3, dan profesional industri finansial dari berbagai kota.',
    },
  ];

  return (
    <section id="komunitas" className="relative border-t border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Column: macOS Discord Desktop Window Mockup (7 cols) */}
          <Reveal variant="left" className="lg:col-span-7">
            <div className="glass-card overflow-hidden rounded-2xl border border-white/[0.1] shadow-[0_25px_80px_rgba(0,0,0,0.65)] transition-colors duration-300 hover:border-blue-500/40">
              {/* macOS Title Bar */}
              <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#0B0E14] px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-[#FF5F56]" />
                  <span className="h-3 w-3 rounded-full bg-[#FFBD2E]" />
                  <span className="h-3 w-3 rounded-full bg-[#27C93F]" />
                </div>
                <span className="font-mono text-[11px] font-medium text-[#94A3B8]">
                  Discord — {BRAND_NAME} Private Server
                </span>
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#00E676]">
                  <span className="h-2 w-2 rounded-full bg-[#00E676]" />
                  1.428 Online
                </div>
              </div>

              {/* Discord Layout Body */}
              <div className="grid grid-cols-1 md:grid-cols-12">
                {/* Left Sidebar */}
                <div className="border-b border-white/[0.07] bg-[#0B0F17] p-3 md:col-span-4 md:border-b-0 md:border-r">
                  <div className="mb-3 flex items-center justify-between rounded-xl bg-white/[0.04] px-3 py-2">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#2563EB] font-mono text-[11px] font-extrabold text-white">
                        TW
                      </span>
                      <span className="text-xs font-bold text-white">{BRAND_NAME} HQ</span>
                    </div>
                    <CheckCircle2 className="h-3.5 w-3.5 text-blue-400" />
                  </div>

                  <p className="px-2 pb-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                    Ruang Riset &amp; Update
                  </p>

                  <div className="flex flex-row gap-1 overflow-x-auto pb-1 md:flex-col md:overflow-visible md:pb-0">
                    {DISCORD_CHANNELS.map((ch) => {
                      const active = ch.id === activeChannelId;
                      return (
                        <button
                          key={ch.id}
                          type="button"
                          onClick={() => setActiveChannelId(ch.id)}
                          className={`flex shrink-0 items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition-colors cursor-pointer ${
                            active
                              ? 'bg-blue-500/15 font-semibold text-white'
                              : 'text-[#94A3B8] hover:bg-white/[0.04] hover:text-slate-200'
                          }`}
                        >
                          <span className="flex items-center gap-1.5">
                            <Hash
                              className={`h-3.5 w-3.5 ${
                                active ? 'text-blue-400' : 'text-slate-500'
                              }`}
                            />
                            <span>{ch.name}</span>
                          </span>
                          <span
                            className={`rounded px-1.5 py-0.5 font-mono text-[9px] font-bold ${
                              active
                                ? 'bg-[#2563EB] text-white'
                                : 'bg-white/[0.06] text-[#94A3B8]'
                            }`}
                          >
                            {ch.badge}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-4 hidden rounded-xl border border-white/[0.06] bg-white/[0.02] p-2.5 md:block">
                    <div className="flex items-center gap-2 text-[11px] text-[#94A3B8]">
                      <Bell className="h-3.5 w-3.5 text-amber-400" />
                      <span>Notifikasi Real-Time Aktif</span>
                    </div>
                  </div>
                </div>

                {/* Main Chat Pane */}
                <div className="flex flex-col justify-between bg-[#0E131D] p-4 sm:p-5 md:col-span-8">
                  <div className="border-b border-white/[0.06] pb-3">
                    <div className="flex items-center gap-1.5 text-sm font-bold text-white">
                      <Hash className="h-4 w-4 text-blue-400" />
                      {activeChannel.name}
                    </div>
                    <p className="mt-1 text-xs text-[#94A3B8]">{activeChannel.topic}</p>
                  </div>

                  <div className="mt-4 space-y-4">
                    {activeChannel.messages.map((msg, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#3B82F6] to-[#1D4ED8] font-mono text-xs font-extrabold text-white">
                          {msg.author.slice(0, 2).toUpperCase()}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-bold text-white">{msg.author}</span>
                            <span className="rounded bg-blue-500/20 px-1.5 py-0.5 font-mono text-[9px] font-bold text-blue-300">
                              {msg.role}
                            </span>
                            <span className="font-mono text-[10px] text-[#94A3B8]">
                              {msg.time}
                            </span>
                          </div>

                          <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                            {msg.content}
                          </p>

                          <div className="mt-3 overflow-hidden rounded-xl border border-white/[0.08] bg-[#060910] p-3.5">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="font-mono text-xs font-bold text-white">
                                {msg.setup.pair}
                              </span>
                              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#00E676] tabular-nums">
                                <TrendingUp className="h-3 w-3" />
                                {msg.setup.multiplier}
                              </span>
                            </div>

                            <div className="mt-3 rounded-lg border border-white/[0.05] bg-[#0B1018] p-2.5">
                              <svg viewBox="0 0 360 95" className="h-20 w-full">
                                <defs>
                                  <linearGradient id="discordChart" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#00E676" stopOpacity="0.25" />
                                    <stop offset="100%" stopColor="#00E676" stopOpacity="0" />
                                  </linearGradient>
                                </defs>
                                <line x1="0" y1="72" x2="360" y2="72" stroke="rgba(244,63,94,0.35)" strokeDasharray="4 4" />
                                <line x1="0" y1="22" x2="360" y2="22" stroke="rgba(0,230,118,0.35)" strokeDasharray="4 4" />
                                <path
                                  d="M 8 68 L 44 64 L 78 75 L 116 58 L 154 63 L 194 46 L 236 50 L 284 26 L 348 16 L 348 90 L 8 90 Z"
                                  fill="url(#discordChart)"
                                />
                                <path
                                  d="M 8 68 L 44 64 L 78 75 L 116 58 L 154 63 L 194 46 L 236 50 L 284 26 L 348 16"
                                  fill="none"
                                  stroke="#00E676"
                                  strokeWidth="2.2"
                                />
                                <circle cx="348" cy="16" r="3.5" fill="#00E676" />
                              </svg>
                            </div>

                            <div className="mt-3 grid grid-cols-3 gap-2 font-mono text-[10px] tabular-nums">
                              <div className="rounded-lg bg-white/[0.03] p-2">
                                <span className="block text-[#94A3B8]">Area Fokus</span>
                                <span className="font-semibold text-white">{msg.setup.entry}</span>
                              </div>
                              <div className="rounded-lg bg-white/[0.03] p-2">
                                <span className="block text-[#94A3B8]">Target / Proyeksi</span>
                                <span className="font-semibold text-[#00E676]">{msg.setup.target}</span>
                              </div>
                              <div className="rounded-lg bg-white/[0.03] p-2">
                                <span className="block text-[#94A3B8]">Metrik</span>
                                <span className="font-semibold text-amber-400">{msg.setup.rr}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-between rounded-xl border border-white/[0.07] bg-[#060910] px-3.5 py-2 text-xs text-[#94A3B8]">
                    <span>Kirim pesan ke #{activeChannel.name}...</span>
                    <span className="font-mono text-[10px] text-blue-400">Member Terverifikasi</span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Copywriting & Feature Highlights (5 cols) */}
          <Reveal variant="right" delay={120} className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0A0F1A] px-3.5 py-1 text-xs font-semibold text-slate-200">
              <Users className="h-3.5 w-3.5 text-blue-400" />
              Komunitas &amp; Real-Time Update
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Jangan Pernah Membaca Market{' '}
              <span className="text-blue-accent">Sendirian Lagi</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
              Di balik setiap eksekusi tenang ada tim riset dan ribuan rekan seperjuangan yang
              memantau likuiditas, narasi, dan risiko 24 jam sehari di server Discord privat kami.
            </p>

            <div className="mt-8 space-y-4">
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="glass-subtle flex items-start gap-4 rounded-2xl p-4 transition-colors hover:border-blue-500/40"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white sm:text-base">{item.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#94A3B8] sm:text-sm">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
