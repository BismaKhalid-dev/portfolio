import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Layers, Sparkles } from 'lucide-react';

const GITHUB_URL = 'https://github.com/BismaKhalid-dev';

const PROJECTS_DATA = [
  {
    id: 'teezy-club-store',
    title: 'Teezy Club — Storefront & Admin Suite',
    category: 'E-Commerce',
    summary:
      'Men’s tracksuit storefront with slide-out shopping bag, size guides, checkout flow, and admin panel for inventory and orders.',
    image:
      'https://www.broncoo.com/cdn/shop/files/1_7d45aa8c-a854-4b59-9efd-c14b35f14dff.png?v=1784022947&width=1440',
    tags: ['React', 'Tailwind CSS', 'Node.js', 'MongoDB'],
    repoUrl: GITHUB_URL,
  },
  {
    id: 'my-lawyer-app',
    title: 'My Lawyer — Legal Consultation & Booking App',
    category: 'Mobile App',
    summary:
      'Mobile app for finding verified lawyers by specialty, scheduling consultation slots, managing case appointments, and client-lawyer chat.',
    image:
      'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1000&h=800&q=80',
    tags: ['React Native', 'Node.js', 'Express', 'MongoDB'],
    repoUrl: GITHUB_URL,
  },
  {
    id: 'notegenie-ai',
    title: 'NoteGenie AI — Smart Study Workspace',
    category: 'SaaS & AI',
    summary:
      'Turns study notes and PDFs into concise summaries, interactive flashcards, practice quizzes, and contextual Q&A.',
    image:
      'https://cdn.dribbble.com/userupload/48893932/file/c80eeee7d13a2d0fcc04b7eefcc6ab12.png',
    tags: ['React', 'Tailwind CSS', 'OpenAI API', 'PDF Parser'],
    repoUrl: GITHUB_URL,
  },
  {
    id: 'ai-resume-analyzer',
    title: 'AI Resume Analyzer & ATS Studio',
    category: 'SaaS & AI',
    summary:
      'Resume parsing, ATS match scoring, job-description gap insights, AI bullet rewrites, and structured PDF report export.',
    image:
      'https://xtensio.com/wp-content/uploads/2026/12/xtensio-resume-template-and-examples-2026-a-1158x1140-1.webp',
    tags: ['React', 'Node.js', 'MongoDB', 'jsPDF'],
    repoUrl: GITHUB_URL,
  },
  {
    id: 'personal-ai-buddy',
    title: 'PulseChat AI — Conversational Assistant',
    category: 'AI & Mobile',
    summary:
      'Dark-mode conversational AI interface with prompt presets, fast message threads, and responsive mobile-first controls.',
    image:
      'https://cdn.dribbble.com/userupload/45548798/file/5cec20de1c8b696316891631e2246b4b.png',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'REST APIs'],
    repoUrl: GITHUB_URL,
  },
  {
    id: 'ledgerflow-accounts-expense',
    title: 'LedgerFlow — Accounts & Expense Tracker',
    category: 'FinTech & ERP',
    summary:
      'Tracks daily expenses, bank & cash ledgers, financial statements, and printable PDF reports with role-based workflows.',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&h=800&q=80',
    tags: ['React', 'Express', 'MongoDB', 'jsPDF'],
    repoUrl: GITHUB_URL,
  },
];

/* ---------- Offline project mockups (fallback agar image load na ho) ---------- */
const T = '#4fd8d8';
const svgWrap = (inner) =>
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 400' preserveAspectRatio='xMidYMid slice' font-family='system-ui,sans-serif'>` +
  `<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#0d2a33'/><stop offset='1' stop-color='#060913'/></linearGradient></defs>` +
  `<rect width='600' height='400' fill='url(#g)'/>` +
  `<rect x='40' y='32' width='520' height='336' rx='14' fill='#0a1118' stroke='white' stroke-opacity='.1'/>` +
  `<circle cx='62' cy='52' r='4' fill='white' fill-opacity='.25'/><circle cx='76' cy='52' r='4' fill='white' fill-opacity='.25'/><circle cx='90' cy='52' r='4' fill='white' fill-opacity='.25'/>` +
  inner +
  `</svg>`;

const line = (x, y, w, o = 0.16) =>
  `<rect x='${x}' y='${y}' width='${w}' height='8' rx='4' fill='white' fill-opacity='${o}'/>`;

