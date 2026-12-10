import { useCallback, useEffect, useRef, useState } from 'react';
import {
  CalendarCheck,
  Clock,
  Code2,
  Cpu,
  FolderGit2,
  Home,
  Menu,
  User,
  X,
} from 'lucide-react';

const NAV_LINKS = [
  { name: 'Home', href: '#home', icon: Home },
  { name: 'About Me', href: '#about', icon: User },
  { name: 'Skills Matrix', href: '#skills', icon: Cpu },
  { name: 'Projects', href: '#projects', icon: FolderGit2 },
  { name: 'Experience', href: '#experience', icon: Clock },
  { name: 'Contact', href: '#contact', icon: Clock },
];

const Navbar = () => {
  const [activeLink, setActiveLink] = useState('Home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [indicatorStyle, setIndicatorStyle] = useState({
    left: 0,
    width: 0,
    opacity: 0,
  });

  const navPillRef = useRef(null);
  const linkRefs = useRef({});

  const updateIndicator = useCallback(() => {
    const activeEl = linkRefs.current[activeLink];
    if (!activeEl) return;

    setIndicatorStyle({
      left: activeEl.offsetLeft,
      width: activeEl.offsetWidth,
      opacity: 1,
    });
  }, [activeLink]);

  // Keep the sliding pill aligned on active link change and container resize
  useEffect(() => {
    updateIndicator();

    const container = navPillRef.current;
    if (!container || typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updateIndicator);
      return () => window.removeEventListener('resize', updateIndicator);
    }

    const observer = new ResizeObserver(updateIndicator);
    observer.observe(container);
    window.addEventListener('resize', updateIndicator);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateIndicator);
    };
  }, [updateIndicator]);

  // Track scroll state for backdrop elevation & close mobile menu on desktop resize / Escape
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsMobileMenuOpen(false);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Keep the active navigation item aligned with the section at the top of the viewport.
  useEffect(() => {
    const sections = NAV_LINKS.map((link) => ({
      name: link.name,
      el: document.getElementById(link.href.slice(1)),
    })).filter((item) => item.el);

    if (sections.length === 0) return undefined;

    const updateActiveSection = () => {
      const activeSection = [...sections]
        .reverse()
        .find(({ el }) => el.getBoundingClientRect().top <= 160);

      setActiveLink(activeSection ? activeSection.name : sections[0].name);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);

    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  const handleLinkClick = (name) => {
    setActiveLink(name);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 w-full px-4 sm:px-6 lg:px-8 pt-3 sm:pt-4 pointer-events-none">
      {/* Gradient hairline border wrapper */}
      <div
        className={`pointer-events-auto relative max-w-7xl mx-auto rounded-2xl p-[1px] bg-gradient-to-r from-white/[0.1] via-white/[0.14] to-white/[0.1] transition-shadow duration-300 ${
          isScrolled
            ? 'shadow-[0_14px_40px_-12px_rgba(2,6,23,0.75)]'
            : 'shadow-none'
        }`}
      >
        {/* Main Glass Navbar: background stays constant; only the backdrop behind it blurs on scroll */}
        <nav
          aria-label="Primary navigation"
          className={`relative flex items-center justify-between rounded-[15px] px-4 sm:px-5 py-2.5 bg-white/[0.02] transition-[backdrop-filter,box-shadow] duration-300 ease-out ${
            isScrolled
              ? 'backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]'
              : 'backdrop-blur-none'
          }`}
        >
          {/* Subtle top edge highlight */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
          />

          {/* Left: Brand Logo & Status */}
          <a
            href="#home"
            onClick={() => handleLinkClick('Home')}
            className="flex items-center gap-3.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 rounded-xl pr-1"
          >
            <div className="relative">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-tr from-[#008b8b] via-[#00a3a3] to-[#4fd8d8] flex items-center justify-center ring-1 ring-white/25 shadow-[0_0_20px_rgba(0,139,139,0.45)] group-hover:shadow-[0_0_28px_rgba(79,216,216,0.55)] group-hover:scale-105 transition-all duration-300">
                <Code2 className="w-5 h-5 sm:w-6 sm:h-6 text-white transition-transform duration-300 group-hover:-rotate-6" />
              </div>

              {/* Live availability indicator dot */}
              <span
                title="Available for new projects"
                className="absolute -bottom-0.5 -right-0.5 flex h-3 w-3"
              >
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400 ring-2 ring-[#0b101d]" />
              </span>
            </div>

            <div className="flex flex-col">
              <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-white via-[#a5f3f3] to-[#4fd8d8] bg-clip-text text-transparent group-hover:from-[#4fd8d8] group-hover:to-white transition-all duration-300">
                BK
              </span>
              <span className="text-[10px] font-semibold tracking-[0.22em] text-slate-400 uppercase mt-0.5 flex items-center gap-1.5">
                <span className="text-[#4fd8d8]/80">Full Stack</span> Developer
              </span>
            </div>
          </a>

          {/* Center: Sliding Pill Navigation (Desktop) */}
          <div
            ref={navPillRef}
            className="relative hidden lg:flex items-center bg-[#060913]/85 border border-white/[0.07] rounded-full p-1 shadow-[inset_0_1px_4px_rgba(0,0,0,0.65)]"
          >
            {/* Animated sliding active background */}
            <span
              aria-hidden="true"
              style={{
                transform: `translateX(${indicatorStyle.left}px)`,
                width: `${indicatorStyle.width}px`,
                opacity: indicatorStyle.opacity,
              }}
              className="pointer-events-none absolute left-0 top-1 bottom-1 rounded-full bg-gradient-to-r from-[#008b8b]/25 via-[#00a3a3]/20 to-[#4fd8d8]/25 border border-[#4fd8d8]/30 shadow-[0_0_18px_rgba(79,216,216,0.18)] transition-all duration-300 ease-out"
            >
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-[2px] rounded-full bg-gradient-to-r from-[#008b8b] via-[#4fd8d8] to-white shadow-[0_0_8px_rgba(79,216,216,0.8)]" />
            </span>

            {NAV_LINKS.map((link) => {
              const isActive = activeLink === link.name;
              return (
                <a
                  key={link.name}
                  ref={(el) => {
                    linkRefs.current[link.name] = el;
                  }}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => handleLinkClick(link.name)}
                  className={`relative z-10 px-3.5 xl:px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </div>

          {/* Right: Action Buttons (Tablet & Desktop) */}
          <div className="hidden md:flex items-center gap-2.5">
            {/* Book Call Primary CTA */}
            <a
              href="#contact"
              className="group relative overflow-hidden flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full bg-gradient-to-r from-[#008b8b] via-[#00a3a3] to-[#4fd8d8] text-white text-sm font-semibold ring-1 ring-white/20 shadow-[0_0_20px_rgba(0,139,139,0.38)] hover:shadow-[0_0_28px_rgba(79,216,216,0.5)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              {/* Glossy sheen sweep on hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent"
              />
              <CalendarCheck className="w-4 h-4 relative z-10" />
              <span className="relative z-10 whitespace-nowrap">Book Call</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-slate-300 hover:text-white transition-colors duration-200 active:scale-95"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </div>

      {/* Animated Mobile & Tablet Dropdown Drawer */}
      <div
        className={`lg:hidden max-w-7xl mx-auto grid transition-all duration-300 ease-out ${
          isMobileMenuOpen
            ? 'grid-rows-[1fr] opacity-100 mt-2.5 pointer-events-auto'
            : 'grid-rows-[0fr] opacity-0 pointer-events-none mt-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="rounded-2xl p-[1px] bg-gradient-to-b from-white/15 to-white/5 shadow-2xl">
            <div className="bg-[#0b101d]/95 backdrop-blur-xl rounded-[15px] p-3.5 flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const Icon = link.icon;
                const isActive = activeLink === link.name;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => handleLinkClick(link.name)}
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-gradient-to-r from-[#008b8b]/20 to-[#4fd8d8]/15 text-white border border-[#4fd8d8]/25 shadow-[0_0_16px_rgba(79,216,216,0.12)]'
                        : 'text-slate-300 hover:bg-white/[0.05] hover:text-white border border-transparent'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon
                        className={`w-4 h-4 ${
                          isActive ? 'text-[#4fd8d8]' : 'text-slate-400'
                        }`}
                      />
                      {link.name}
                    </span>
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#4fd8d8] shadow-[0_0_8px_rgba(79,216,216,0.8)]" />
                    )}
                  </a>
                );
              })}

              {/* Mobile-only CTAs (hidden on md+ where header CTAs are already visible) */}
              <div className="md:hidden">
                <div className="h-px bg-white/10 my-2.5" />
                <div>
                  <a
                    href="#contact"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#008b8b] via-[#00a3a3] to-[#4fd8d8] text-white text-sm font-semibold ring-1 ring-white/20 shadow-[0_0_20px_rgba(0,139,139,0.38)]"
                  >
                    <CalendarCheck className="w-4 h-4" />
                    <span>Book Call</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
