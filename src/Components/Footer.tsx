import React, { useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { SiGoogle, SiVercel, SiGithub, SiGitlab } from 'react-icons/si';
import { FaAws, FaMicrosoft } from 'react-icons/fa6';

const TECH_LOGOS = [
  { name: 'Google', Icon: SiGoogle },
  { name: 'Vercel', Icon: SiVercel },
  { name: 'AWS', Icon: FaAws },
  { name: 'GitHub', Icon: SiGithub },
  { name: 'Microsoft Azure', Icon: FaMicrosoft },
  { name: 'GitLab', Icon: SiGitlab },
];

const PAGE_LINKS = [
  { label: 'HOME', to: '/' },
  { label: 'ABOUT', to: '/about' },
  { label: 'SERVICES', to: '/services' },
  { label: 'PROJECTS', to: '/projects' },
  { label: 'REVIEWS', to: '/reviews' },
  { label: 'BLOGS', to: '/blog' },
  { label: 'CONTACT', to: '/contact' },
];

const OPTIZERX_LETTERS = [
  {
    char: 'O',
    label: 'AI Automation & Workflows',
    path: 'M25,0 H95 L120,25 V95 L95,120 H25 L0,95 V25 Z M34,26 V94 H86 V26 Z',
    evenOdd: true,
  },
  {
    char: 'P',
    label: 'AI Chatbots & Models Integration',
    path: 'M140,0 H235 L260,25 V58 L235,83 H174 V120 H140 Z M174,26 V57 H226 V26 Z',
    evenOdd: true,
  },
  {
    char: 'T',
    label: 'Web Apps & Software Development',
    path: 'M276,0 H396 V26 H353 V120 H319 V26 H276 Z',
    evenOdd: false,
  },
  {
    char: 'I',
    label: 'E-Commerce Stores Development',
    path: 'M412,0 H472 V24 L459,28 V92 L472,96 V120 H412 V96 L425,92 V28 L412,24 Z',
    evenOdd: false,
  },
  {
    char: 'Z',
    label: 'Video Editing & Social Media Branding',
    path: 'M492,0 H612 V26 L536,94 H612 V120 H492 V94 L568,26 H492 Z',
    evenOdd: false,
  },
  {
    char: 'E',
    label: 'Digital & Social Marketing',
    path: 'M632,0 H744 V26 H666 V47 H732 V73 H666 V94 H744 V120 H632 Z',
    evenOdd: false,
  },
  {
    char: 'R',
    label: 'Revenue & Conversion Systems',
    path: 'M764,0 H859 L884,25 V54 L864,74 L886,120 H848 L829,78 H798 V120 H764 Z M798,26 V54 H850 V26 Z',
    evenOdd: true,
  },
  {
    char: 'X',
    label: 'One Unified Growth Engine',
    path: 'M902,0 H942 L968,40 L994,0 H1034 L990,60 L1034,120 H994 L968,80 L942,120 H902 L946,60 Z',
    evenOdd: false,
  },
];

export const Footer: React.FC = () => {
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const [hoveredLetter, setHoveredLetter] = useState<(typeof OPTIZERX_LETTERS)[number] | null>(null);
  const [pulseBoost, setPulseBoost] = useState(false);

  // Scroll-linked bottom-to-top fill progress across the giant OPTIZERX wordmark
  const { scrollYProgress } = useScroll({
    target: wordmarkRef,
    offset: ['start end', 'end center'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  // Clips from top down as scroll progresses from 0 -> 1 so the #198F6D fill rises bottom-to-top
  const clipRectY = useTransform(smoothProgress, [0, 1], [120, 0]);
  const clipRectHeight = useTransform(smoothProgress, [0, 1], [0, 120]);
  const scanlineY = useTransform(smoothProgress, [0, 1], [120, 0]);

  return (
    <footer
      id="contact"
      style={{ backgroundColor: '#0B0C0A' }}
      className="relative w-full bg-[#0B0C0A] text-[#FFFFFF] pt-20 pb-10 px-4 sm:px-8 border-t border-white/[0.08] overflow-hidden selection:bg-[#198F6D] selection:text-[#FFFFFF]"
    >
      {/* Emerald Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 left-1/2 -translate-x-1/2 w-[760px] h-[280px] rounded-full bg-[#198F6D]/[0.1] blur-[140px]"
      />

      <div className="relative z-10 max-w-[1400px] mx-auto flex flex-col items-center">
        {/* Main Three-Column Layout: Pages, Center Headline, Follow On */}
        <div
          style={{ fontFamily: 'Poppins, sans-serif' }}
          className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center my-8"
        >
          {/* Left Column: Pages Navigation Links */}
          <div className="lg:col-span-2 flex flex-col items-center lg:items-start text-center lg:text-left">
            <span className="text-[11px] font-semibold tracking-[0.22em] text-white/45 uppercase mb-4">
              PAGES
            </span>
            <ul className="flex flex-col gap-2 text-sm sm:text-base font-semibold tracking-wider uppercase">
              {PAGE_LINKS.map((link) => (
                <li key={link.label}>
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) =>
                      isActive
                        ? 'text-[#198F6D] hover:text-[#FFFFFF] transition-colors'
                        : 'text-white/85 hover:text-[#198F6D] transition-colors'
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Center Column: Large Display "Build your vision with OptizerX" */}
          <div className="lg:col-span-8 relative z-10 flex flex-col items-center text-center flex-grow justify-center w-full max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75, ease: 'easeOut' }}
            >
              <h2
                style={{ fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' }}
                className="text-4xl sm:text-6xl md:text-7xl xl:text-[84px] font-bold leading-[0.98] tracking-tight uppercase text-[#FFFFFF]"
              >
                Build your vision with{' '}
                <span className="text-[#198F6D] drop-shadow-[0_0_28px_rgba(25,143,109,0.35)]">
                  OptizerX
                </span>
              </h2>
            </motion.div>
          </div>

          {/* Right Column: Social Follow Links */}
          <div className="lg:col-span-2 flex flex-col items-center lg:items-end text-center lg:text-right">
            <span className="text-[11px] font-semibold tracking-[0.22em] text-white/45 uppercase mb-4">
              FOLLOW ON
            </span>
            <ul className="flex flex-col gap-2.5 text-sm sm:text-base font-semibold tracking-wider uppercase">
              <li>
                <a
                  href="https://tiktok.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/85 hover:text-[#198F6D] transition-colors"
                >
                  TIKTOK
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/85 hover:text-[#198F6D] transition-colors"
                >
                  INSTAGRAM
                </a>
              </li>
              <li>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/85 hover:text-[#198F6D] transition-colors"
                >
                  YOUTUBE
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/85 hover:text-[#198F6D] transition-colors"
                >
                  LINKEDIN
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Infinite Scrolling Tech Stack / Partner Ticker Ribbon */}
        <div
          style={{ fontFamily: 'Poppins, sans-serif' }}
          className="relative w-full py-7 my-6 border-y border-white/[0.08] overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
        >
          <motion.div
            className="flex w-max items-center"
            animate={{ x: ['0%', '-50%'] }}
            transition={{
              repeat: Infinity,
              ease: 'linear',
              duration: 25,
            }}
          >
            {[...TECH_LOGOS, ...TECH_LOGOS].map(({ name, Icon }, index) => (
              <div
                key={`${name}-${index}`}
                className="flex items-center gap-3 px-10 sm:px-14 text-white/55 hover:text-[#198F6D] transition-colors duration-300 group cursor-default"
              >
                <Icon className="text-2xl sm:text-3xl shrink-0 transition-transform duration-300 group-hover:scale-110" />
                <span className="text-xs sm:text-sm tracking-[0.18em] font-semibold uppercase whitespace-nowrap">
                  {name}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Interactive Scroll-Filled Giant Geometric Brand Wordmark ("OPTIZERX") */}
        <div
          ref={wordmarkRef}
          onMouseLeave={() => setHoveredLetter(null)}
          onClick={() => {
            setPulseBoost(true);
            window.setTimeout(() => setPulseBoost(false), 700);
          }}
          className="w-full pt-4 pb-4 sm:pt-6 sm:pb-6 select-none cursor-pointer group/wordmark"
        >
          {hoveredLetter && (
            <div
              style={{ fontFamily: 'Poppins, sans-serif' }}
              className="flex items-center justify-center sm:justify-start mb-3 px-1 min-h-[24px]"
            >
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#198F6D]">
                [ {hoveredLetter.char} ] — {hoveredLetter.label}
              </span>
            </div>
          )}

          <svg
            viewBox="0 0 1034 120"
            className="w-full h-auto overflow-visible"
            aria-label="OPTIZERX"
            role="img"
          >
            <defs>
              {/* Scroll-driven clip mask rising from bottom (y=120) to top (y=0) */}
              <clipPath id="optizerx-bottom-to-top-clip">
                <motion.rect
                  x="-20"
                  width="1074"
                  y={clipRectY}
                  height={clipRectHeight}
                />
              </clipPath>

              {/* Emerald gradient fill for the rising wave */}
              <linearGradient id="optizerx-emerald-fill" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#198F6D" stopOpacity="1" />
                <stop offset="65%" stopColor="#198F6D" stopOpacity="0.92" />
                <stop offset="100%" stopColor="#34D399" stopOpacity="0.95" />
              </linearGradient>

              <filter id="optizerx-letter-glow" x="-15%" y="-15%" width="130%" height="130%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Base Unfilled Ghost Wordmark */}
            <g className="fill-white/[0.11]">
              {OPTIZERX_LETTERS.map((letter) => (
                <path
                  key={`base-${letter.char}`}
                  d={letter.path}
                  fillRule={letter.evenOdd ? 'evenodd' : undefined}
                />
              ))}
            </g>

            {/* Bottom-to-Top Scroll-Filled Emerald Layer */}
            <g clipPath="url(#optizerx-bottom-to-top-clip)">
              {OPTIZERX_LETTERS.map((letter) => {
                const isHovered = hoveredLetter?.char === letter.char;
                return (
                  <path
                    key={`filled-${letter.char}`}
                    d={letter.path}
                    fill={isHovered || pulseBoost ? '#34D399' : 'url(#optizerx-emerald-fill)'}
                    fillRule={letter.evenOdd ? 'evenodd' : undefined}
                    filter={isHovered || pulseBoost ? 'url(#optizerx-letter-glow)' : undefined}
                    className="transition-colors duration-200"
                  />
                );
              })}
            </g>

            {/* Glowing Horizon Edge Tracking the Bottom-to-Top Fill Line */}
            <motion.line
              x1="0"
              x2="1034"
              y1={scanlineY}
              y2={scanlineY}
              stroke="#34D399"
              strokeWidth={pulseBoost ? '3' : '1.5'}
              strokeOpacity="0.7"
              filter="url(#optizerx-letter-glow)"
              className="pointer-events-none"
            />

            {/* Interactive Per-Letter Hit Targets for Hover & Click */}
            {OPTIZERX_LETTERS.map((letter) => {
              const isHovered = hoveredLetter?.char === letter.char;
              return (
                <g
                  key={`interactive-${letter.char}`}
                  onMouseEnter={() => setHoveredLetter(letter)}
                  onFocus={() => setHoveredLetter(letter)}
                  className="cursor-pointer"
                >
                  <motion.path
                    d={letter.path}
                    fill={isHovered ? 'rgba(25, 143, 109, 0.28)' : 'transparent'}
                    stroke={isHovered ? '#FFFFFF' : 'transparent'}
                    strokeWidth={isHovered ? '2' : '0'}
                    fillRule={letter.evenOdd ? 'evenodd' : undefined}
                    animate={{
                      y: isHovered || pulseBoost ? -4 : 0,
                    }}
                    transition={{ type: 'spring', stiffness: 360, damping: 20 }}
                  />
                </g>
              );
            })}
          </svg>
        </div>

        {/* Bottom Copyright & Legal Links Bar */}
        <div
          style={{ fontFamily: 'Poppins, sans-serif' }}
          className="w-full flex flex-col sm:flex-row items-center justify-between text-xs text-white/50 gap-4 pt-4 border-t border-white/[0.08]"
        >
          <div>© 2026 OptizerX. All rights reserved.</div>
          <div className="flex items-center gap-6 tracking-widest uppercase">
            <Link to="/privacy-policy" className="hover:text-[#198F6D] transition-colors">
              PRIVACY POLICY
            </Link>
            <Link to="/terms" className="hover:text-[#198F6D] transition-colors">
              TERMS
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;