const MOCKUPS = {
  'teezy-club-store': () =>
    svgWrap(
      `<rect x='66' y='78' width='220' height='260' rx='12' fill='#0f2530' stroke='${T}' stroke-opacity='.4'/>` +
        `<text x='176' y='204' fill='${T}' font-size='15' font-weight='700' text-anchor='middle'>TEEZY CLUB</text>` +
        `<text x='176' y='224' fill='#94a3b8' font-size='11' text-anchor='middle'>Storefront &amp; Admin</text>` +
        line(312, 92, 180, 0.28) +
        line(312, 114, 130, 0.14) +
        `<rect x='312' y='148' width='216' height='74' rx='10' fill='white' fill-opacity='.04'/>` +
        `<rect x='312' y='238' width='120' height='34' rx='17' fill='${T}' fill-opacity='.2' stroke='${T}'/>` +
        `<text x='372' y='259' fill='white' font-size='11' text-anchor='middle'>Shop &amp; Bag</text>`
    ),
  'my-lawyer-app': () =>
    svgWrap(
      `<rect x='210' y='56' width='180' height='300' rx='22' fill='#0f2530' stroke='${T}' stroke-opacity='.5'/>` +
        `<text x='300' y='96' fill='${T}' font-size='11' letter-spacing='1.5' text-anchor='middle'>MY LAWYER</text>` +
        `<rect x='228' y='112' width='144' height='64' rx='10' fill='white' fill-opacity='.06'/>` +
        line(240, 128, 92, 0.3) +
        line(240, 146, 68, 0.15) +
        `<rect x='228' y='190' width='144' height='64' rx='10' fill='white' fill-opacity='.06'/>` +
        line(240, 206, 104, 0.3) +
        line(240, 224, 74, 0.15) +
        `<rect x='228' y='274' width='144' height='34' rx='17' fill='${T}'/>` +
        `<text x='300' y='295' fill='#060913' font-size='11' font-weight='700' text-anchor='middle'>Book Consultation</text>`
    ),
  'notegenie-ai': () =>
    svgWrap(
      `<rect x='76' y='82' width='260' height='250' rx='12' fill='#0f2530' stroke='${T}' stroke-opacity='.45'/>` +
        `<text x='98' y='114' fill='${T}' font-size='11' letter-spacing='1.5'>FLASHCARD 4/12</text>` +
        line(98, 138, 190, 0.3) +
        line(98, 160, 150, 0.16) +
        `<rect x='98' y='276' width='72' height='26' rx='13' fill='${T}' fill-opacity='.2'/>` +
        `<text x='134' y='293' fill='${T}' font-size='11' text-anchor='middle'>Flip Card</text>` +
        `<rect x='358' y='82' width='174' height='116' rx='12' fill='white' fill-opacity='.04'/>` +
        `<rect x='358' y='214' width='174' height='118' rx='12' fill='white' fill-opacity='.04'/>`
    ),
  'ai-resume-analyzer': () =>
    svgWrap(
      `<circle cx='168' cy='200' r='54' fill='none' stroke='white' stroke-opacity='.08' stroke-width='10'/>` +
        `<circle cx='168' cy='200' r='54' fill='none' stroke='${T}' stroke-width='10' stroke-linecap='round' stroke-dasharray='295 340' transform='rotate(-90 168 200)'/>` +
        `<text x='168' y='210' fill='white' font-size='28' font-weight='700' text-anchor='middle'>87</text>` +
        `<text x='168' y='282' fill='#94a3b8' font-size='11' text-anchor='middle'>ATS Match Score</text>` +
        line(276, 120, 230, 0.25) +
        `<rect x='276' y='140' width='200' height='8' rx='4' fill='${T}'/>` +
        line(276, 180, 210, 0.25) +
        `<rect x='276' y='200' width='170' height='8' rx='4' fill='${T}'/>` +
        line(276, 240, 220, 0.25) +
        `<rect x='276' y='260' width='225' height='8' rx='4' fill='${T}'/>`
    ),
  'personal-ai-buddy': () =>
    svgWrap(
      `<rect x='76' y='88' width='240' height='46' rx='14' fill='white' fill-opacity='.07'/>` +
        line(96, 107, 170, 0.25) +
        `<rect x='264' y='152' width='260' height='54' rx='14' fill='${T}' fill-opacity='.2'/>` +
        line(284, 175, 190, 0.3) +
        `<rect x='76' y='224' width='220' height='46' rx='14' fill='white' fill-opacity='.07'/>` +
        line(96, 243, 150, 0.25) +
        `<rect x='76' y='300' width='448' height='40' rx='20' fill='white' fill-opacity='.05' stroke='white' stroke-opacity='.12'/>` +
        `<circle cx='502' cy='320' r='13' fill='${T}'/>`
    ),
  'ledgerflow-accounts-expense': () =>
    svgWrap(
      `<rect x='66' y='80' width='146' height='74' rx='10' fill='white' fill-opacity='.05'/>` +
        `<text x='82' y='108' fill='#94a3b8' font-size='11'>Expenses</text>` +
        `<text x='82' y='136' fill='white' font-size='20' font-weight='700'>42.8k</text>` +
        `<rect x='227' y='80' width='146' height='74' rx='10' fill='white' fill-opacity='.05'/>` +
        `<text x='243' y='108' fill='#94a3b8' font-size='11'>Ledger Bal</text>` +
        `<text x='243' y='136' fill='${T}' font-size='20' font-weight='700'>184k</text>` +
        `<rect x='388' y='80' width='146' height='74' rx='10' fill='white' fill-opacity='.05'/>` +
        `<text x='404' y='108' fill='#94a3b8' font-size='11'>Entries</text>` +
        `<text x='404' y='136' fill='white' font-size='20' font-weight='700'>312</text>` +
        `<rect x='66' y='178' width='468' height='42' rx='8' fill='white' fill-opacity='.04'/>` +
        line(84, 195, 180, 0.25) +
        `<rect x='66' y='232' width='468' height='42' rx='8' fill='white' fill-opacity='.03'/>` +
        line(84, 249, 210, 0.25) +
        `<rect x='66' y='286' width='468' height='42' rx='8' fill='white' fill-opacity='.04'/>` +
        line(84, 303, 160, 0.25)
    ),
};

