import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Sparkles, X } from 'lucide-react';

const DISPLAY_FONT = { fontFamily: 'Unbounded, "Unbounded Placeholder", sans-serif' } as const;
const TEKTUR_FONT = { fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' } as const;
const BODY_FONT = { fontFamily: 'Poppins, Inter, sans-serif' } as const;

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectCaseStudy {
  id: number;
  categoryIndex: string;
  category: string;
  badge: string;
  title: string;
  subtitle: string;
  summary: string;
  previewTag: string;
  previewHeadline: string;
  previewImage: string;
  metrics: [ProjectMetric, ProjectMetric];
  deliverables: string[];
}

interface CursorState {
  x: number;
  y: number;
  pctX: number;
  pctY: number;
  show: boolean;
}

const SERVICE_CATEGORIES = [
  { code: '01', label: 'AI Automation And Workflows' },
  { code: '02', label: 'AI Chatbots and AI models Integration' },
  { code: '03', label: 'Web Apps and Software Development' },
  { code: '04', label: 'E-Commerce Stores Development' },
  { code: '05', label: 'Video Editing and Social Media Branding' },
  { code: '06', label: 'Digital Marketing and Social Media Marketing' },
] as const;

const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 1,
    categoryIndex: '01',
    category: 'AI Automation And Workflows',
    badge: 'CASE STUDY',
    title: 'How automated lead & booking workflows cut manual ops for clinics',
    subtitle: 'Automated CRM routing, instant follow-ups, and calendar sync across teams',
    summary:
      'Replaced repetitive spreadsheet handoffs with an event-driven workflow pipeline that qualifies inquiries in seconds, books appointments automatically, and alerts staff only when human action is needed.',
    previewTag: 'WORKFLOW ENGINE',
    previewHeadline: 'AUTO-FLOW',
    previewImage:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
    metrics: [
      { value: '68%', label: 'Reduction in manual admin hours weekly' },
      { value: '3.2x', label: 'Faster response time on incoming leads' },
    ],
    deliverables: ['n8n & API Pipelines', 'Automated CRM Sync', 'Real-Time Alerts'],
  },
  {
    id: 2,
    categoryIndex: '02',
    category: 'AI Chatbots and AI models Integration',
    badge: 'CASE STUDY',
    title: 'How a custom AI assistant turned 24/7 support into qualified bookings',
    subtitle: 'Context-aware AI assistant trained on service catalogs, FAQs, and rules',
    summary:
      'Built a tailored conversational assistant that answers complex service questions accurately, captures structured intake details, and hands off high-intent prospects directly to sales.',
    previewTag: 'AI AGENT',
    previewHeadline: 'NEURAL DESK',
    previewImage:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80',
    metrics: [
      { value: '82%', label: 'Routine questions resolved automatically' },
      { value: '54%', label: 'Increase in qualified chat conversions' },
    ],
    deliverables: ['Custom LLM Integration', 'Knowledge Base RAG', 'Lead Qualification'],
  },
  {
    id: 3,
    categoryIndex: '03',
    category: 'Web Apps and Software Development',
    badge: 'CASE STUDY',
    title: 'How a modern web platform streamlined operations and client reporting',
    subtitle: 'High-speed custom web application with role-based dashboards and live data',
    summary:
      'Engineered a responsive web application designed for speed, reliability, and intuitive daily workflows—giving teams and clients a single source of truth.',
    previewTag: 'WEB PLATFORM',
    previewHeadline: 'CORE APP',
    previewImage:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80',
    metrics: [
      { value: '99.9%', label: 'Uptime across production releases' },
      { value: '45%', label: 'Faster task completion in client portal' },
    ],
    deliverables: ['Custom Frontend & API', 'Interactive Dashboards', 'Performance Tuning'],
  },
  {
    id: 4,
    categoryIndex: '04',
    category: 'E-Commerce Stores Development',
    badge: 'CASE STUDY',
    title: 'How a high-converting storefront lifted checkout completion and repeat orders',
    subtitle: 'Streamlined product discovery, bundle offers, and frictionless mobile checkout',
    summary:
      'Redesigned the storefront architecture around clear product hierarchy, fast mobile loading, and smart upsells that increase average order value without clutter.',
    previewTag: 'STOREFRONT',
    previewHeadline: 'SHOPFLOW',
    previewImage:
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=80',
    metrics: [
      { value: '48%', label: 'Lift in mobile checkout conversion' },
      { value: '36%', label: 'Higher average order value (AOV)' },
    ],
    deliverables: ['Custom Storefront UI', 'Checkout Optimization', 'Analytics Tracking'],
  },
  {
    id: 5,
    categoryIndex: '05',
    category: 'Video Editing and Social Media Branding',
    badge: 'CASE STUDY',
    title: 'How sharp short-form edits and cohesive branding boosted retention',
    subtitle: 'High-retention cutdowns, motion graphics, and unified visual identity',
    summary:
      'Crafted punchy pacing, clean typography, and a consistent visual system across short-form video and social profiles so every clip feels unmistakably on-brand.',
    previewTag: 'SHOWREEL',
    previewHeadline: 'CREATIVE CUT',
    previewImage:
      'https://images.unsplash.com/photo-1574717024653-61fd232365d8?auto=format&fit=crop&w=900&q=80',
    metrics: [
      { value: '74%', label: 'Average view retention on short-form' },
      { value: '2.6x', label: 'Growth in branded profile saves & shares' },
    ],
    deliverables: ['Short-Form & Reel Edits', 'Brand Visual Kit', 'Motion Captions'],
  },
];

