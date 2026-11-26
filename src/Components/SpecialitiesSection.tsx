import React from 'react';
import { BsGridFill } from 'react-icons/bs';
import Robotics from '../assets/Robotics.png'

interface TagBadgeProps {
  label: string;
  className?: string;
}

const TagBadge: React.FC<TagBadgeProps> = ({ label, className = '' }) => (
  <div
    style={{ fontFamily: 'Poppins, sans-serif' }}
    className={`inline-flex items-center gap-1.5 bg-[#FFFFFF] text-[#0B0C0A] hover:bg-[#198F6D] hover:text-[#FFFFFF] transition-colors duration-300 px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold shadow-md whitespace-nowrap select-none cursor-default ${className}`}
  >
    <BsGridFill className="w-2.5 h-2.5 shrink-0 text-[#198F6D] group-hover:text-current" />
    <span>{label}</span>
  </div>
);

export const SpecialitiesSection: React.FC = () => {
  return (
    <section
      id="specialities"
      className="w-full bg-[#0B0C0A] text-[#FFFFFF] py-16 sm:py-20 px-5 sm:px-10 md:px-14 lg:px-20 font-poppins selection:bg-[#198F6D] selection:text-[#FFFFFF]"
    >
      <div className="max-w-[1380px] mx-auto">
        {/* Top Header Area */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-10 gap-4">
          <div className="flex items-center gap-3.5">
            <span
              style={{ fontFamily: 'Poppins, sans-serif' }}
              className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-[#198F6D]/15 border border-[#198F6D]/40 text-[#198F6D] text-[10px] font-semibold tracking-wider uppercase"
            >
              WHY OPTIZERX
            </span>
            <h2
              style={{ fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' }}
              className="text-3xl sm:text-4xl md:text-[42px] font-semibold tracking-[-0.03em] text-[#FFFFFF] leading-none"
            >
              Built for <span className="text-[#198F6D]">Speed &amp; Scale</span>
            </h2>
          </div>

          <p className="text-xs sm:text-[13px] text-white/70 md:text-right md:translate-y-2 max-w-sm">
            How we automate workflows, ship custom software, and grow brands with measurable impact.
          </p>
        </div>

        {/* Asymmetric 2-Row Bento Grid */}
        <div className="flex flex-col gap-5">
          {/* ROW 1: Wide Card (~64%) + Narrow Dark Card (~36%) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Card 1: 72% Manual Ops Automated */}
            <div className="lg:col-span-8 relative min-h-[340px] sm:min-h-[380px] rounded-[24px] overflow-hidden bg-[#141715] border border-white/[0.08] p-7 sm:p-9 flex flex-col justify-end group">
              {/* Background Image + Dark Vignette Overlay */}
              <img
                src={Robotics}
                alt="AI workflows and software engineering workspace"
                className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(11,12,10,0.92) 0%, rgba(11,12,10,0.55) 55%, rgba(11,12,10,0.8) 100%), linear-gradient(0deg, rgba(11,12,10,0.95) 0%, rgba(11,12,10,0.2) 65%)',
                }}
              />

              {/* Foreground Content */}
              <div className="relative z-10 max-w-md">
                <div
                  style={{ fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' }}
                  className="text-5xl sm:text-6xl md:text-[64px] font-semibold tracking-[-0.03em] text-[#FFFFFF] leading-none mb-2"
                >
                  72<span className="text-[#198F6D]">%</span>
                </div>
                <div className="text-[11px] sm:text-xs font-semibold tracking-[0.08em] uppercase text-[#198F6D] mb-4">
                  MANUAL WORKFLOWS AUTOMATED
                </div>
                <p className="text-xs sm:text-[13.5px] leading-relaxed text-white/80">
                  Partners stay with OptizerX because our custom AI agents, CRM pipelines, and web applications eliminate repetitive bottlenecks from day one.
                </p>
              </div>
            </div>

            {/* Card 2: 24/7 AI Agents & Storefronts */}
            <div className="lg:col-span-4 min-h-[320px] sm:min-h-[380px] rounded-[24px] bg-[#141715] border border-white/[0.08] hover:border-[#198F6D]/40 transition-colors duration-300 p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <div
                  style={{ fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' }}
                  className="text-5xl sm:text-6xl md:text-[64px] font-semibold tracking-[-0.03em] text-[#FFFFFF] leading-none mb-2"
                >
                  24<span className="text-[#198F6D]">/</span>7
                </div>
                <div className="text-[11px] sm:text-xs font-semibold tracking-[0.08em] uppercase text-[#198F6D]">
                  AUTONOMOUS AI &amp; COMMERCE SYSTEMS
                </div>
              </div>

              <p className="text-xs sm:text-[13.5px] leading-relaxed text-white/75 max-w-[280px]">
                From custom LLM chatbots to high-speed e-commerce stores, your digital infrastructure captures and converts leads around the clock.
              </p>
            </div>
          </div>

          {/* ROW 2: Left Circular Tags Card (~46%) + Right Emerald Card (~54%) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Card 3: Circular Emerald Glow with Stacked/Tilted Service & Value Pills */}
            <div className="lg:col-span-5 relative min-h-[350px] sm:min-h-[380px] rounded-[24px] overflow-hidden bg-[#0D1613] border border-white/[0.08] flex items-center justify-center p-6">
              {/* Emerald Radial Glow Background */}
              <div
                className="absolute inset-0 opacity-90"
                style={{
                  background:
                    'radial-gradient(circle at 50% 50%, #198F6D 0%, #0E4D3B 52%, #0B0C0A 100%)',
                }}
              />

              {/* Circular Container */}
              <div className="relative w-[300px] h-[300px] sm:w-[325px] sm:h-[325px] rounded-full bg-[#0B0C0A]/70 border border-[#198F6D]/45 shadow-[0_0_60px_rgba(25,143,109,0.28)] overflow-hidden flex items-center justify-center">
                <TagBadge
                  label="AI Automation"
                  className="absolute top-[34px] left-[48px] -rotate-[28deg]"
                />
                <TagBadge
                  label="Custom LLMs"
                  className="absolute top-[58px] right-[44px] rotate-[24deg]"
                />
                <TagBadge
                  label="Smart Workflows"
                  className="absolute top-[98px] left-[22px] -rotate-[19deg]"
                />
                <TagBadge
                  label="AI Chatbots"
                  className="absolute top-[110px] right-[18px] rotate-[6deg]"
                />
                <TagBadge
                  label="Web Apps"
                  className="absolute top-[146px] left-[16px] rotate-[10deg]"
                />
                <TagBadge
                  label="E-Commerce Stores"
                  className="absolute top-[148px] right-[14px] rotate-[11deg]"
                />
                <TagBadge
                  label="Video Editing"
                  className="absolute bottom-[92px] left-[58px] -rotate-[12deg]"
                />
                <TagBadge
                  label="Brand Strategy"
                  className="absolute bottom-[82px] right-[26px] -rotate-[18deg]"
                />
                <TagBadge
                  label="Social Growth"
                  className="absolute bottom-[46px] left-[36px] rotate-[2deg]"
                />
                <TagBadge
                  label="Paid Media"
                  className="absolute bottom-[44px] right-[24px] -rotate-[4deg]"
                />
                <TagBadge
                  label="24/7 Support"
                  className="absolute bottom-[12px] left-[92px] rotate-[0deg]"
                />
              </div>
            </div>

            {/* Card 4: Emerald #198F6D Card — 3.2x Cross-Channel Reach & Conversion */}
            <div className="lg:col-span-7 min-h-[340px] sm:min-h-[380px] rounded-[24px] bg-[#198F6D] text-[#FFFFFF] p-7 sm:p-10 flex flex-col justify-between shadow-[0_20px_50px_rgba(25,143,109,0.25)]">
              {/* Top-Right Metric Block */}
              <div className="self-end text-right">
                <div className="text-[11px] sm:text-xs font-bold tracking-[0.08em] uppercase text-[#FFFFFF]/90 mb-1">
                  AVERAGE CLIENT CONVERSION LIFT
                </div>
                <div
                  style={{ fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' }}
                  className="text-6xl sm:text-7xl md:text-[74px] font-semibold tracking-[-0.03em] text-[#FFFFFF] leading-none"
                >
                  3.2x
                </div>
              </div>

              {/* Bottom-Left Narrative Copy */}
              <p className="text-xs sm:text-[14px] leading-relaxed font-normal text-[#FFFFFF]/95 max-w-[540px]">
                By pairing scroll-stopping video editing and social branding with targeted digital marketing and conversion-engineered storefronts, OptizerX turns passive audiences into qualified buyers.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecialitiesSection;