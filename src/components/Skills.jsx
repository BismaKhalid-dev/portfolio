


// import React, { useState } from 'react';
// import { ArrowUpRight, Layers, Terminal } from 'lucide-react';

// const skillGroups = [
//   {
//     id: 'frontend',
//     index: '01',
//     category: 'Frontend & UI Systems',
//     description: 'Accessible interfaces, state architecture & fluid motion',
//     skills: [
//       { name: 'React.js', detail: 'Hooks, Patterns & Performance' },
//       { name: 'Next.js', detail: 'App Router, SSR & Optimization' },
//       { name: 'TypeScript', detail: 'Strict Types & Scalable Architecture' },
//       { name: 'Tailwind CSS', detail: 'Design Tokens & Responsive Systems' },
//       { name: 'Framer Motion', detail: 'Physics & Micro-interactions' },
//       { name: 'Ant Design / Shadcn', detail: 'Enterprise Component Libraries' },
//       { name: 'React Native', detail: 'Cross-Platform Mobile Apps' },
//       { name: 'SCSS / CSS3', detail: 'Modern Grid & Custom Styling' },
//     ],
//   },
//   {
//     id: 'backend',
//     index: '02',
//     category: 'Backend & Data Layer',
//     description: 'Scalable APIs, authentication & database modeling',
//     skills: [
//       { name: 'Node.js', detail: 'Asynchronous Server Runtime' },
//       { name: 'Express.js', detail: 'REST APIs & Custom Middleware' },
//       { name: 'MongoDB', detail: 'Schema Design & Aggregations' },
//       { name: 'Auth & Security', detail: 'JWT, RBAC & Protected Routes' },
//     ],
//   },
//   {
//     id: 'craft',
//     index: '03',
//     category: 'Design Craft & Workflow',
//     description: 'From visual hierarchy to production deployment',
//     skills: [
//       { name: 'UI/UX Prototyping', detail: 'Wireframing & Visual Hierarchy' },
//       { name: 'SaaS Dashboards', detail: 'Data-Dense Product Interfaces' },
//       { name: 'Git & GitHub', detail: 'Version Control & Team Workflows' },
//       { name: 'Document Engines', detail: 'Automated PDF & Print Flows' },
//     ],
//   },
// ];

// const SkillsSection = () => {
//   const [hoveredSkill, setHoveredSkill] = useState(null);

//   return (
//     <section
//       id="skills"
//       className="relative bg-[#060913] text-slate-100 py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/[0.08] overflow-hidden"
//     >
//       {/* Matching Hero Staggered Architectural Grid */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute inset-0"
//         style={{
//           maskImage:
//             'radial-gradient(ellipse 75% 65% at 50% 45%, #000 10%, transparent 100%)',
//           WebkitMaskImage:
//             'radial-gradient(ellipse 75% 65% at 50% 45%, #000 10%, transparent 100%)',
//         }}
//       >
//         <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
//           <defs>
//             <pattern
//               id="skills-architectural-grid"
//               width="120"
//               height="80"
//               patternUnits="userSpaceOnUse"
//             >
//               <rect
//                 x="45"
//                 y="20"
//                 width="60"
//                 height="40"
//                 fill="rgba(255, 255, 255, 0.01)"
//               />
//               <path
//                 d="M 0 20 L 120 20 M 0 60 L 120 60"
//                 fill="none"
//                 stroke="rgba(148, 163, 184, 0.065)"
//                 strokeWidth="1"
//               />
//               <path
//                 d="M 45 20 L 45 60 M 105 20 L 105 60 M 15 0 L 15 20 M 75 0 L 75 20 M 15 60 L 15 80 M 75 60 L 75 80"
//                 fill="none"
//                 stroke="rgba(148, 163, 184, 0.065)"
//                 strokeWidth="1"
//               />
//               <g fill="rgba(148, 163, 184, 0.2)">
//                 <circle cx="15" cy="20" r="1.1" />
//                 <circle cx="75" cy="20" r="1.1" />
//                 <circle cx="45" cy="60" r="1.1" />
//                 <circle cx="105" cy="60" r="1.1" />
//               </g>
//             </pattern>
//           </defs>
//           <rect width="100%" height="100%" fill="url(#skills-architectural-grid)" />
//         </svg>
//       </div>

//       {/* Whisper-quiet Ambient Depth */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[300px] bg-[#008b8b]/[0.06] rounded-full blur-[140px]"
//       />

//       <div className="max-w-5xl mx-auto w-full relative z-10">
//         {/* Minimal Left-Aligned Editorial Header (Contrast to Hero or keeps clean flow) */}
//         <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/[0.08]">
//           <div>
//             <div className="inline-flex items-center gap-3 mb-4">
//               <span className="h-px w-6 bg-[#4fd8d8]/60" />
//               <span className="text-xs font-mono tracking-[0.22em] uppercase text-[#4fd8d8]">
//                 Capabilities &amp; Stack
//               </span>
//             </div>
//             <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight leading-[1.12] text-white">
//               Core <span className="text-[#4fd8d8]">technical</span> toolkit.
//             </h2>
//           </div>

