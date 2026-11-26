import React, { useState } from 'react';
import { FiArrowUpRight } from 'react-icons/fi';

interface Metric {
  value: string;
  label: string;
}

interface CaseStudy {
  id: string;
  client: string;
  title: string;
  subtitle: string;
  tag: string;
  theme: 'dark-studio' | 'light-studio';
  mockupTitle: string;
  mockupTagline?: string;
  mockupImage: string;
  metrics: [Metric, Metric];
  liveUrl: string;
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'stellar-shots',
    client: 'Stellar Shots',
    title: 'How a refreshed portfolio helped Stellar Shots show more of the stories behind its work',
    subtitle: 'How OptizerX rewrote a videographer portfolio & workflow showcase',
    tag: 'CASE STUDY',
    theme: 'dark-studio',
    mockupTitle: 'SHOWREEL',
    mockupImage:
      'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=1000&q=80',
    metrics: [
      { value: '40%', label: 'Increase in website traffic' },
      { value: '70%', label: 'More enquiries in three months' },
    ],
    liveUrl: '#stellar-shots',
  },
  {
    id: 'archivision',
    client: 'ArchiVision Architects',
    title: 'How ArchiVision made its best work easier to find through organic search',
    subtitle: 'How ArchiVision Architects reached the first page of Google',
    tag: 'CASE STUDY',
    theme: 'light-studio',
    mockupTitle: 'VERDANT',
    mockupTagline: 'WE BLEND ART & SCIENCE TO CREATE ARCHITECTURAL MAGIC.',
    mockupImage:
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80',
    metrics: [
      { value: '60%', label: 'Increase in organic traffic' },
      { value: '2x', label: 'Enquiries from search' },
    ],
    liveUrl: '#archivision',
  },
  {
    id: 'lumina-audio',
    client: 'Lumina Acoustics',
    title: 'How a tactile product showcase turned casual listeners into direct-to-consumer buyers',
    subtitle: 'Redesigning the flagship storefront & launch funnel for Lumina Studio',
    tag: 'CASE STUDY',
    theme: 'light-studio',
    mockupTitle: 'SONIC LAB',
    mockupTagline: 'PRECISION ENGINEERED SOUND FOR MODERN SPACES.',
    mockupImage:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80',
    metrics: [
      { value: '52%', label: 'Lift in checkout conversion' },
      { value: '3.1x', label: 'Return on launch ad spend' },
    ],
    liveUrl: '#lumina-audio',
  },
  {
    id: 'kinetix-robotics',
    client: 'Kinetix Automation',
    title: 'How Kinetix simplified complex industrial robotics for enterprise decision makers',
    subtitle: 'Translating AI workflows & software engineering into clear commercial value',
    tag: 'CASE STUDY',
    theme: 'dark-studio',
    mockupTitle: 'KINETIX OS',
    mockupImage:
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=80',
    metrics: [
      { value: '85%', label: 'Faster sales cycle qualification' },
      { value: '48%', label: 'Increase in demo bookings' },
    ],
    liveUrl: '#kinetix-robotics',
  },
];

