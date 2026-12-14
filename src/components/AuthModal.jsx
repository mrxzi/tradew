import React, { useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BRAND_NAME } from '../data/landingData';
import { BrandLogo } from './Navbar';
import TradingViewWidget from './TradingViewWidget';

export const DISCORD_INVITE_URL = 'https://discord.gg/7BTAfGuqb';

function DiscordMark({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  );
}

export default function AuthModal({ mode, onClose }) {
  useEffect(() => {
    if (!mode) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [mode, onClose]);

  if (!mode) return null;

  const isSignup = mode === 'signup';

  return (
    <div
      className="fixed inset-0 z-[70] h-dvh w-full overflow-y-auto bg-[#020306] lg:overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label={isSignup ? 'Sign Up Coming Soon' : 'Login Coming Soon'}
    >
      <div className="grid min-h-dvh w-full grid-cols-1 lg:h-dvh lg:grid-cols-12 lg:overflow-hidden">
        {/* LEFT PANEL: Coming Soon + Direct Discord Invitation */}
        <div className="relative flex min-h-dvh flex-col justify-center bg-[#020306] px-5 py-10 sm:px-10 lg:col-span-5 lg:h-dvh lg:min-h-0 lg:px-12 lg:py-6">
          <div className="animate-modal-pop mx-auto w-full max-w-[380px] text-center">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2.5 transition-opacity hover:opacity-80 cursor-pointer"
              title="Kembali ke beranda"
            >
              <BrandLogo className="h-6 w-auto" />
              <span className="text-xl font-extrabold tracking-tight text-white">
                {BRAND_NAME}
              </span>
            </button>

            <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              SEGERA HADIR
            </h2>

            <a
              href={DISCORD_INVITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-blue-glossy mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-xl px-5 py-3.5 text-sm font-bold tracking-wide"
            >
              <DiscordMark className="h-5 w-5" />
              Gabung Discord Sekarang
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* RIGHT PANEL: TradingView BTCUSDT Symbol Info Widget */}
        <div className="relative hidden overflow-hidden border-l border-white/[0.07] bg-[#020409] p-6 lg:col-span-7 lg:flex lg:h-dvh lg:items-center lg:justify-center lg:p-10">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 48%, rgba(37, 99, 235, 0.2) 0%, rgba(2, 4, 9, 0.94) 74%)',
            }}
          />

          <div className="relative z-10 overflow-hidden rounded-2xl border border-white/10 bg-[#131722] p-4 shadow-[0_24px_80px_rgba(37,99,235,0.2)]">
            <TradingViewWidget />
          </div>
        </div>
      </div>
    </div>
  );
}