//           <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
//             No bloated abstractions—just modern, reliable technologies chosen
//             for speed, maintainability, and clean UI execution.
//           </p>
//         </div>

//         {/* Card-Free Architectural Rows */}
//         <div className="divide-y divide-white/[0.08]">
//           {skillGroups.map((group) => (
//             <div
//               key={group.id}
//               className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
//             >
//               {/* Left Column: Category Index & Title */}
//               <div className="lg:col-span-4 space-y-2">
//                 <div className="flex items-center gap-2.5 text-xs font-mono text-[#4fd8d8]">
//                   <span>{group.index}</span>
//                   <span className="h-px w-4 bg-[#4fd8d8]/40" />
//                   <span className="uppercase tracking-[0.18em] text-slate-500">
//                     Domain
//                   </span>
//                 </div>
//                 <h3 className="text-xl font-medium text-white tracking-tight">
//                   {group.category}
//                 </h3>
//                 <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-xs">
//                   {group.description}
//                 </p>
//               </div>

//               {/* Right Column: Clean Hairline Matrix (No Cards) */}
//               <div className="lg:col-span-8">
//                 <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-white/[0.08]">
//                   {group.skills.map((skill) => {
//                     const isHovered = hoveredSkill === skill.name;
//                     return (
//                       <div
//                         key={skill.name}
//                         onMouseEnter={() => setHoveredSkill(skill.name)}
//                         onMouseLeave={() => setHoveredSkill(null)}
//                         className="group relative p-4 sm:p-5 border-r border-b border-white/[0.08] bg-transparent hover:bg-white/[0.025] transition-colors duration-200 flex items-center justify-between gap-3"
//                       >
//                         {/* Subtle Left Teal Accent Bar on Hover */}
//                         <span
//                           className={`absolute left-0 top-3 bottom-3 w-[2px] bg-[#4fd8d8] transition-opacity duration-200 ${
//                             isHovered ? 'opacity-100' : 'opacity-0'
//                           }`}
//                         />

//                         <div>
//                           <div className="text-sm font-medium text-slate-200 group-hover:text-white transition-colors">
//                             {skill.name}
//                           </div>
//                           <div className="mt-0.5 text-xs text-slate-500 group-hover:text-slate-400 transition-colors">
//                             {skill.detail}
//                           </div>
//                         </div>

//                         <ArrowUpRight className="w-3.5 h-3.5 text-slate-700 group-hover:text-[#4fd8d8] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
//                       </div>
//                     );
//                   })}
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Minimal Footer Line */}
//         <div className="pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
//           <span className="inline-flex items-center gap-2">
//             <Terminal className="w-3.5 h-3.5 text-[#4fd8d8]" />
//             <span>PRODUCTION-TESTED ARCHITECTURE</span>
//           </span>
//           <span className="inline-flex items-center gap-2 text-slate-400">
//             <Layers className="w-3.5 h-3.5 text-[#4fd8d8]/70" />
//             <span>Type-Safe · Responsive · Accessible</span>
//           </span>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default SkillsSection;


import React, { useState } from 'react';
import {
  Atom, Triangle, FileType2, Wind, Sparkles, Component, Smartphone, Palette,
  Server, Route, Database, ShieldCheck, PenTool, LayoutDashboard, GitBranch, FileText,
} from 'lucide-react';

const skill = (name, detail, Icon) => ({ name, detail, Icon });

const skillGroups = [
  {
    id: 'frontend',
    tab: 'Frontend',
    category: 'Frontend & UI Systems',
    description: 'Accessible interfaces, state architecture & fluid motion',
    skills: [
      skill('React.js', 'Hooks, Patterns & Performance', Atom),
      skill('Next.js', 'App Router, SSR & Optimization', Triangle),
      skill('TypeScript', 'Strict Types & Scalable Architecture', FileType2),
      skill('Tailwind CSS', 'Design Tokens & Responsive Systems', Wind),
      skill('Framer Motion', 'Physics & Micro-interactions', Sparkles),
      skill('Ant Design / Shadcn', 'Enterprise Component Libraries', Component),
      skill('React Native', 'Cross-Platform Mobile Apps', Smartphone),
      skill('SCSS / CSS3', 'Modern Grid & Custom Styling', Palette),
    ],
  },
  {
    id: 'backend',
    tab: 'Backend',
    category: 'Backend & Data Layer',
    description: 'Scalable APIs, authentication & database modeling',
    skills: [
      skill('Node.js', 'Asynchronous Server Runtime', Server),
      skill('Express.js', 'REST APIs & Custom Middleware', Route),
      skill('MongoDB', 'Schema Design & Aggregations', Database),
      skill('Auth & Security', 'JWT, RBAC & Protected Routes', ShieldCheck),
    ],
  },
  {
    id: 'craft',
    tab: 'Workflow',
    category: 'Design Craft & Workflow',
    description: 'From visual hierarchy to production deployment',
    skills: [
      skill('UI/UX Prototyping', 'Wireframing & Visual Hierarchy', PenTool),
      skill('SaaS Dashboards', 'Data-Dense Product Interfaces', LayoutDashboard),
      skill('Git & GitHub', 'Version Control & Team Workflows', GitBranch),
      skill('Document Engines', 'Automated PDF & Print Flows', FileText),
    ],
  },
];