const getImage = (project) =>
  project.image ||
  (MOCKUPS[project.id]
    ? `data:image/svg+xml;utf8,${encodeURIComponent(MOCKUPS[project.id]())}`
    : null);

const FILTERS = ['All', 'E-Commerce', 'Mobile App', 'SaaS & AI', 'FinTech & ERP'];

const ProjectCard = ({ project, index }) => {
  const [failed, setFailed] = useState(false);
  const mock = getImage({ id: project.id, image: null });
  const src = !failed && project.image ? project.image : mock;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a101d] transition-all duration-300 hover:-translate-y-1 hover:border-[#4fd8d8]/40 hover:shadow-[0_24px_60px_-20px_rgba(0,139,139,0.4)]">
      {/* Top Half: Image + Hover Overlay with Visit Button */}
      <div className="relative h-60 sm:h-64 w-full overflow-hidden bg-[#0b1a22] border-b border-white/[0.08]">
        {src && (
          <img
            src={src}
            alt={project.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => (src !== mock ? setFailed(true) : null)}
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
          />
        )}

        {/* Top-left subtle category pill */}
        <span className="absolute left-4 top-4 z-10 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#060913]/80 px-3 py-1 text-[11px] font-mono tracking-wider text-slate-200 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-[#4fd8d8]" />
          {project.category}
        </span>

        {/* Image Hover Overlay -> Clickable "Visit" GitHub CTA */}
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${project.title} on GitHub`}
          className="absolute inset-0 z-20 flex items-center justify-center bg-[#060913]/75 backdrop-blur-[3px] opacity-0 transition-opacity duration-300 group-hover:opacity-100 focus-visible:opacity-100"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-[#008b8b] px-5 py-2.5 text-xs font-mono font-semibold uppercase tracking-[0.18em] text-white ring-4 ring-[#4fd8d8]/20 shadow-[0_0_30px_rgba(0,139,139,0.55)] transition-all duration-200 hover:bg-[#4fd8d8] hover:text-[#060913] hover:scale-105">
            <span>Visit</span>
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </a>
      </div>

      {/* Bottom Half: Always-Visible Title, Description & Tech Stack */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[11px] font-mono tracking-[0.2em] text-[#4fd8d8]">
              /{String(index + 1).padStart(2, '0')}
            </span>
          </div>

          <h3 className="text-lg sm:text-xl font-semibold leading-snug tracking-tight text-white group-hover:text-[#4fd8d8] transition-colors">
            {project.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
            {project.summary}
          </p>
        </div>

        {/* Tech Stack Badges */}
        <div className="mt-5 pt-4 border-t border-white/[0.07] flex flex-wrap gap-2">
          {project.tags?.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/[0.09] bg-white/[0.025] px-3 py-1 text-[11px] font-mono text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
};

const ProjectsSection = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS_DATA;
    if (activeFilter === 'SaaS & AI') {
      return PROJECTS_DATA.filter(
        (p) => p.category === 'SaaS & AI' || p.category === 'AI & Mobile'
      );
    }
    return PROJECTS_DATA.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  return (
    <section
      id="projects"
      className="relative bg-[#060913] text-slate-100 py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/[0.08] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[42%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[320px] bg-[#008b8b]/[0.07] rounded-full blur-[145px]"
      />

      <div className="max-w-5xl mx-auto w-full relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/[0.08]">
          <div>
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-px w-6 bg-[#4fd8d8]/60" />
              <span className="text-xs font-mono tracking-[0.22em] uppercase text-[#4fd8d8]">
                Selected Work
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight leading-[1.12] text-white">
              Shipped <span className="text-[#4fd8d8]">products</span> &amp;
              systems.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono tracking-wider uppercase transition-all cursor-pointer ${
                    active
                      ? 'bg-[#008b8b] text-white shadow-[0_0_20px_rgba(0,139,139,0.28)]'
                      : 'bg-white/[0.02] border border-white/[0.08] text-slate-400 hover:text-white hover:border-[#4fd8d8]/40'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Project Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 pt-12">
          {visibleProjects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* Bottom strip */}
        <div className="mt-14 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <span className="inline-flex items-center gap-2">
            <Layers className="w-3.5 h-3.5 text-[#4fd8d8]" />
            <span>SELECTED BUILDS · WEB, MOBILE &amp; FULL-STACK</span>
          </span>
          {/* <span className="inline-flex items-center gap-2 text-slate-400">
            <Sparkles className="w-3.5 h-3.5 text-[#4fd8d8]/70" />
            <span>Hover any project preview to visit GitHub</span>
          </span> */}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;