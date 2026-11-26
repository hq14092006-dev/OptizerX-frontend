import React from 'react';
import { motion } from 'framer-motion';

export const HeadlineSection: React.FC = () => {
  const topTickerItems = [
    'AI AUTOMATION',
    'SMART WORKFLOWS',
    'AI CHATBOTS',
    'LLM INTEGRATION',
    'CUSTOM SOFTWARE',
    'SCALABLE WEB APPS',
    'OPTIZERX STUDIO',
  ];

  const bottomTickerItems = [
    'AI AUTOMATION & WORKFLOWS',
    'AI CHATBOTS & MODELS',
    'WEB APPS & SOFTWARE',
    'E-COMMERCE STORES',
    'VIDEO EDITING & BRANDING',
    'DIGITAL & SOCIAL MARKETING',
  ];

  return (
    <section className="relative w-full bg-[#0B0C0A] py-24 overflow-hidden flex flex-col justify-center items-center gap-6">
      {/* Subtle Ambient Emerald Glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[220px] bg-[#198F6D]/15 rounded-full blur-[120px]" />
      </div>

      {/* Top Ticker Ribbon (White Background with Emerald Accents - Moving Left to Right) */}
      <div className="relative w-[104%] overflow-hidden py-4 -rotate-3 z-10 bg-[#FFFFFF] text-[#0B0C0A] shadow-xl border-y border-white/20">
        <div className="flex whitespace-nowrap">
          <motion.div
            className="flex items-center gap-8 shrink-0"
            animate={{ x: ['-50%', '0%'] }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            {[...topTickerItems, ...topTickerItems, ...topTickerItems].map((item, index) => (
              <div key={`top-${index}`} className="flex items-center gap-8">
                <span
                  style={{ fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' }}
                  className="text-xs sm:text-sm tracking-[0.25em] font-extrabold uppercase text-[#0B0C0A]"
                >
                  {item}
                </span>
                <span className="text-[#198F6D] text-lg font-bold select-none">✦</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom Ticker Ribbon (Emerald #198F6D Background with Crisp #FFFFFF Text - Moving Right to Left) */}
      <div className="relative w-[104%] overflow-hidden py-6 rotate-2 z-20 bg-[#198F6D] text-[#FFFFFF] shadow-2xl shadow-[#198F6D]/25">
        <div className="flex whitespace-nowrap">
          <motion.div
            className="flex items-center gap-10 shrink-0"
            animate={{ x: ['0%', '-50%'] }}
            transition={{
              duration: 22,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            {[...bottomTickerItems, ...bottomTickerItems, ...bottomTickerItems].map((item, index) => (
              <div key={`bottom-${index}`} className="flex items-center gap-10">
                <span
                  className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight uppercase text-[#FFFFFF]"
                  style={{ fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' }}
                >
                  {item}
                </span>
                <span className="text-[#0B0C0A] text-2xl sm:text-3xl select-none">✦</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeadlineSection;