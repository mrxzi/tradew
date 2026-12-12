import React from 'react';

export default function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#020306]"
    >
      {/* Pure multi-stop radial gradients (zero GPU filter:blur overhead on mobile) */}
      <div
        className="animate-aurora-drift absolute -left-[18%] -top-[22%] h-[95%] w-[95%] opacity-90"
        style={{
          background:
            'radial-gradient(ellipse 55% 48% at 45% 38%, rgba(37, 99, 235, 0.34) 0%, rgba(29, 78, 216, 0.14) 38%, rgba(15, 35, 95, 0.04) 62%, rgba(2, 3, 6, 0) 80%)',
        }}
      />
      <div
        className="absolute left-[10%] -top-[12%] h-[85%] w-[75%] opacity-75"
        style={{
          background:
            'radial-gradient(ellipse 48% 52% at 52% 32%, rgba(59, 130, 246, 0.18) 0%, rgba(30, 64, 175, 0.07) 48%, rgba(2, 3, 6, 0) 78%)',
        }}
      />
      <div
        className="absolute bottom-0 right-0 h-[65%] w-[70%] opacity-60"
        style={{
          background:
            'radial-gradient(circle at 70% 55%, rgba(29, 78, 216, 0.16) 0%, rgba(2, 3, 6, 0) 70%)',
        }}
      />

      {/* Subtle architectural chart grid fading cleanly before section edges */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(148, 163, 184, 0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.055) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage:
            'radial-gradient(ellipse 78% 65% at 58% 45%, black 15%, transparent 78%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 78% 65% at 58% 45%, black 15%, transparent 78%)',
        }}
      />
    </div>
  );
}
