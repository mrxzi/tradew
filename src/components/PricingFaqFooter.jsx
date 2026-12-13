import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown, Instagram, Mail } from 'lucide-react';
import { BRAND_FULL_NAME, BRAND_NAME, FAQ_ITEMS } from '../data/landingData';
import { BrandLogo } from './Navbar';

gsap.registerPlugin(ScrollTrigger);

export default function PricingFaqFooter() {
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const faqSectionRef = useRef(null);
  const headerRef = useRef(null);
  const cardRefs = useRef([]);
  const answerWrapRefs = useRef([]);
  const answerInnerRefs = useRef([]);
  const isInitialMount = useRef(true);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = cardRefs.current.filter(Boolean);

      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 86%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        cards,
        { opacity: 0, y: 26, scale: 0.985 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.08,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: cards[0],
            start: 'top 85%',
            once: true,
          },
        }
      );
    }, faqSectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    FAQ_ITEMS.forEach((_, idx) => {
      const wrap = answerWrapRefs.current[idx];
      const inner = answerInnerRefs.current[idx];
      if (!wrap || !inner) return;

      const isOpen = openFaqIdx === idx;
      gsap.killTweensOf([wrap, inner]);

      if (isInitialMount.current) {
        gsap.set(wrap, { height: isOpen ? 'auto' : 0 });
        gsap.set(inner, { opacity: isOpen ? 1 : 0, y: isOpen ? 0 : -6 });
        return;
      }

      if (isOpen) {
        gsap.to(wrap, {
          height: 'auto',
          duration: 0.42,
          ease: 'power3.out',
          overwrite: true,
        });
        gsap.fromTo(
          inner,
          { opacity: 0, y: -6 },
          {
            opacity: 1,
            y: 0,
            duration: 0.36,
            delay: 0.06,
            ease: 'power2.out',
            overwrite: true,
          }
        );
      } else {
        gsap.to(inner, {
          opacity: 0,
          y: -4,
          duration: 0.2,
          ease: 'power2.in',
          overwrite: true,
        });
        gsap.to(wrap, {
          height: 0,
          duration: 0.34,
          ease: 'power3.inOut',
          overwrite: true,
        });
      }
    });

    isInitialMount.current = false;
  }, [openFaqIdx]);

  return (
    <>
      {/* Minimalist Dark Editorial FAQ Section with Smooth GSAP Motion */}
      <section
        ref={faqSectionRef}
        id="faq"
        className="relative bg-[#020306] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {/* Clean Monochrome Header */}
          <div ref={headerRef} className="text-center">
            <p className="font-mono text-[11px] font-semibold tracking-[0.22em] text-white/45 uppercase">
              FAQ
            </p>
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-4xl">
              Pertanyaan yang Sering Diajukan
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-xs leading-relaxed text-[#8E98A8] sm:text-sm">
              Tempat kita sama-sama belajar memahami market saham &amp; crypto dengan tenang,
              bertukar sudut pandang, dan bertumbuh bareng di {BRAND_FULL_NAME} ({BRAND_NAME}).
            </p>
          </div>

          {/* Clean Monochrome Card Accordion Stack */}
          <div className="mt-10 space-y-2.5 sm:mt-12 sm:space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              const numLabel = String(idx + 1).padStart(2, '0');

              return (
                <div
                  key={item.q}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className={`group rounded-2xl border transition-colors duration-300 ${
                    isOpen
                      ? 'border-white/[0.16] bg-[#0B0E14]'
                      : 'border-white/[0.07] bg-[#06080D] hover:border-white/[0.13] hover:bg-[#090C12]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left cursor-pointer sm:px-6 sm:py-5"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-baseline gap-3.5 sm:gap-5">
                      <span
                        className={`shrink-0 font-mono text-xs tabular-nums transition-colors duration-300 ${
                          isOpen ? 'text-white/85' : 'text-white/30 group-hover:text-white/55'
                        }`}
                      >
                        {numLabel}
                      </span>
                      <span
                        className={`text-sm font-semibold leading-snug transition-colors duration-200 sm:text-[15.5px] ${
                          isOpen ? 'text-white' : 'text-white/80 group-hover:text-white'
                        }`}
                      >
                        {item.q}
                      </span>
                    </div>

                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-all duration-300 ${
                        isOpen
                          ? 'rotate-180 text-white'
                          : 'rotate-0 text-white/35 group-hover:text-white/70'
                      }`}
                    />
                  </button>

                  <div
                    ref={(el) => {
                      answerWrapRefs.current[idx] = el;
                    }}
                    className="overflow-hidden"
                  >
                    <div
                      ref={(el) => {
                        answerInnerRefs.current[idx] = el;
                      }}
                      className="px-4 pb-5 pl-11 pr-6 text-xs leading-relaxed text-[#8E98A8] sm:px-6 sm:pb-5 sm:pl-[3.65rem] sm:pr-12 sm:text-sm"
                    >
                      {item.a}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Minimalist Dark Footer matching reference */}
      <footer className="bg-[#020306] pb-10 pt-12 sm:pb-12 sm:pt-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-12 md:gap-10">
            {/* Column 1: Logo + Clean Brand Description */}
            <div className="col-span-1 sm:col-span-2 md:col-span-5">
              <a href="#" className="inline-flex items-center gap-2.5 text-white hover:opacity-90">
                <BrandLogo className="h-6 w-7" />
                <span className="text-base font-extrabold tracking-tight text-white">
                  {BRAND_NAME}
                </span>
              </a>

              <p className="mt-5 max-w-sm text-xs leading-relaxed text-[#94A3B8]">
                {BRAND_FULL_NAME} ({BRAND_NAME}) adalah ruang belajar bersama untuk memahami
                pasar saham dan crypto secara lebih tenang dan terarah—lewat riset terstruktur,
                edukasi bertahap, serta diskusi komunitas yang saling mendukung.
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
              <div className="mt-4 text-xs text-slate-200">
                <a
                  href="mailto:tradewave.official@gmail.com"
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-slate-300" />
                  <span className="break-all">tradewave.official@gmail.com</span>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 border-t border-white/[0.1] pt-6 text-[11px] text-[#94A3B8] sm:mt-14 sm:justify-end">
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
