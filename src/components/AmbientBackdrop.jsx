import React from 'react';

export default function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#020306]"
    >
      {/* Volumetric diagonal royal-blue light beams with slow ambient Web3 drift */}
      <div
        className="animate-aurora-drift absolute -left-[12%] -top-[18%] h-[90%] w-[85%] opacity-85 blur-[95px]"
        style={{
          background:
            'radial-gradient(ellipse 60% 48% at 44% 36%, rgba(37, 99, 235, 0.42) 0%, rgba(29, 78, 216, 0.18) 46%, rgba(2, 3, 6, 0) 78%)',
        }}
      />
      <div
        className="animate-float-slow-delay absolute left-[18%] -top-[8%] h-[80%] w-[62%] -rotate-[20deg] opacity-70 blur-[115px]"
        style={{
          background:
            'radial-gradient(ellipse 50% 55% at 50% 32%, rgba(59, 130, 246, 0.25) 0%, rgba(30, 64, 175, 0.1) 52%, rgba(2, 3, 6, 0) 80%)',
        }}
      />
      <div
        className="absolute bottom-[5%] -right-[8%] h-[55%] w-[60%] opacity-45 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle at 60% 50%, rgba(29, 78, 216, 0.22) 0%, rgba(2, 3, 6, 0) 70%)',
        }}
      />

      {/* Subtle architectural chart grid fading cleanly before section edges */}
      <div
        className="absolute inset-0 opacity-35"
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
