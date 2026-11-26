import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowUpRight, FiCheck } from 'react-icons/fi';

interface ExpertisePillar {
  id: string;
  tag: string;
  summary: string;
  items: string[];
}

const PILLARS: ExpertisePillar[] = [
  {
    id: 'ai',
    tag: 'AI & AUTOMATION',
    summary:
      'End-to-end AI workflows, custom chatbots, and LLM integrations that automate lead routing, support, and internal operations 24/7.',
    items: ['AI Automation & Workflows', 'Custom AI Chatbots & Agents', 'LLM & API Integrations'],
  },
  {
    id: 'software',
    tag: 'SOFTWARE & COMMERCE',
    summary:
      'High-speed web applications, custom internal software, and conversion-tuned e-commerce stores engineered for scale.',
    items: ['Web Apps & SaaS Platforms', 'Custom Business Software', 'E-Commerce Stores Development'],
  },
  {
    id: 'branding',
    tag: 'BRANDING & VIDEO',
    summary:
      'Scroll-stopping video editing and cohesive social media branding built to command attention and elevate brand authority.',
    items: ['Short & Long-Form Video Editing', 'Social Media Brand Systems', 'Motion & Visual Identity'],
  },
  {
    id: 'marketing',
    tag: 'GROWTH & MARKETING',
    summary:
      'Data-backed digital and social media marketing campaigns engineered to turn attention into qualified pipeline and revenue.',
    items: ['Digital & Paid Acquisition', 'Social Media Growth Engines', 'Conversion Funnel Optimization'],
  },
];

export const ExpertiseSection: React.FC = () => {
  const [activePillar, setActivePillar] = useState<ExpertisePillar>(PILLARS[0]);

  return (
    <section
      id="expertise"
      className="relative w-full bg-[#0B0C0A] text-[#FFFFFF] py-24 px-4 sm:px-8 border-t border-white/[0.08] overflow-hidden selection:bg-[#198F6D] selection:text-[#FFFFFF]"
    >
      {/* Subtle Ambient Emerald Glow */}
      <div className="absolute top-1/3 right-1/4 w-[480px] h-[360px] bg-[#198F6D]/[0.08] rounded-full blur-[130px] pointer-events-none" />

      <div className="relative z-10 max-w-[1340px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left Column: Title at top, Bold Statement Metric / Value at bottom using Our Expertise font size */}
        <div className="lg:col-span-4 flex flex-col justify-between">
          <div>
            <span
              style={{ fontFamily: 'Poppins, sans-serif' }}
              className="inline-block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#198F6D] mb-3"
            >
              CORE CAPABILITIES
            </span>
            <h2
              style={{ fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#FFFFFF] mb-3"
            >
              Our <span className="text-[#198F6D]">Expertise</span>
            </h2>
            <div className="w-16 h-1 bg-[#198F6D] mb-12 lg:mb-0" />
          </div>

          {/* Bottom-aligned statement matching "Our Expertise" font scale */}
          <div className="mt-auto pt-8">
            <span
              style={{ fontFamily: 'Poppins, sans-serif' }}
              className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50 mb-2"
            >
              DELIVERY STANDARD
            </span>
            <p
              style={{ fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.08] text-[#FFFFFF]"
            >
              4X FASTER <span className="text-[#198F6D]">SHIPPING.</span>
            </p>
          </div>
        </div>

        {/* Right Column: Main Content Area */}
        <div className="lg:col-span-8 py-2 sm:py-4 flex flex-col justify-between min-h-[540px]">
          <div>
            {/* Small Top Tag */}
            <div
              style={{ fontFamily: 'Poppins, sans-serif' }}
              className="text-xs font-semibold tracking-[0.18em] text-[#198F6D] uppercase mb-8"
            >
              [ WHAT OPTIZERX ACTUALLY DELIVERS ]
            </div>

            {/* Each pillar on its own separate line, commas removed */}
            <div
              style={{ fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' }}
              className="mb-10"
            >
              <div className="flex flex-col items-start gap-3 mb-7">
                {PILLARS.map((pillar) => {
                  const isActive = activePillar.id === pillar.id;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => setActivePillar(pillar)}
                      onMouseEnter={() => setActivePillar(pillar)}
                      className={`font-bold text-2xl sm:text-4xl lg:text-[38px] px-3.5 py-1.5 tracking-wide leading-none transition-all duration-200 cursor-pointer border ${
                        isActive
                          ? 'bg-[#198F6D] text-[#FFFFFF] border-[#198F6D] shadow-[0_0_25px_rgba(25,143,109,0.35)]'
                          : 'bg-transparent text-[#198F6D] border-white/[0.14] hover:border-[#198F6D]/60'
                      }`}
                    >
                      {pillar.tag}
                    </button>
                  );
                })}
              </div>

              <h3 className="text-2xl sm:text-3xl lg:text-[36px] font-bold tracking-tight leading-[1.15] text-[#FFFFFF]">
                BUILT AS ONE ECOSYSTEM, NOT{' '}
                <span className="text-[#198F6D]">FOUR SEPARATE AGENCIES.</span>
              </h3>
            </div>

            {/* Light Glassmorphism Active Pillar Breakdown */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activePillar.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                style={{ fontFamily: 'Poppins, sans-serif' }}
                className="rounded-2xl bg-[#FFFFFF]/[0.06] backdrop-blur-md border border-white/[0.14] p-5 sm:p-6 shadow-[0_12px_36px_rgba(0,0,0,0.35)]"
              >
                <p className="text-xs sm:text-sm text-white/85 leading-relaxed mb-4 max-w-2xl">
                  {activePillar.summary}
                </p>
                <div className="flex flex-wrap gap-4">
                  {activePillar.items.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FFFFFF]"
                    >
                      <FiCheck className="w-3.5 h-3.5 text-[#198F6D] shrink-0" />
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom Descriptive Text & CTA Link */}
          <div
            style={{ fontFamily: 'Poppins, sans-serif' }}
            className="pt-8 mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <p className="text-xs text-white/65 leading-relaxed max-w-lg">
              A project arrives at OptizerX as a bottleneck and launches as an automated, revenue-ready digital engine.
            </p>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#198F6D] hover:text-[#FFFFFF] transition-colors shrink-0 group"
            >
              <span>Start a Build</span>
              <FiArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExpertiseSection;