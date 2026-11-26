import React from 'react';
import heroImg from '../assets/Banner.png';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="home"
      style={{ backgroundImage: `url(${heroImg})` }}
      className="relative min-h-screen w-full flex flex-col items-center justify-start pt-32 pb-20 overflow-hidden bg-[#080808] bg-cover bg-bottom bg-no-repeat text-[#FFFFFF]"
    >
      {/* Subtle Dark Overlay so text stays readable over the background image */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/90 via-[#080808]/60 to-transparent pointer-events-none z-0"></div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-4 sm:px-8 flex flex-col items-center text-center">
        
        {/* Main Heading */}
        <h1
          style={{
            fontFamily: 'Tektur, "Tektur Placeholder", sans-serif',
            fontSize: 'clamp(48px, 8vw, 90px)',
            fontWeight: 500,
            lineHeight: '0.9',
            letterSpacing: '-2.7px',
            color: '#FFFFFF',
          }}
          className="max-w-4xl mb-6"
        >
          End-to-End Digital Solutions & <span style={{ color: '#198F6D' }}>AI Innovation</span>
        </h1>

        {/* Subtitle Description */}
        <p className="text-base sm:text-lg text-[#FFFFFF] max-w-2xl mb-10 font-bold leading-relaxed">
          From intelligent AI automation, custom software, and e-commerce stores to high-impact branding and digital marketing—we build everything your business needs to scale.
        </p>

      </div>
    </section>
  );
};

export default HeroSection;