import { Code2, Briefcase, Mail, ArrowUp } from 'lucide-react';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const SOCIAL_LINKS = [
  {
    name: 'GitHub',
    href: 'https://github.com/BismaKhalid-dev',
    icon: Code2,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/bisma-khalid-bba107378/',
    icon: Briefcase,
  },
  {
    name: 'Email',
    href: 'mailto:bisma.khalid.dev@example.com',
    icon: Mail,
  },
];

const FooterSection = () => {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#060913] text-slate-300 border-t border-white/[0.08] px-4 sm:px-6 lg:px-8 pt-14 pb-10 overflow-hidden">
      {/* Subtle Ambient Teal Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[520px] h-[180px] bg-[#008b8b]/[0.06] rounded-full blur-[130px]"
      />

      <div className="max-w-5xl mx-auto w-full relative z-10">
        {/* Top Row: Brand Summary, Quick Links & Social Actions */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10 pb-10 border-b border-white/[0.08]">
          {/* Brand Block */}
          <div className="max-w-sm space-y-3">
            <a
              href="#"
              className="inline-flex items-center gap-2.5 text-base font-semibold tracking-tight text-white"
            >
              <span className="h-2 w-2 rounded-full bg-[#4fd8d8] shadow-[0_0_12px_rgba(79,216,216,0.7)]" />
              <span>
                Bisma <span className="text-[#4fd8d8]">Khalid</span>
              </span>
            </a>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Full-stack web and mobile developer crafting clean, responsive,
              and reliable digital products.
            </p>
          </div>

          {/* Navigation & Socials */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-8 sm:gap-12">
            <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-6 gap-y-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-xs font-mono uppercase tracking-wider text-slate-400 hover:text-[#4fd8d8] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2.5">
              {SOCIAL_LINKS.map((item) => {
                const IconComponent = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target={item.name === 'Email' ? undefined : '_blank'}
                    rel={item.name === 'Email' ? undefined : 'noopener noreferrer'}
                    aria-label={item.name}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.09] bg-white/[0.02] text-slate-300 hover:border-[#4fd8d8]/50 hover:text-[#4fd8d8] transition-colors"
                  >
                    <IconComponent className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Scroll-to-Top Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <span>© {new Date().getFullYear()} Bisma Khalid. All rights reserved.</span>

          <button
            type="button"
            aria-label="Back to top"
            title="Back to top"
            onClick={handleScrollTop}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#4fd8d8]/40 bg-gradient-to-br from-[#008b8b] via-[#00a3a3] to-[#2563eb] text-white shadow-[0_0_16px_rgba(0,139,139,0.3)] transition-all hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_0_22px_rgba(79,216,216,0.4)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4fd8d8]"
          >
            <ArrowUp aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
 