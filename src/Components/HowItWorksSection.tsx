import React, { useState } from 'react';
import {
  FiCalendar,
  FiFilePlus,
  FiDownloadCloud,
  FiRepeat,
} from 'react-icons/fi';

interface StepItem {
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const STEPS: StepItem[] = [
  {
    number: '01',
    title: 'SCOPE & AUDIT',
    description:
      'Pick your growth or automation lane and lock in your sprint—zero bloated retainers.',
    icon: <FiCalendar className="w-[18px] h-[18px] text-[#198F6D] shrink-0" />,
  },
  {
    number: '02',
    title: 'DROP BRIEFS',
    description:
      'Submit AI workflows, web apps, store builds, or video edits straight to your board.',
    icon: <FiFilePlus className="w-[18px] h-[18px] text-[#198F6D] shrink-0" />,
  },
  {
    number: '03',
    title: 'SHIP & DEPLOY',
    description:
      'Production-ready code, AI agents, and brand assets land in days—refined until sharp.',
    icon: <FiDownloadCloud className="w-[18px] h-[18px] text-[#198F6D] shrink-0" />,
  },
  {
    number: '04',
    title: 'SCALE & REPEAT',
    description:
      'Keep the build queue moving continuously, or pause anytime once your systems are live.',
    icon: <FiRepeat className="w-[18px] h-[18px] text-[#198F6D] shrink-0" />,
  },
];

export const HowItWorksSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState<string>('01');

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="relative w-full bg-[#0B0C0A] text-[#FFFFFF] py-20 px-6 sm:px-10 lg:py-28 border-t border-white/[0.08] overflow-hidden selection:bg-[#198F6D] selection:text-[#FFFFFF]"
    >
      {/* Subtle Ambient Emerald Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[340px] w-[620px] rounded-full bg-[#198F6D]/[0.07] blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-[1200px]">
        {/* Section Header */}
        <header className="text-center mb-14">
          <span
            style={{ fontFamily: 'Poppins, sans-serif' }}
            className="inline-block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#198F6D] mb-3"
          >
            EXECUTION FLOW
          </span>
          <h2
            id="how-it-works-heading"
            style={{ fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' }}
            className="text-3xl sm:text-4xl lg:text-[44px] font-bold uppercase tracking-[-0.02em] text-[#FFFFFF] leading-none"
          >
            HOW <span className="text-[#198F6D]">OPTIZERX</span> WORKS
          </h2>
          <p
            style={{ fontFamily: 'Poppins, sans-serif' }}
            className="mt-3.5 text-sm sm:text-[15px] text-white/65 font-normal"
          >
            Four streamlined steps. Built for rapid shipping and zero friction.
          </p>
        </header>

        {/* Steps Container */}
        <div className="rounded-2xl bg-[#111412]/90 backdrop-blur-md border border-white/[0.09] py-10 sm:py-14 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-white/[0.08]">
            {STEPS.map((step) => {
              const isActive = activeStep === step.number;

              return (
                <article
                  key={step.number}
                  onMouseEnter={() => setActiveStep(step.number)}
                  onClick={() => setActiveStep(step.number)}
                  className={`group flex flex-col justify-between px-7 sm:px-8 py-8 lg:py-4 transition-colors duration-300 cursor-pointer ${
                    isActive ? 'bg-[#198F6D]/[0.06]' : 'hover:bg-white/[0.02]'
                  }`}
                >
                  <div>
                    {/* Icon + Step Title */}
                    <div className="flex items-center gap-2.5 mb-3.5">
                      {step.icon}
                      <h3
                        style={{ fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' }}
                        className={`text-lg sm:text-[19px] font-bold uppercase tracking-[0.03em] leading-none transition-colors duration-300 ${
                          isActive
                            ? 'text-[#FFFFFF]'
                            : 'text-white/85 group-hover:text-[#FFFFFF]'
                        }`}
                      >
                        {step.title}
                      </h3>
                    </div>

                    {/* Signature OptizerX Emerald Accent Bar */}
                    <div
                      className={`h-[3px] w-full mb-5 transition-all duration-300 ${
                        isActive
                          ? 'bg-[#198F6D] shadow-[0_0_12px_rgba(25,143,109,0.7)]'
                          : 'bg-[#198F6D]/45 group-hover:bg-[#198F6D]'
                      }`}
                    />

                    {/* Description */}
                    <p
                      style={{ fontFamily: 'Poppins, sans-serif' }}
                      className="text-[13.5px] leading-[1.65] text-white/70 max-w-[240px]"
                    >
                      {step.description}
                    </p>
                  </div>

                  {/* Bottom Diagonal Hatch Bar + Step Number */}
                  <div className="mt-12 flex items-center gap-3">
                    <div
                      className="h-4 flex-1 opacity-75"
                      style={{
                        backgroundImage: isActive
                          ? 'repeating-linear-gradient(-45deg, rgba(25,143,109,0.38) 0px, rgba(25,143,109,0.38) 2px, transparent 2px, transparent 6px)'
                          : 'repeating-linear-gradient(-45deg, rgba(255,255,255,0.12) 0px, rgba(255,255,255,0.12) 2px, transparent 2px, transparent 6px)',
                      }}
                      aria-hidden="true"
                    />
                    <span
                      style={{ fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' }}
                      className={`text-lg font-bold tracking-[0.04em] select-none leading-none transition-colors duration-300 ${
                        isActive ? 'text-[#198F6D]' : 'text-white/30 group-hover:text-white/60'
                      }`}
                    >
                      {step.number}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;