export const CasestudySection: React.FC = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // 2 rows of 2 projects each so each row fits cleanly inside 100vh
  const projectRows = [CASE_STUDIES.slice(0, 2), CASE_STUDIES.slice(2, 4)];

  return (
    <section
      id="case-studies"
      className="relative w-full bg-[#0B0C0A] text-[#FFFFFF] selection:bg-[#198F6D] selection:text-[#FFFFFF] overflow-x-clip"
    >
      {projectRows.map((row, rowIndex) => (
        <div
          key={rowIndex}
          className="relative mx-auto flex min-h-screen lg:h-screen max-w-[1260px] flex-col justify-between px-5 py-7 sm:px-8 lg:py-8"
        >
          {/* Section Header on first 100vh screen with Top-Right Button */}
          {rowIndex === 0 && (
            <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-1 pb-4 shrink-0">
              <div className="flex flex-col items-start text-left">
                <span
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#198F6D]/35 bg-[#198F6D]/10 px-3.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#198F6D] uppercase"
                >
                  WORKS
                </span>
                <h2
                  style={{ fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' }}
                  className="mt-2 text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.03em] text-[#FFFFFF] leading-none"
                >
                  Case <span className="text-[#198F6D]">Studies</span>
                </h2>
              </div>

              {/* Top-Right Button matching Navbar CTA */}
              <a
                href="#contact"
                style={{
                  clipPath:
                    'polygon(12px 0%, 100% 0%, calc(100% - 12px) 100%, 0% 100%)',
                }}
                className="relative overflow-hidden self-start sm:self-auto inline-flex group items-center justify-center gap-2 bg-[#FFFFFF] text-[#198F6D] hover:text-[#FFFFFF] font-extrabold text-xs tracking-[0.15em] uppercase px-6 py-3 transition-colors duration-300 transform hover:scale-[1.02] active:scale-95 shadow-lg shadow-white/10 hover:shadow-[#198F6D]/30 select-none cursor-pointer"
              >
                {/* Left-to-Right Animated Fill Layer */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#198F6D] -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out pointer-events-none"
                />

                <span className="relative z-10">START A PROJECT</span>
                <FiArrowUpRight className="relative z-10 w-4 h-4 stroke-[2.5] text-[#198F6D] group-hover:text-[#FFFFFF] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </header>
          )}

          {/* 2-Column Grid: 2 Projects per row in 100vh */}
          <div className="grid flex-1 grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-7 min-h-0 items-stretch">
            {row.map((study, colIndex) => {
              const isRightColumn = colIndex === 1;
              const isHovered = hoveredId === study.id;

              return (
                <a
                  key={study.id}
                  href={study.liveUrl}
                  onMouseEnter={() => setHoveredId(study.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className={`group relative flex flex-col justify-between transition-transform duration-500 ease-out min-h-0 ${
                    isRightColumn ? 'lg:mt-12' : 'lg:mb-6'
                  }`}
                >
                  {/* Top Visual Showcase Card */}
                  <div
                    className={`relative flex-1 min-h-[260px] w-full overflow-hidden rounded-[26px] border transition-all duration-500 ${
                      study.theme === 'dark-studio'
                        ? 'border-white/[0.08] bg-[radial-gradient(circle_at_50%_38%,#4a4a4a_0%,#242424_55%,#141414_100%)]'
                        : 'border-white/[0.15] bg-[radial-gradient(circle_at_50%_38%,#ffffff_0%,#dcdcdc_60%,#bcbcbc_100%)]'
                    } ${
                      isHovered
                        ? 'shadow-[0_24px_60px_-15px_rgba(25,143,109,0.28)] border-[#198F6D]/50'
                        : ''
                    }`}
                  >
                    {/* Top-right interactive pill */}
                    <div
                      className={`absolute top-4 right-4 z-20 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold backdrop-blur-md transition-all duration-300 ${
                        study.theme === 'dark-studio'
                          ? 'bg-black/65 text-[#FFFFFF] border border-white/15 group-hover:bg-[#198F6D] group-hover:text-[#FFFFFF] group-hover:border-[#198F6D]'
                          : 'bg-[#0B0C0A]/85 text-[#FFFFFF] group-hover:bg-[#198F6D] group-hover:text-[#FFFFFF]'
                      }`}
                    >
                      <span>View Project</span>
                      <FiArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>

                    {/* Layered Tilted Browser Mockup */}
                    <div className="relative flex h-full w-full items-center justify-center p-6 sm:p-8">
                      {/* Stacked depth sheets */}
                      <div
                        className={`absolute w-[74%] h-[66%] rounded-xl transition-transform duration-500 ease-out ${
                          study.theme === 'dark-studio'
                            ? 'bg-neutral-400/50 translate-y-4 -rotate-3 group-hover:translate-y-6 group-hover:-rotate-6'
                            : 'bg-neutral-500/40 translate-y-4 rotate-2 group-hover:translate-y-6 group-hover:rotate-4'
                        }`}
                      />
                      <div
                        className={`absolute w-[76%] h-[68%] rounded-xl transition-transform duration-500 ease-out ${
                          study.theme === 'dark-studio'
                            ? 'bg-neutral-300/75 translate-y-2.5 -rotate-2 group-hover:translate-y-3.5 group-hover:-rotate-3'
                            : 'bg-white/80 translate-y-2.5 rotate-1 group-hover:translate-y-3.5 group-hover:rotate-2'
                        }`}
                      />

                      {/* Primary Tilted Webpage Frame */}
                      <div
                        className={`relative z-10 w-[80%] max-w-[430px] overflow-hidden rounded-xl shadow-[0_25px_50px_-12px_rgba(0,0,0,0.65)] transition-all duration-500 ease-out ${
                          study.theme === 'dark-studio'
                            ? 'bg-[#0B0C0A] text-[#FFFFFF] -rotate-[3deg] group-hover:rotate-0 group-hover:scale-[1.03]'
                            : 'bg-[#f8f8f8] text-[#111111] rotate-[2.5deg] group-hover:rotate-0 group-hover:scale-[1.03]'
                        }`}
                      >
                        {/* Mini Mockup Navbar */}
                        <div
                          className={`flex items-center justify-between px-4 py-2.5 text-[8px] font-medium border-b ${
                            study.theme === 'dark-studio'
                              ? 'border-white/10 text-neutral-400'
                              : 'border-black/10 text-neutral-500'
                          }`}
                        >
                          <span className="font-bold tracking-wider uppercase text-[8px]">
                            {study.client.split(' ')[0]}
                          </span>
                          <div className="flex items-center gap-2.5">
                            <span>Work</span>
                            <span>About</span>
                            <span>Services</span>
                            <span
                              className={`rounded-full px-2 py-0.5 text-[7px] font-bold ${
                                study.theme === 'dark-studio'
                                  ? 'bg-[#FFFFFF] text-[#0B0C0A]'
                                  : 'bg-[#0B0C0A] text-[#FFFFFF]'
                              }`}
                            >
                              Let&apos;s Talk
                            </span>
                          </div>
                        </div>

                        {/* Mini Mockup Hero */}
                        <div className="p-4 sm:p-5">
                          <div className="text-center font-black tracking-[-0.04em] leading-none text-2xl sm:text-3xl lg:text-[34px] uppercase select-none">
                            {study.mockupTitle}
                          </div>

                          {study.mockupTagline && (
                            <p className="mt-2 max-w-[210px] text-[8.5px] font-bold leading-tight tracking-tight uppercase opacity-85">
                              {study.mockupTagline}
                            </p>
                          )}

                          <div className="relative mt-3 h-24 sm:h-28 w-full overflow-hidden rounded-md bg-neutral-800">
                            <img
                              src={study.mockupImage}
                              alt={study.client}
                              className="h-full w-full object-cover grayscale contrast-125 transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Details & Metrics Card */}
                  <div className="mt-3 shrink-0 rounded-[22px] border border-white/[0.07] bg-[#121413] p-5 sm:p-6 transition-colors duration-300 group-hover:border-[#198F6D]/40 group-hover:bg-[#151917]">
                    <span
                      style={{ fontFamily: 'Poppins, sans-serif' }}
                      className="inline-block rounded-full bg-[#198F6D]/12 border border-[#198F6D]/30 px-2.5 py-0.5 text-[9.5px] font-semibold tracking-[0.08em] text-[#198F6D] uppercase"
                    >
                      {study.tag}
                    </span>

                    <h3
                      style={{ fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' }}
                      className="mt-2.5 text-base sm:text-[18px] font-semibold leading-[1.3] tracking-[-0.015em] text-[#FFFFFF] group-hover:text-[#198F6D] transition-colors duration-300 line-clamp-2"
                    >
                      {study.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-[13px] text-white/70 line-clamp-1">
                      {study.subtitle}
                    </p>

                    <div className="mt-4 grid grid-cols-2 gap-4 pt-1">
                      {study.metrics.map((metric, idx) => (
                        <div key={idx}>
                          <div
                            style={{ fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' }}
                            className="text-2xl sm:text-[32px] font-bold tracking-[-0.03em] text-[#198F6D] leading-none"
                          >
                            {metric.value}
                          </div>
                          <div className="mt-1.5 text-[11px] sm:text-xs text-white/80 font-medium">
                            {metric.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      ))}
    </section>
  );
};

export default CasestudySection;