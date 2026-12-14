import React from 'react';

export default function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#020306]"
    >
      {/* Unified full-bleed multi-stop radial gradients (zero box edges or hard lines) */}
      <div
        className="animate-aurora-drift absolute -inset-[20%] opacity-90"
        style={{
          background: [
            'radial-gradient(ellipse 52% 46% at 32% 28%, rgba(37, 99, 235, 0.28) 0%, rgba(29, 78, 216, 0.14) 30%, rgba(17, 45, 118, 0.05) 55%, rgba(2, 3, 6, 0) 82%)',
            'radial-gradient(ellipse 46% 42% at 68% 24%, rgba(59, 130, 246, 0.15) 0%, rgba(30, 64, 175, 0.06) 40%, rgba(2, 3, 6, 0) 78%)',
          ].join(', '),
        }}
      />

      {/* Smooth static lower-right ambient fill across full viewport */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 62% 58%, rgba(29, 78, 216, 0.11) 0%, rgba(15, 38, 102, 0.04) 42%, rgba(2, 3, 6, 0) 78%)',
        }}
      />

      {/* Ultra-fine dither grain prevents dark-blue-to-black gradient banding on displays */}
      <div
        className="absolute inset-0 opacity-[0.028] mix-blend-screen"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  );
}
