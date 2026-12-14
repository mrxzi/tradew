import React from 'react';
import { Instagram, Mail } from 'lucide-react';
import { BRAND_FULL_NAME, BRAND_NAME } from '../data/landingData';
import { BrandLogo } from './Navbar';

export default function PricingFaqFooter() {
  return (
    <footer className="bg-[#020306] pb-10 pt-12 sm:pb-12 sm:pt-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
          {/* Column 1: Logo + Clean Brand Description */}
          <div className="md:col-span-5">
            <a href="#" className="inline-flex items-center gap-2.5 text-white hover:opacity-90">
              <BrandLogo className="h-5 w-auto" />
              <span className="text-base font-extrabold tracking-tight text-white">
                {BRAND_NAME}
              </span>
            </a>

            <p className="mt-5 max-w-sm text-xs leading-relaxed text-[#94A3B8]">
              {BRAND_FULL_NAME} ({BRAND_NAME}) adalah ruang belajar bersama untuk memahami pasar
              saham dan crypto secara lebih tenang dan terarah—lewat riset terstruktur, edukasi
              bertahap, serta diskusi komunitas yang saling mendukung.
            </p>
          </div>

          {/* Contact (Left) + Social Media (Right of Contact on mobile & desktop) */}
          <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-6 md:col-span-7 md:grid md:grid-cols-7 md:gap-10">
            {/* Contact */}
            <div className="min-w-0 md:col-span-4">
              <h3 className="text-xs font-semibold text-white">Contact</h3>
              <div className="mt-4 text-xs text-slate-200">
                <a
                  href="mailto:tradewaves.official@gmail.com"
                  className="inline-flex items-center gap-2 transition-colors hover:text-white sm:gap-2.5"
                >
                  <Mail className="h-4 w-4 shrink-0 text-slate-300" />
                  <span className="whitespace-nowrap">tradewaves.official@gmail.com</span>
                </a>
              </div>
            </div>

            {/* Social Media */}
            <div className="shrink-0 md:col-span-3">
              <h3 className="text-xs font-semibold text-white">Social Media</h3>
              <div className="mt-4 flex items-center gap-4 text-white">
                <a
                  href="#"
                  aria-label="Instagram tradewaves"
                  className="text-slate-200 transition-colors hover:text-white"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a
                  href="https://discord.gg/7BTAfGuqb"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Discord tradewaves"
                  className="text-slate-200 transition-colors hover:text-white"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 border-t border-white/[0.1] pt-6 text-[11px] text-[#94A3B8] sm:mt-14 sm:justify-end">
          <a href="#" className="transition-colors hover:text-white">
            Terms &amp; Condition
          </a>
          <a href="#" className="transition-colors hover:text-white">
            Privacy Policy
          </a>
          <a href="#" className="transition-colors hover:text-white">
            Refund Policy
          </a>
        </div>
      </div>
    </footer>
  );
}