const tabs = [{ id: 'all', tab: 'All' }, ...skillGroups];

// Cursor-following glow: position is stored in CSS variables, so no re-render
const trackPointer = (e) => {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--x', `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty('--y', `${e.clientY - box.top}px`);
};

const allSkills = skillGroups.flatMap((g) => g.skills);

const motionCss = `
  @keyframes skill-in { from { opacity: 0; transform: translateY(14px); } }
  .skill-in { animation: skill-in .45s ease-out backwards; }
  @media (prefers-reduced-motion: reduce) { .skill-in { animation: none; } }
`;

const SkillsSection = () => {
  const [active, setActive] = useState('all');
  const visible = skillGroups.filter((g) => active === 'all' || g.id === active);

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="relative overflow-clip border-t border-white/[0.08] bg-[#060913] px-4 py-24 text-slate-100 sm:px-6 sm:py-32 lg:px-8"
    >
      <style>{motionCss}</style>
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
              id="skills-staggered-grid"
              width="120"
              height="80"
              patternUnits="userSpaceOnUse"
            >
              <rect
                x="45"
                y="20"
                width="60"
                height="40"
                fill="rgba(255, 255, 255, 0.012)"
              />
              <path
                d="M 0 20 L 120 20 M 0 60 L 120 60"
                fill="none"
                stroke="rgba(148, 163, 184, 0.075)"
                strokeWidth="1"
              />
              <path
                d="M 45 20 L 45 60 M 105 20 L 105 60 M 15 0 L 15 20 M 75 0 L 75 20 M 15 60 L 15 80 M 75 60 L 75 80"
                fill="none"
                stroke="rgba(148, 163, 184, 0.075)"
                strokeWidth="1"
              />
              <g fill="rgba(148, 163, 184, 0.22)">
                <circle cx="15" cy="20" r="1.1" />
                <circle cx="75" cy="20" r="1.1" />
                <circle cx="45" cy="60" r="1.1" />
                <circle cx="105" cy="60" r="1.1" />
              </g>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#skills-staggered-grid)" />
        </svg>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-40 h-[300px] w-[520px] -translate-x-1/2 rounded-full bg-[#008b8b]/10 blur-[140px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-5xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 id="skills-title" className="text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl">
            Core technical toolkit.
          </h2>
          <p className="max-w-sm text-sm leading-relaxed text-slate-400">
            No bloated abstractions. Just modern, reliable technologies chosen for speed,
            maintainability, and clean UI execution.
          </p>
        </div>

        <div role="group" aria-label="Filter skills" className="mt-10 flex flex-wrap gap-2 border-b border-white/[0.08] pb-6">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={active === t.id}
              onClick={() => setActive(t.id)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4fd8d8] ${
                active === t.id
                  ? 'border-[#4fd8d8] bg-[#4fd8d8] text-[#060913]'
                  : 'border-white/10 text-slate-300 hover:border-white/30 hover:text-white'
              }`}
            >
              {t.tab}
              <span className="ml-2 text-xs tabular-nums opacity-60">
                {t.skills ? t.skills.length : allSkills.length}
              </span>
            </button>
          ))}
        </div>

        <div className="divide-y divide-white/[0.08]">
          {visible.map((group) => (
            <div key={`${active}-${group.id}`} className="grid grid-cols-1 items-start gap-8 py-12 lg:grid-cols-12 lg:gap-10">
              <div className="space-y-2 lg:sticky lg:top-24 lg:col-span-4">
                <h3 className="text-xl font-medium tracking-tight text-white">{group.category}</h3>
                <p className="max-w-xs text-sm leading-relaxed text-slate-400">{group.description}</p>
              </div>

              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-8">
                {group.skills.map(({ name, detail, Icon }, i) => (
                  <li
                    key={name}
                    onMouseMove={trackPointer}
                    style={{ animationDelay: `${i * 50}ms` }}
                    className="skill-in group relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#0a0f1d]/80 transition-colors duration-300 hover:border-[#4fd8d8]/40"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{
                        background:
                          'radial-gradient(180px circle at var(--x, 50%) var(--y, 50%), rgba(79,216,216,.13), transparent 70%)',
                      }}
                    />
                    <div className="relative flex items-center gap-4 p-4">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-300 transition-colors group-hover:border-[#4fd8d8]/50 group-hover:text-[#4fd8d8]">
                        <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <h4 className="text-sm font-medium text-white">{name}</h4>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-400">{detail}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
