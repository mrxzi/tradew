import React, { useState } from 'react';
import { Instagram, Mail, MessageCircle, Minus, Phone, Plus } from 'lucide-react';
import { BRAND_FULL_NAME, BRAND_NAME, FAQ_ITEMS } from '../data/landingData';
import { BrandLogo } from './Navbar';
import Reveal from './Reveal';

export default function PricingFaqFooter({ onOpenAuth }) {
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  return (
    <>
      {/* FAQ Section matching minimalist 2-column hairline design */}
      <section id="faq" className="bg-[#020306] py-16 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
            {/* Left Column: Heading, Subtext & Glossy Blue Button */}
            <Reveal variant="left" className="lg:col-span-5">
              <h2 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
                Frequently
                <br />
                <span className="text-blue-accent">Asked Question</span>
              </h2>

              <p className="mt-4 text-xs leading-relaxed text-[#94A3B8] sm:text-sm">
                Pertanyaan yang sering diajukan.
                <br />
                Punya pertanyaan lain?
              </p>

              <button
                type="button"
                onClick={() => onOpenAuth('signup')}
                className="btn-blue-glossy mt-6 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold tracking-wide cursor-pointer sm:text-sm"
              >
                <MessageCircle className="h-4 w-4" />
                Langsung aja tanya!
              </button>
            </Reveal>

            {/* Right Column: Clean Hairline Accordion List (+ / -) */}
            <Reveal variant="right" delay={100} className="lg:col-span-7">
              <div className="border-t border-white/[0.1]">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div
                      key={item.q}
                      className="border-b border-white/[0.1]"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                        className="group flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-blue-300 cursor-pointer"
                        aria-expanded={isOpen}
                      >
                        <span className="text-sm font-bold text-white transition-colors duration-200 group-hover:text-blue-200 sm:text-[15px]">
                          {item.q}
                        </span>
                        <span className="shrink-0 text-slate-300 transition-transform duration-300">
                          {isOpen ? (
                            <Minus className="h-4 w-4" />
                          ) : (
                            <Plus className="h-4 w-4 transition-transform duration-300 group-hover:rotate-90" />
                          )}
                        </span>
                      </button>

                      <div
                        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="pb-5 pr-8 text-xs leading-relaxed text-[#94A3B8] sm:text-sm">
                            {item.a}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Minimalist Dark Footer matching reference */}
      <footer className="bg-[#020306] pb-10 pt-12 sm:pb-12 sm:pt-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-12 md:gap-10">
            {/* Column 1: Logo + Discord link + Description */}
            <div className="col-span-2 md:col-span-5">
              <a href="#faq" className="inline-flex items-center gap-2.5 text-white hover:opacity-90">
                <BrandLogo className="h-6 w-7" />
                <span className="text-sm font-medium text-slate-200">
                  discord.gg/tradewave
                </span>
              </a>

              <p className="mt-5 max-w-sm text-xs leading-relaxed text-[#94A3B8]">
                {BRAND_FULL_NAME} ({BRAND_NAME}) menyediakan tools, riset, komunitas dan edukasi
                mendalam saham &amp; crypto. Ini merupakan one-stop solution untuk kamu belajar dan
                akses semua tools yang kamu butuhkan untuk mulai hasilkan cuan.
              </p>
            </div>

            {/* Column 2: Social Media */}
            <div className="col-span-1 md:col-span-3">
              <h3 className="text-xs font-semibold text-white">Social Media</h3>
              <div className="mt-4 flex items-center gap-4 text-white">
                <a
                  href="#faq"
                  aria-label="Instagram TradeWave"
                  className="text-slate-200 transition-colors hover:text-white"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a
                  href="#faq"
                  aria-label="Discord TradeWave"
                  className="text-slate-200 transition-colors hover:text-white"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Column 3: Contact */}
            <div className="col-span-1 md:col-span-4">
              <h3 className="text-xs font-semibold text-white">Contact</h3>
              <div className="mt-4 space-y-3 text-xs text-slate-200">
                <a
                  href="mailto:official@tradewave.id"
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 text-slate-300" />
                  <span>official@tradewave.id</span>
                </a>
                <a
                  href="tel:+6281234567890"
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 text-slate-300" />
                  <span>0812 3456 7890</span>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-end gap-6 border-t border-white/[0.1] pt-6 text-[11px] text-[#94A3B8]">
            <a href="#faq" className="transition-colors hover:text-white">
              Terms &amp; Condition
            </a>
            <a href="#faq" className="transition-colors hover:text-white">
              Privacy Policy
            </a>
            <a href="#faq" className="transition-colors hover:text-white">
              Refund Policy
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
