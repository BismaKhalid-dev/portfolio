import { ArrowRight } from 'lucide-react';

const HeroSection = () => {
  const highlights = [
    { label: 'Focus', value: 'React, TypeScript & System UI' },
    { label: 'Approach', value: 'Fast, Accessible & Scalable' },
    { label: 'Status', value: 'Open to Select Projects', active: true },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen bg-[#060913] text-slate-100 pt-28 sm:pt-32 pb-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center overflow-hidden"
    >
      {/* Subtle Staggered Architectural Grid (Matte, low-contrast, radial edge fade) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          maskImage:
            'radial-gradient(ellipse 72% 62% at 50% 44%, #000 15%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 72% 62% at 50% 44%, #000 15%, transparent 100%)',
        }}
      >
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="hero-staggered-grid"
              width="120"
              height="80"
              patternUnits="userSpaceOnUse"
            >
              {/* Soft tonal contrast tile */}
              <rect
                x="45"
                y="20"
                width="60"
                height="40"
                fill="rgba(255, 255, 255, 0.012)"
              />

              {/* Horizontal row hairlines */}
              <path
                d="M 0 20 L 120 20 M 0 60 L 120 60"
                fill="none"
                stroke="rgba(148, 163, 184, 0.075)"
                strokeWidth="1"
              />

              {/* Staggered vertical dividers (60px offset modules) */}
              <path
                d="M 45 20 L 45 60 M 105 20 L 105 60 M 15 0 L 15 20 M 75 0 L 75 20 M 15 60 L 15 80 M 75 60 L 75 80"
                fill="none"
                stroke="rgba(148, 163, 184, 0.075)"
                strokeWidth="1"
              />

              {/* Quiet matte node dots at intersections */}
              <g fill="rgba(148, 163, 184, 0.22)">
                <circle cx="15" cy="20" r="1.1" />
                <circle cx="75" cy="20" r="1.1" />
                <circle cx="45" cy="60" r="1.1" />
                <circle cx="105" cy="60" r="1.1" />
              </g>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-staggered-grid)" />
        </svg>
      </div>

      {/* Whisper-quiet Ambient Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[38%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[320px] bg-[#008b8b]/[0.08] rounded-full blur-[140px]"
      />

      {/* Centered Hero Container */}
      <div className="max-w-5xl mx-auto w-full relative z-10 flex flex-col items-center text-center">
        {/* Minimal Centered Eyebrow */}
        <div className="inline-flex items-center gap-3 mb-6">
          <span className="h-px w-6 bg-[#4fd8d8]/60" />
          <span className="text-xs font-mono tracking-[0.22em] uppercase text-[#4fd8d8]">
            Portfolio &amp; Architecture
          </span>
          <span className="h-px w-6 bg-[#4fd8d8]/60" />
        </div>

        {/* Clean, Centered Display Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-[64px] font-semibold tracking-tight leading-[1.08] text-white max-w-4xl">
          I build calm,{' '}
          <span className="text-[#4fd8d8]">high-craft</span> web experiences.
        </h1>

        {/* Short, Direct Intro */}
        <p className="mt-6 text-base sm:text-lg text-slate-400 max-w-2xl leading-relaxed">
          Frontend &amp; full-stack developer crafting interfaces that feel
          effortless—combining clean visual hierarchy, responsive motion, and
          reliable engineering.
        </p>

        {/* Centered Actions */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#008b8b] hover:bg-[#009e9e] text-white text-sm font-medium transition-colors duration-200 shadow-[0_0_25px_rgba(0,139,139,0.22)]"
          >
            <span>View Selected Work</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>

        </div>

        {/* Centered Horizontal Summary Strip */}
        <div className="mt-16 pt-7 border-t border-white/[0.08] w-full max-w-4xl grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
          {highlights.map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center text-center gap-1.5"
            >
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-slate-500">
                {item.label}
              </span>
              <span className="inline-flex items-center justify-center gap-2 text-sm text-slate-200 font-medium">
                {item.active && (
                  <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                )}
                <span>{item.value}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;


