import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  Check,
  Copy,
  FileDown,
  GraduationCap,
  Mail,
  MapPin,
  Sparkles,
  User,
} from 'lucide-react';

import profileImg from '../assets/meelook.png';

const CONTACT_EMAIL = 'bisma.khalid.dev@gmail.com'; // Apna email yahan update karein

const PROFILE_META = [
  {
    id: 'education',
    label: 'Education',
    value: 'BS Computer Science', // Apni degree yahan update karein
    icon: GraduationCap,
  },
  {
    id: 'period',
    label: 'Period',
    value: '2021 — 2025', // Apna period yahan update karein
    icon: Calendar,
  },
  {
    id: 'location',
    label: 'Location',
    value: 'Lahore, Pakistan',
    icon: MapPin,
  },
  {
    id: 'email',
    label: 'Email',
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
    icon: Mail,
    copyable: true,
  },
];

const HIGHLIGHTS = [
  { label: 'Core Focus', value: 'Full-Stack Web' },
  { label: 'Architecture', value: 'Scalable & Clean' },
  { label: 'UI Philosophy', value: 'Pixel-Precise' },
];

const About = () => {
  const [copied, setCopied] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0, visible: false });

  const panelRef = useRef(null);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = CONTACT_EMAIL;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
  };

  const handlePanelMouseMove = (e) => {
    const rect = panelRef.current?.getBoundingClientRect();
    if (!rect) return;
    setSpotlight({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      visible: true,
    });
  };

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#060913] text-slate-100 py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06] scroll-mt-20"
    >
      {/* Subtle Masked Architectural Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_70%_50%_at_50%_0%,#000_65%,transparent_100%)]"
      />

      {/* Ambient Studio Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[680px] h-[340px] rounded-full bg-[#008b8b]/[0.13] blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-[-8%] w-[380px] h-[380px] rounded-full bg-indigo-500/[0.06] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-8 right-[-6%] w-[340px] h-[340px] rounded-full bg-[#4fd8d8]/[0.06] blur-[140px]"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* 1. Editorial Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.08] mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#4fd8d8]" />
            <span className="text-[11px] font-mono tracking-[0.22em] uppercase text-[#4fd8d8]">
              About Me
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.03em] leading-[1.15] text-white">
            Crafting clean digital experiences with{' '}
            <span className="bg-gradient-to-r from-[#4fd8d8] via-teal-200 to-[#00b3b3] bg-clip-text text-transparent">
              purpose &amp; precision.
            </span>
          </h2>

          <p className="mt-3.5 text-sm sm:text-base text-slate-400 leading-relaxed max-w-xl mx-auto">
            A closer look into who I am, my engineering mindset, and how I turn
            complex ideas into reliable products.
          </p>
        </div>

        {/* 2. Asymmetric Bento Layout */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
          {/* LEFT: Editorial Portrait Card */}
          <div className="lg:col-span-4">
            <div className="group relative h-full rounded-3xl p-[1px] bg-gradient-to-b from-white/20 via-white/[0.07] to-white/[0.02] shadow-[0_24px_60px_-18px_rgba(0,0,0,0.85)] transition-all duration-500 hover:from-[#4fd8d8]/40">
              {/* Top Specular Edge */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#4fd8d8]/60 to-transparent"
              />

              <div className="h-full rounded-[23px] bg-[#0a101f]/95 backdrop-blur-xl p-3 flex flex-col">
                <div className="relative aspect-[4/4] sm:aspect-[16/10] lg:aspect-auto lg:flex-1 lg:min-h-[320px] w-full rounded-2xl overflow-hidden bg-[#0d1528] border border-white/[0.08]">
                  {!imgError ? (
                    <img
                      src={profileImg}
                      alt="BK portrait"
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      onError={() => setImgError(true)}
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-slate-500 gap-2.5">
                      <div className="w-14 h-14 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-[#4fd8d8]">
                        <User className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-mono">me.jpeg</span>
                    </div>
                  )}

                  {/* Subtle Corner Viewfinder Brackets */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-3 left-3 w-3 h-3 border-t border-l border-[#4fd8d8]/50 rounded-tl-sm opacity-70 group-hover:opacity-100 transition-opacity"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-3 right-3 w-3 h-3 border-t border-r border-[#4fd8d8]/50 rounded-tr-sm opacity-70 group-hover:opacity-100 transition-opacity"
                  />

                  {/* Bottom Scrim */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#060913] via-[#060913]/60 to-transparent"
                  />

                  {/* Floating Glass Nameplate */}
                  <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-[#060913]/80 backdrop-blur-md border border-white/10 px-3.5 py-2.5 flex items-center justify-between gap-3 shadow-lg">
                    <div>
                      <div className="text-sm font-semibold text-white tracking-tight leading-tight">
                        Bisma Khalid
                      </div>
                      <div className="text-[11px] font-mono text-slate-400 mt-0.5">
                        Full Stack Developer
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[11px] font-medium text-emerald-300 shrink-0 shadow-[0_0_12px_rgba(16,185,129,0.2)]">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                      </span>
                      Available
                    </span>
                  </div>
                </div>

                {/* Card Footer Metadata */}
                <div className="px-2 pt-3 pb-1 flex items-center justify-between gap-3 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#4fd8d8]" />
                    <span>Lahore, Pakistan</span>
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-white/[0.03] border border-white/[0.06] font-mono text-[11px] text-slate-400">
                    BS CS · 2021–2025
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Bio, Highlights, Info Grid & Actions */}
          <div className="lg:col-span-8">
            <div
              ref={panelRef}
              onMouseMove={handlePanelMouseMove}
              onMouseLeave={() =>
                setSpotlight((prev) => ({ ...prev, visible: false }))
              }
              className="relative h-full rounded-3xl p-[1px] bg-gradient-to-b from-white/20 via-white/[0.07] to-white/[0.02] shadow-[0_24px_60px_-18px_rgba(0,0,0,0.85)]"
            >
              <div className="relative h-full rounded-[23px] bg-[#0a101f]/95 backdrop-blur-xl p-6 sm:p-7 lg:p-8 flex flex-col justify-between overflow-hidden">
                {/* Cursor-following radial spotlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-px transition-opacity duration-300"
                  style={{
                    opacity: spotlight.visible ? 1 : 0,
                    background: `radial-gradient(460px circle at ${spotlight.x}px ${spotlight.y}px, rgba(79, 216, 216, 0.09), transparent 70%)`,
                  }}
                />

                {/* Top Specular Hairline */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#4fd8d8]/50 to-transparent"
                />

                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.2em] text-[#4fd8d8]">
                    <span className="h-px w-5 bg-[#4fd8d8]/60" />
                    <span>Who I Am</span>
                  </div>

                  <h3 className="mt-2 text-xl sm:text-2xl lg:text-[26px] font-semibold text-white tracking-tight">
                    Hi, I’m Bisma Khalid - Full Stack Developer
                  </h3>

                  <div className="mt-3.5 space-y-3 text-sm sm:text-[15px] text-slate-400 leading-[1.7]">
                    <p>
                      I’m a passionate developer who loves turning ideas into
                      clean, fast, and user-friendly web applications. I focus
                      on writing maintainable code while keeping design and user
                      experience at the center of every project.
                    </p>
                    <p>
                      From crafting responsive frontend interfaces with{' '}
                      <span className="text-slate-100 font-medium">
                        React and Tailwind CSS
                      </span>{' '}
                      to building reliable backend APIs, I enjoy solving
                      real-world problems through thoughtful software.
                    </p>
                  </div>

                  {/* Quick Highlights Strip */}
                  <div className="mt-5 grid grid-cols-3 gap-2.5 sm:gap-3">
                    {HIGHLIGHTS.map((item) => (
                      <div
                        key={item.label}
                        className="rounded-xl bg-[#060913]/60 border border-white/[0.06] px-3 py-2.5"
                      >
                        <div className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-slate-500">
                          {item.label}
                        </div>
                        <div className="mt-0.5 text-xs sm:text-sm font-semibold text-slate-200 truncate">
                          {item.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Hairline Divider */}
                <div className="relative z-10 my-5 h-px bg-gradient-to-r from-white/[0.08] via-white/[0.12] to-transparent" />

                {/* Bottom Info Grid + CTAs */}
                <div className="relative z-10">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {PROFILE_META.map((item) => {
                      const Icon = item.icon;

                      if (item.copyable) {
                        return (
                          <div
                            key={item.id}
                            className="group/item flex items-center justify-between gap-2 p-3 rounded-xl bg-[#060913]/70 border border-white/[0.07] hover:border-[#4fd8d8]/40 hover:bg-[#0d1528]/80 transition-all duration-200"
                          >
                            <div
                              role="button"
                              tabIndex={0}
                              onClick={handleCopyEmail}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  handleCopyEmail();
                                }
                              }}
                              title="Click to copy email"
                              className="flex items-center gap-3 min-w-0 flex-1 text-left cursor-pointer focus:outline-none"
                            >
                              <div className="w-9 h-9 rounded-lg bg-[#008b8b]/15 border border-[#4fd8d8]/25 group-hover/item:border-[#4fd8d8]/50 group-hover/item:bg-[#008b8b]/25 flex items-center justify-center text-[#4fd8d8] shrink-0 transition-colors">
                                <Icon className="w-4 h-4" />
                              </div>
                              <div className="min-w-0">
                                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                                  {item.label}
                                </div>
                                <div
                                  aria-live="polite"
                                  className="mt-0.5 text-xs sm:text-sm font-medium text-slate-200 truncate"
                                >
                                  {copied ? (
                                    <span className="text-emerald-400">
                                      Copied to clipboard!
                                    </span>
                                  ) : (
                                    item.value
                                  )}
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={handleCopyEmail}
                                aria-label="Copy email"
                                title="Copy email"
                                className="p-1.5 rounded-lg text-slate-400 hover:text-[#4fd8d8] hover:bg-white/[0.06] transition-colors"
                              >
                                {copied ? (
                                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                                ) : (
                                  <Copy className="w-3.5 h-3.5" />
                                )}
                              </button>
                              <a
                                href={item.href}
                                aria-label="Open mail client"
                                title="Send email"
                                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors"
                              >
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </a>
                            </div>
                          </div>
                        );
                      }

                      return (
                        <div
                          key={item.id}
                          className="group/item flex items-center gap-3 p-3 rounded-xl bg-[#060913]/70 border border-white/[0.07] hover:border-white/15 transition-colors duration-200"
                        >
                          <div className="w-9 h-9 rounded-lg bg-[#008b8b]/15 border border-[#4fd8d8]/25 flex items-center justify-center text-[#4fd8d8] shrink-0">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                              {item.label}
                            </div>
                            <div className="mt-0.5 text-xs sm:text-sm font-medium text-slate-200 truncate">
                              {item.value}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* CTA Row */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href="#book-call"
                        className="group relative overflow-hidden inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#008b8b] to-[#00a3a3] hover:from-[#009c9c] hover:to-[#00b8b8] text-white text-xs sm:text-sm font-semibold shadow-[0_0_24px_-4px_rgba(79,216,216,0.5)] hover:shadow-[0_0_32px_-2px_rgba(79,216,216,0.65)] transition-all active:scale-[0.98]"
                      >
                        {/* Subtle Hover Sheen */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                        />
                        <span>Let’s Work Together</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>

                      <a
                        href="#resume"
                        className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-[#4fd8d8]/40 text-slate-200 hover:text-white text-xs sm:text-sm font-medium transition-all"
                      >
                        <FileDown className="w-4 h-4 text-[#4fd8d8] transition-transform duration-200 group-hover:translate-y-0.5" />
                        <span>Resume</span>
                      </a>
                    </div>

                    <span className="inline-flex items-center gap-2 text-xs font-mono text-slate-400">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                      <span>Open to opportunities</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;


