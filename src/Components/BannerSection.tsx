import React from 'react';
import { FiArrowUpRight } from 'react-icons/fi';

export interface BannerSectionProps {
  title?: string;
  subtitle?: string;
  ctaText?: string;
  ctaHref?: string;
  onCtaClick?: () => void;
}

export const BannerSection: React.FC<BannerSectionProps> = ({
  title = 'Automate Operations, Launch Products, and Scale Revenue with OptizerX.',
  subtitle = 'From custom AI workflows and smart chatbots to web apps, high-converting e-commerce stores, video editing, social branding, and performance marketing—we build and grow everything under one roof.',
  ctaText = 'Start Your Build',
  ctaHref = '#contact',
  onCtaClick,
}) => {
  return (
    <section
      aria-labelledby="banner-section-heading"
      className="relative w-full bg-[#0B0C0A] text-[#FFFFFF] py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-t border-white/[0.08] overflow-hidden selection:bg-[#198F6D] selection:text-[#FFFFFF]"
    >
      {/* Subtle Ambient Emerald Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[380px] w-[780px] rounded-full bg-[#198F6D]/[0.1] blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-[1380px]">
        <div className="relative overflow-hidden rounded-[28px] bg-[#FFFFFF]/[0.04] backdrop-blur-md border border-white/[0.1] px-7 py-14 sm:px-12 sm:py-16 lg:px-16 lg:py-20 min-h-[340px] lg:min-h-[380px] flex flex-col justify-between shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
          {/* Top-Right Emerald Accent Glow Inside Card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#198F6D]/[0.14] blur-[90px]"
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-10 lg:gap-14">
            {/* Left Content Block */}
            <div className="flex flex-col items-start max-w-3xl">
              {/* Main Display Heading */}
              <h2
                id="banner-section-heading"
                style={{ fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' }}
                className="text-3xl sm:text-5xl lg:text-[52px] font-bold tracking-[-0.025em] leading-[1.1] text-[#FFFFFF] mb-4"
              >
                {title}
              </h2>

              {/* Supporting Subtitle */}
              <p
                style={{ fontFamily: 'Poppins, sans-serif' }}
                className="text-sm sm:text-base lg:text-[17px] leading-[1.68] text-white/75 font-normal max-w-2xl"
              >
                {subtitle}
              </p>
            </div>

            {/* Right Action Button: Slanted Cut with Left-to-Right Emerald Sweep */}
            <div className="shrink-0">
              <a
                href={ctaHref}
                onClick={onCtaClick}
                style={{
                  clipPath:
                    'polygon(12px 0%, 100% 0%, calc(100% - 12px) 100%, 0% 100%)',
                  fontFamily: 'Poppins, sans-serif',
                }}
                className="relative overflow-hidden group inline-flex items-center justify-center gap-2.5 bg-[#FFFFFF] text-[#198F6D] hover:text-[#FFFFFF] text-xs sm:text-sm font-extrabold uppercase tracking-[0.16em] px-8 py-4.5 shadow-lg shadow-white/10 hover:shadow-[#198F6D]/35 active:scale-[0.98] transition-all duration-300 cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#198F6D] -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out pointer-events-none"
                />
                <span className="relative z-10">{ctaText}</span>
                <FiArrowUpRight
                  className="relative z-10 w-4 h-4 stroke-[2.5] text-[#198F6D] group-hover:text-[#FFFFFF] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BannerSection;