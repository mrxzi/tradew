import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown, Handshake } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function PartnerSection() {
  const [isOpen, setIsOpen] = useState(false);
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const dropdownWrapRef = useRef(null);
  const cardRef = useRef(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const wrap = dropdownWrapRef.current;
    const card = cardRef.current;
    if (!wrap || !card) return;

    gsap.killTweensOf([wrap, card]);

    if (isFirstRender.current) {
      gsap.set(wrap, { height: 0 });
      gsap.set(card, { opacity: 0, y: -8, scale: 0.96 });
      isFirstRender.current = false;
      return;
    }

    if (isOpen) {
      gsap.to(wrap, {
        height: 'auto',
        duration: 0.36,
        ease: 'power3.out',
        overwrite: true,
      });
      gsap.fromTo(
        card,
        { opacity: 0, y: -8, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.34,
          delay: 0.04,
          ease: 'expo.out',
          overwrite: true,
        }
      );
    } else {
      gsap.to(card, {
        opacity: 0,
        y: -6,
        scale: 0.96,
        duration: 0.2,
        ease: 'power2.in',
        overwrite: true,
      });
      gsap.to(wrap, {
        height: 0,
        duration: 0.28,
        ease: 'power3.inOut',
        overwrite: true,
      });
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleOutside = (e) => {
      if (contentRef.current && !contentRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen]);

  return (
    <section
      ref={sectionRef}
      id="partner"
      aria-label="Partner TradeWave"
      className="bg-[#020306] px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
    >
      <div ref={contentRef} className="mx-auto max-w-3xl text-center">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          className="btn-blue-glossy inline-flex items-center justify-center gap-2.5 rounded-xl px-6 py-3 text-sm font-bold tracking-wide cursor-pointer sm:px-7 sm:py-3.5"
        >
          <Handshake className="h-4 w-4" />
          Partner
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-300 ${
              isOpen ? 'rotate-180' : 'rotate-0'
            }`}
          />
        </button>

        <div ref={dropdownWrapRef} className="overflow-hidden">
          <div className="pt-4">
            <div
              ref={cardRef}
              className="mx-auto flex w-full max-w-xs items-center justify-between rounded-2xl border border-white/12 bg-[#070A11] px-4 py-3.5 text-left shadow-[0_18px_45px_rgba(0,0,0,0.6)] sm:max-w-sm sm:px-5 sm:py-4"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 font-mono text-base font-extrabold text-blue-300">
                  N
                </div>
                <div>
                  <p className="text-base font-extrabold tracking-tight text-white sm:text-lg">
                    Nexotis
                  </p>
                  <p className="text-[11px] text-[#94A3B8]">Official Partner</p>
                </div>
              </div>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] font-medium text-slate-300">
                Partner
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
