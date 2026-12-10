import React from 'react';
import { Briefcase, Code2, GraduationCap } from 'lucide-react';

const TIMELINE_ITEMS = [
  {
    id: 'sps-mern',
    side: 'right',
    period: 'Nov 2025 – Feb 2026',
    badge: 'Full-Stack',
    role: 'MERN Stack Developer',
    org: 'Secure Path Solutions',
    description:
      'Built end-to-end web portals, mobile interfaces, and REST APIs using React, Next.js, TypeScript, React Native, Node.js, Express, and MongoDB.',
    points: [
      'Developed insurance portals, affiliate tracking systems, accounting ledgers, and store inventory workflows',
      'Built role-based dashboards, REST APIs, and printable/PDF reporting modules',
      'Worked across web and mobile interfaces with clean state management and API integration',
    ],
    stack: [
      'React',
      'Next.js',
      'TypeScript',
      'React Native',
      'Node.js',
      'Express',
      'MongoDB',
    ],
    icon: Briefcase,
  },
  {
    id: 'bscs-education',
    side: 'left',
    period: '2021 – 2025',
    badge: 'Education',
    role: 'BS in Computer Science (BSCS)',
    org: 'Bachelor of Science in Computer Science',
    description:
      'Completed four years of BSCS with core computer science fundamentals alongside practical web and mobile development.',
    points: [
      'Built strong foundations in programming, data structures, databases, and software engineering',
      'Applied theoretical concepts to real web, UI, and full-stack software projects',
    ],
    stack: [
      'Computer Science',
      'Data Structures',
      'Databases',
      'TypeScript',
      'Software Engineering',
    ],
    icon: GraduationCap,
  },
  {
    id: 'self-taught-frontend',
    side: 'right',
    period: '2020 – 2023',
    badge: 'Frontend',
    role: 'Frontend Developer (Self-Taught)',
    org: 'Independent Study & Practice',
    description:
      'Started frontend development through self-learning focusing on clean layouts, responsive UI, and interactive components.',
    points: [
      'Mastered responsive web layouts, reusable components, forms, and interactive UI states',
      'Built strong habits around visual polish, layout structure, and self-driven problem solving',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Next.js', 'React Native'],
    icon: Code2,
  },
];

const ExperienceSection = () => {
  return (
    <section
      id="experience"
      className="relative bg-[#060913] text-slate-100 py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/[0.08] overflow-hidden"
    >
      {/* Subtle Ambient Teal Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[320px] bg-[#008b8b]/[0.07] rounded-full blur-[145px]"
      />

      <div className="max-w-5xl mx-auto w-full relative z-10">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <p className="text-[11px] font-mono uppercase tracking-[0.26em] text-[#4fd8d8] mb-3">
            Track Record
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-white">
            Experience &amp; <span className="text-[#4fd8d8]">Education</span>
          </h2>
        </div>

        {/* Alternating Center-Axis Timeline */}
        <div className="relative">
          {/* Center Vertical Line (Desktop) / Left Rail (Mobile) */}
          <div
            aria-hidden="true"
            className="absolute left-5 md:left-1/2 md:-translate-x-1/2 top-2 bottom-2 w-px bg-gradient-to-b from-[#4fd8d8]/60 via-[#008b8b]/50 to-white/[0.08]"
          />

          <div className="space-y-10 md:space-y-12">
            {TIMELINE_ITEMS.map((item) => {
              const IconComponent = item.icon;
              const isLeft = item.side === 'left';

              return (
                <div
                  key={item.id}
                  className="relative grid grid-cols-1 md:grid-cols-2 items-center gap-6 md:gap-12 pl-14 md:pl-0"
                >
                  {/* Center Node Icon */}
                  <div
                    aria-hidden="true"
                    className="absolute left-5 md:left-1/2 -translate-x-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-[#4fd8d8]/50 bg-[#09121e] text-[#4fd8d8] shadow-[0_0_24px_rgba(0,139,139,0.28)] z-10"
                  >
                    <IconComponent className="h-4 w-4" />
                  </div>

                  {/* Left Slot */}
                  <div className={isLeft ? 'md:pr-6' : 'hidden md:block'}>
                    {isLeft && <TimelineCard item={item} />}
                  </div>

                  {/* Right Slot */}
                  <div className={!isLeft ? 'md:pl-6' : 'hidden md:block'}>
                    {!isLeft && <TimelineCard item={item} />}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

const TimelineCard = ({ item }) => {
  return (
    <article className="group rounded-2xl border border-white/[0.08] bg-[#090f1d]/90 p-5 sm:p-6 transition-all duration-300 hover:border-[#4fd8d8]/40 hover:shadow-[0_20px_50px_-24px_rgba(0,139,139,0.45)]">
      {/* Top Row: Date (Left) + Tag Pill (Right) */}
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-mono tracking-wider text-[#4fd8d8] tabular-nums">
          {item.period}
        </span>
        <span className="rounded-md border border-[#4fd8d8]/25 bg-[#008b8b]/15 px-2.5 py-0.5 text-[11px] font-mono text-[#4fd8d8]">
          {item.badge}
        </span>
      </div>

      {/* Role Heading (Default #4fd8d8, No Hover Color Change) */}
      <h3 className="mt-3 text-lg sm:text-xl font-semibold tracking-tight text-[#4fd8d8]">
        {item.role}
      </h3>
      <p className="mt-1 text-xs font-mono text-slate-400">{item.org}</p>

      {/* Summary */}
      <p className="mt-3 text-sm leading-relaxed text-slate-300">
        {item.description}
      </p>

      {/* Bullet Points Inside Same Card */}
      <ul className="mt-3.5 space-y-1.5">
        {item.points.map((point) => (
          <li
            key={point}
            className="flex items-start gap-2 text-xs leading-relaxed text-slate-400"
          >
            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#4fd8d8] shrink-0" />
            <span>{point}</span>
          </li>
        ))}
      </ul>

      {/* Stack Tags */}
      <div className="mt-4 pt-3.5 border-t border-white/[0.07] flex flex-wrap gap-1.5">
        {item.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-white/[0.08] bg-white/[0.025] px-2.5 py-0.5 text-[10px] font-mono text-slate-300"
          >
            {tech}
          </span>
        ))}
      </div>
    </article>
  );
};

export default ExperienceSection;