import React from 'react';
import { BsCpu, BsLayers, BsCodeSlash, BsGraphUpArrow } from 'react-icons/bs';

interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const FEATURES: FeatureItem[] = [
  {
    id: 'ai-workflows',
    title: 'AI Automation & Custom Models',
    description:
      'We build autonomous workflows, custom AI chatbots, and LLM integrations that qualify leads, sync tools, and handle repetitive operations 24/7.',
    icon: <BsCpu className="w-8 h-8 text-[#198F6D]" aria-hidden="true" />,
  },
  {
    id: 'software-commerce',
    title: 'Web Apps, Software & E-Commerce',
    description:
      'From custom web applications and internal platforms to high-converting e-commerce stores, we engineer fast, reliable systems built to scale.',
    icon: <BsCodeSlash className="w-8 h-8 text-[#198F6D]" aria-hidden="true" />,
  },
  {
    id: 'video-branding',
    title: 'Video Editing & Social Branding',
    description:
      'We pair sharp visual identity and social media branding with high-retention video edits that make your brand unmistakable across every feed.',
    icon: <BsLayers className="w-8 h-8 text-[#198F6D]" aria-hidden="true" />,
  },
  {
    id: 'digital-marketing',
    title: 'Digital & Social Growth Campaigns',
    description:
      'We turn attention into pipeline through targeted digital and social media marketing—combining creative testing, funnel optimization, and clear analytics.',
    icon: <BsGraphUpArrow className="w-8 h-8 text-[#198F6D]" aria-hidden="true" />,
  },
];

export const ChooseusSection: React.FC = () => {
  return (
    <section
      id="why-optizerx"
      aria-labelledby="choose-us-heading"
      className="relative overflow-hidden w-full bg-[#0B0C0A] text-[#FFFFFF] py-20 px-6 sm:px-12 lg:py-28 lg:px-20 border-t border-white/[0.08] selection:bg-[#198F6D] selection:text-[#FFFFFF]"
    >
      {/* Subtle Ambient Emerald Glows Behind Cards to Activate Glassmorphism */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/4 -translate-y-1/4 h-[360px] w-[360px] rounded-full bg-[#198F6D]/[0.1] blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 right-1/4 h-[320px] w-[320px] rounded-full bg-[#198F6D]/[0.07] blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] flex flex-col gap-y-14 lg:gap-y-16">
        {/* Top Left: Main Section Heading in 2 Lines */}
        <div className="w-full text-left">
          <span
            style={{ fontFamily: 'Poppins, sans-serif' }}
            className="inline-block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#198F6D] mb-3"
          >
            WHY OPTIZERX
          </span>
          <h2
            id="choose-us-heading"
            style={{ fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' }}
            className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-[-0.02em] leading-[1.15] text-[#FFFFFF]"
          >
            Why ambitious brands
            <br />
            choose <span className="text-[#198F6D]">OptizerX</span>
          </h2>
        </div>

        {/* Bottom: 2x2 Glassmorphic Feature Cards */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {FEATURES.map((feature) => (
            <article
              key={feature.id}
              className="group flex flex-col items-start rounded-2xl bg-[#FFFFFF]/[0.04] backdrop-blur-md border border-white/[0.09] p-8 sm:p-10 shadow-[0_12px_36px_rgba(0,0,0,0.45)] transition-all duration-300 hover:bg-[#FFFFFF]/[0.065] hover:border-[#198F6D]/50"
            >
              {/* Icon Badge */}
              <div className="mb-7 shrink-0 flex h-14 w-14 items-center justify-center rounded-xl bg-[#198F6D]/12 border border-[#198F6D]/30 transition-transform duration-300 group-hover:scale-105">
                {feature.icon}
              </div>

              {/* Feature Title */}
              <h3
                style={{ fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' }}
                className="text-xl sm:text-2xl font-semibold tracking-[-0.01em] text-[#FFFFFF] group-hover:text-[#198F6D] transition-colors duration-300 mb-3.5"
              >
                {feature.title}
              </h3>

              {/* Feature Description */}
              <p
                style={{ fontFamily: 'Poppins, sans-serif' }}
                className="text-sm sm:text-base leading-[1.7] text-white/75 max-w-lg"
              >
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ChooseusSection;