function splitCode(code: string) {
  return {
    leading: code.slice(0, -1),
    last: code.slice(-1),
  };
}

export const ProjectsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [activeProject, setActiveProject] = useState<ProjectCaseStudy | null>(null);
  const [cursors, setCursors] = useState<Record<number, CursorState>>({});

  const visibleProjects = useMemo(() => {
    if (!selectedCategory) return PROJECTS;
    const exactMatches = PROJECTS.filter((item) => item.category === selectedCategory);
    if (exactMatches.length > 0) return exactMatches;
    return PROJECTS.filter((item) => item.id === 5 || item.id === 4);
  }, [selectedCategory]);

  const handleCardMouseMove = (id: number, e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const pctX = (x / rect.width) * 100;
    const pctY = (y / rect.height) * 100;

    setCursors((prev) => ({
      ...prev,
      [id]: { x, y, pctX, pctY, show: true },
    }));
  };

  const handleCardMouseLeave = (id: number) => {
    setCursors((prev) => ({
      ...prev,
      [id]: {
        x: prev[id]?.x ?? 0,
        y: prev[id]?.y ?? 0,
        pctX: 50,
        pctY: 50,
        show: false,
      },
    }));
  };

  return (
    <section
      aria-labelledby="projects-heading"
      className="relative w-full overflow-x-clip bg-[#080808] px-4 pb-28 pt-24 text-white selection:bg-[#188B67] selection:text-white sm:px-8 sm:pt-32"
    >
      {/* Ambient Emerald Top Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[85%] max-w-4xl -translate-x-1/2 rounded-full bg-[#188B67]/20 blur-[130px]"
      />

      {/* Subtle Top Edge Light Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-px w-64 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#188B67]/80 to-transparent"
      />

      {/* Faint Vertical Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-stripes opacity-25 [mask-image:radial-gradient(ellipse_at_top,black_15%,transparent_75%)]"
      />

      <div className="relative z-10 w-full">
        {/* Heading, Subtext & 6 Capabilities Bars constrained to 1200px */}
        <div className="mx-auto w-full max-w-[1200px]">
          <div className="flex flex-col items-center text-center">
            <h1
              id="projects-heading"
              style={DISPLAY_FONT}
              className="w-full select-none text-[2rem] font-semibold uppercase leading-[1.02] tracking-[-0.03em] text-white sm:text-[3.5rem] lg:text-[4.5rem]"
            >
              Check Our Works With{' '}
              <span className="block sm:inline" style={{ color: '#188B67' }}>
                Real Results
              </span>
            </h1>

            <span className="mt-6 block h-1 w-16 rounded-full bg-[#188B67]" aria-hidden="true" />

            <p
              style={BODY_FONT}
              className="mt-5 max-w-2xl text-sm leading-relaxed text-white/60 sm:text-base"
            >
              Selected builds, automations, and growth campaigns delivered with measurable impact.
            </p>
          </div>

          {/* 6 Top Category Text Bars (01 - 06) */}
          <div className="mt-12" role="region" aria-label="Service categories">
            <div className="mb-3 flex items-center justify-between gap-4">
              <span
                style={TEKTUR_FONT}
                className="text-xs font-bold uppercase tracking-wider text-white/50"
              >
                Capabilities
              </span>
              {selectedCategory && (
                <button
                  type="button"
                  onClick={() => setSelectedCategory(null)}
                  style={BODY_FONT}
                  className="text-xs font-medium text-[#34D399] transition hover:underline"
                >
                  Show All ({PROJECTS.length})
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICE_CATEGORIES.map((item) => {
                const { leading, last } = splitCode(item.code);
                const isActive = selectedCategory === item.label;

                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() =>
                      setSelectedCategory((prev) => (prev === item.label ? null : item.label))
                    }
                    aria-pressed={isActive}
                    className={`group flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all duration-300 ${
                      isActive
                        ? 'border-[#188B67] bg-[#188B67]/15 shadow-[0_14px_35px_rgba(0,0,0,0.75)]'
                        : 'border-white/[0.08] bg-[#080808] shadow-[0_12px_30px_rgba(0,0,0,0.65)] hover:-translate-y-0.5 hover:border-[#188B67]/50'
                    }`}
                  >
                    <span
                      style={BODY_FONT}
                      className="line-clamp-2 text-xs font-medium leading-snug text-white/85 transition-colors group-hover:text-white"
                    >
                      {item.label}
                    </span>

                    <span
                      style={TEKTUR_FONT}
                      className="shrink-0 text-2xl font-bold leading-none tracking-[-0.04em] tabular-nums"
                    >
                      <span className="text-white">{leading}</span>
                      <span className="text-[#188B67]">{last}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Project Cards Wrapper at 1440px Desktop Width */}
        <div className="mx-auto mt-12 flex w-full max-w-[1440px] flex-col gap-7 sm:mt-14">
          {visibleProjects.map((project, idx) => {
            const { leading, last } = splitCode(String(idx + 1).padStart(2, '0'));
            const cursor = cursors[project.id] ?? {
              x: 0,
              y: 0,
              pctX: 50,
              pctY: 50,
              show: false,
            };

            return (
              <article
                key={project.id}
                onClick={() => setActiveProject(project)}
                onMouseMove={(e) => handleCardMouseMove(project.id, e)}
                onMouseLeave={() => handleCardMouseLeave(project.id)}
                className="group relative cursor-pointer overflow-hidden rounded-3xl border border-white/[0.08] bg-[#080808] p-4 shadow-[0_25px_75px_rgba(0,0,0,0.9),0_10px_30px_rgba(0,0,0,0.75)] transition-all duration-300 hover:border-[#188B67]/40 sm:p-6 lg:p-7"
              >
                {/* Cursor-following emerald shadow/glow inside the card */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                  style={{
                    opacity: cursor.show ? 1 : 0,
                    background: `radial-gradient(620px circle at ${cursor.pctX}% ${cursor.pctY}%, rgba(24, 139, 103, 0.14), transparent 70%)`,
                  }}
                />

                {/* Inner-card cursor-following circular VIEW badge (clipped inside card, hidden outside) */}
                <div
                  aria-hidden="true"
                  style={{
                    ...TEKTUR_FONT,
                    transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0) translate(-50%, -50%) scale(${
                      cursor.show ? 1 : 0.5
                    })`,
                    opacity: cursor.show ? 1 : 0,
                  }}
                  className="pointer-events-none absolute top-0 left-0 z-30 hidden h-20 w-20 items-center justify-center rounded-full bg-[#188B67] text-xs font-bold uppercase tracking-widest text-white shadow-[0_14px_35px_rgba(24,139,103,0.5)] transition-[opacity,transform] duration-150 ease-out sm:flex sm:h-24 sm:w-24 sm:text-sm"
                >
                  VIEW
                </div>

                <div className="relative z-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8">
                  {/* Left Visual Preview Block */}
                  <div className="relative min-h-[250px] overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0e0e0e] sm:min-h-[300px] lg:col-span-4 xl:col-span-5">
                    <img
                      src={project.previewImage}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-cover opacity-65 transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/45 to-transparent"
                    />

                    {/* Top-left index & tag */}
                    <div className="absolute top-4 left-4 flex items-center gap-2.5">
                      <span
                        style={TEKTUR_FONT}
                        className="rounded-lg bg-[#080808]/90 px-2.5 py-1 text-lg font-bold leading-none tracking-[-0.04em] tabular-nums"
                      >
                        <span className="text-white">{leading}</span>
                        <span className="text-[#188B67]">{last}</span>
                      </span>
                      <span
                        style={BODY_FONT}
                        className="rounded-full border border-white/15 bg-[#080808]/85 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-white/80"
                      >
                        {project.previewTag}
                      </span>
                    </div>

                    {/* Bottom showcase label (ArrowUpRight hidden until hovering on card) */}
                    <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-3">
                      <div>
                        <p
                          style={TEKTUR_FONT}
                          className="text-xl font-bold tracking-tight text-white sm:text-2xl"
                        >
                          {project.previewHeadline}
                        </p>
                        <p style={BODY_FONT} className="mt-0.5 text-xs text-white/60">
                          {project.category}
                        </p>
                      </div>
                      <span className="inline-flex h-9 w-9 shrink-0 scale-75 items-center justify-center rounded-full border border-[#188B67] bg-[#080808]/90 text-[#34D399] opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </div>

                  {/* Right Case Study Panel & Metrics */}
                  <div className="flex flex-col justify-between rounded-2xl border border-white/[0.06] bg-[#0b0b0b]/90 p-5 sm:p-7 lg:col-span-8 xl:col-span-7">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          style={BODY_FONT}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#188B67]/35 bg-[#188B67]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#34D399]"
                        >
                          <Sparkles className="h-3 w-3" aria-hidden="true" />
                          {project.badge}
                        </span>
                        <span style={BODY_FONT} className="text-xs text-white/45">
                          {project.categoryIndex} / 06
                        </span>
                      </div>

                      <h2
                        style={BODY_FONT}
                        className="mt-4 text-xl font-semibold leading-snug tracking-tight text-white sm:text-2xl lg:text-[28px]"
                      >
                        {project.title}
                      </h2>

                      <p style={BODY_FONT} className="mt-2 text-sm text-white/60 sm:text-base">
                        {project.subtitle}
                      </p>
                    </div>

                    {/* Two Large Highlight Metrics */}
                    <div className="mt-8 grid grid-cols-1 gap-6 border-t border-white/[0.07] pt-6 sm:grid-cols-2 lg:gap-10">
                      {project.metrics.map((metric) => (
                        <div key={metric.label}>
                          <p
                            style={TEKTUR_FONT}
                            className="text-4xl font-bold leading-none tracking-[-0.04em] text-[#188B67] sm:text-5xl"
                          >
                            {metric.value}
                          </p>
                          <p style={BODY_FONT} className="mt-2 text-xs text-white/65 sm:text-sm">
                            {metric.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setActiveProject(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-3xl border border-white/10 bg-[#080808] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.95)] sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span
                  style={TEKTUR_FONT}
                  className="text-xs font-bold uppercase tracking-widest text-[#188B67]"
                >
                  {activeProject.category}
                </span>
                <h3
                  style={BODY_FONT}
                  className="mt-2 text-xl font-semibold text-white sm:text-2xl"
                >
                  {activeProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close case study"
                className="rounded-full border border-white/10 p-2 text-white/60 transition hover:border-[#188B67] hover:bg-[#188B67] hover:text-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <p style={BODY_FONT} className="mt-4 text-sm leading-relaxed text-white/75">
              {activeProject.summary}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {activeProject.deliverables.map((item) => (
                <span
                  key={item}
                  style={BODY_FONT}
                  className="rounded-full border border-[#188B67]/30 bg-[#188B67]/10 px-3 py-1 text-xs text-[#34D399]"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-7 grid grid-cols-2 gap-4 rounded-2xl border border-white/[0.07] bg-[#0d0d0d] p-4">
              {activeProject.metrics.map((metric) => (
                <div key={metric.label}>
                  <p
                    style={TEKTUR_FONT}
                    className="text-3xl font-bold leading-none text-[#188B67]"
                  >
                    {metric.value}
                  </p>
                  <p style={BODY_FONT} className="mt-1.5 text-xs text-white/60">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ProjectsPage;