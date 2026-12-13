import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export default function Reveal({
  children,
  className = '',
  delay = 0,
  variant = 'up', // 'up' | 'left' | 'right' | 'scale'
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const fromVars = {
      up: { opacity: 0, y: 24 },
      left: { opacity: 0, x: -24 },
      right: { opacity: 0, x: 24 },
      scale: { opacity: 0, y: 16, scale: 0.96 },
    }[variant];

    const ctx = gsap.context(() => {
      gsap.fromTo(el, fromVars, {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        duration: 0.7,
        delay: delay / 1000,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true,
        },
      });
    }, ref);

    return () => ctx.revert();
  }, [delay, variant]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
