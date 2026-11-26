import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiArrowUpRight, FiCheckCircle, FiCpu, FiLayers, FiTrendingUp, FiCompass } from 'react-icons/fi';

gsap.registerPlugin(ScrollTrigger);

interface ProcessStep {
  number: string;
  badge: string;
  title: string;
  description: string;
  deliverables: string[];
  timeline: string;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    badge: 'PHASE 01 • DISCOVERY',
    title: 'Deep Audit & Opportunity Mapping',
    description:
      'We dissect your current workflows, customer journey, and bottlenecks—pinpointing the exact AI automations, software upgrades, and creative angles with the highest ROI.',
    deliverables: ['Tech & Funnel Audit', 'AI Automation Blueprint', 'KPI & Growth Roadmap'],
    timeline: 'Days 1–3',
  },
  {
    number: '02',
    badge: 'PHASE 02 • ARCHITECTURE',
    title: 'System Design & Creative Strategy',
    description:
      'Before writing a single line of code or cutting a frame, we architect your custom AI agents, web/storefront wireframes, and high-converting campaign scripts.',
    deliverables: ['UI/UX & System Specs', 'Agent & API Architecture', 'Creative & Hook Matrix'],
    timeline: 'Days 4–7',
  },
  {
    number: '03',
    badge: 'PHASE 03 • EXECUTION',
    title: 'Rapid Engineering & Content Sprint',
    description:
      'Our build pod ships in tight loops—deploying custom web apps, e-commerce stores, LLM integrations, and scroll-stopping video edits simultaneously.',
    deliverables: ['Production Code & AI Models', 'Storefront & CRM Sync', 'Brand & Ad Creative Suite'],
    timeline: 'Weeks 2–3',
  },
  {
    number: '04',
    badge: 'PHASE 04 • SCALE',
    title: 'Live Telemetry & Compounding Growth',
    description:
      'We monitor real-time conversion metrics, retrain AI workflows on live customer data, and scale winning ad campaigns to multiply revenue without adding headcount.',
    deliverables: ['24/7 Automated Workflows', 'A/B Creative Scaling', 'Weekly Performance Sprints'],
    timeline: 'Ongoing',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.22,
      delayChildren: 0.1,
    },
  },
};

const stepRowVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 75,
      damping: 20,
    },
  },
} satisfies Variants;

const OurProcessSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const numberRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const lineFillRefs = useRef<(HTMLDivElement | null)[]>([]);

  const stepIcons = [FiCompass, FiLayers, FiCpu, FiTrendingUp];

  useEffect(() => {
    const ctx = gsap.context(() => {
      stepRefs.current.forEach((rowEl, idx) => {
        if (!rowEl) return;

        const numEl = numberRefs.current[idx];
        const lineEl = lineFillRefs.current[idx];

        // 1. Vertical line scroll-scrubbed highlight fill in #198F6D
        if (lineEl) {
          gsap.fromTo(
            lineEl,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: rowEl,
                start: 'top 65%',
                end: 'bottom 45%',
                scrub: 0.8,
              },
            }
          );
        }

        // 2. Number parallax & emerald glow activation on scroll
        if (numEl) {
          gsap.fromTo(
            numEl,
            {
              y: -25,
              scale: 0.92,
              color: 'rgba(25, 143, 109, 0.16)',
              textShadow: '0 0 0px rgba(25, 143, 109, 0)',
            },
            {
              y: 12,
              scale: 1.05,
              color: '#198F6D',
              textShadow:
                '0 0 28px rgba(25, 143, 109, 0.6), 0 0 56px rgba(25, 143, 109, 0.25)',
              ease: 'power3.out',
              scrollTrigger: {
                trigger: rowEl,
                start: 'top 75%',
                end: 'center 45%',
                scrub: 1.4,
                onEnter: () => setActiveIndex(idx),
                onEnterBack: () => setActiveIndex(idx),
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="our-process"
      className="relative w-full bg-[#0B0C0A] py-28 sm:py-36 text-[#FFFFFF] overflow-hidden selection:bg-[#198F6D] selection:text-[#FFFFFF]"
    >
      {/* Subtle Ambient Emerald Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[680px] h-[420px] bg-[#198F6D]/[0.07] rounded-full blur-[140px] pointer-events-none" />

      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-8">
        {/* Section Header */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center mb-20 sm:mb-28"
        >
          <span
            style={{ fontFamily: 'Poppins, sans-serif' }}
            className="inline-flex items-center rounded-full border border-[#198F6D]/35 bg-[#198F6D]/10 px-4 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#198F6D] uppercase shadow-sm"
          >
            HOW WE WORK
          </span>
          <h2
            style={{ fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' }}
            className="mt-4 text-3xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.03em] text-[#FFFFFF] leading-tight"
          >
            From Bold Idea to <span className="text-[#198F6D]">Scalable Engine</span>
          </h2>
          <p className="mt-4 max-w-2xl text-sm sm:text-base text-white/70 leading-relaxed">
            Click or scroll through our four-stage execution framework built to turn manual operations into automated growth.
          </p>
        </motion.header>

        {/* Sequential Staggered Timeline Container (Full 1200px Width) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="relative flex flex-col w-full"
        >
          {PROCESS_STEPS.map((step, index) => {
            const isLast = index === PROCESS_STEPS.length - 1;
            const isActive = activeIndex === index;
            const StepIcon = stepIcons[index];

            return (
              <motion.div
                key={step.number}
                variants={stepRowVariants}
                ref={(el) => {
                  stepRefs.current[index] = el;
                }}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                className="group relative grid grid-cols-[64px_1fr] sm:grid-cols-[120px_1fr] gap-5 sm:gap-10 cursor-pointer"
              >
                {/* Left Column: Number & Glowing Emerald Highlight Line */}
                <div className="relative flex flex-col items-center">
                  <div className="relative flex h-16 sm:h-20 items-center justify-center select-none">
                    <span
                      ref={(el) => {
                        numberRefs.current[index] = el;
                      }}
                      style={{ fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' }}
                      className={`text-4xl sm:text-[64px] font-bold tracking-[-0.04em] leading-none transition-colors duration-300 will-change-transform ${
                        isActive ? 'text-[#198F6D]' : 'text-[#198F6D]/25'
                      }`}
                    >
                      {step.number}
                    </span>
                  </div>

                  {/* Vertical Connecting Line with Highlight Animation */}
                  {!isLast && (
                    <div className="relative my-3 h-full min-h-[160px] w-[2px] bg-white/[0.08] overflow-hidden rounded-full">
                      <div
                        ref={(el) => {
                          lineFillRefs.current[index] = el;
                        }}
                        className="h-full w-full origin-top bg-gradient-to-b from-[#198F6D]/40 via-[#198F6D] to-[#23b88d] shadow-[0_0_16px_#198F6D]"
                      />
                    </div>
                  )}
                </div>

                {/* Right Column: Wide Glassmorphism Card */}
                <div className={!isLast ? 'pb-12 sm:pb-16' : 'pb-2'}>
                  <motion.div
                    whileHover={{ x: 6 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                    className={`relative w-full rounded-[26px] border backdrop-blur-xl p-7 sm:p-10 transition-all duration-300 ${
                      isActive
                        ? 'border-[#198F6D]/60 bg-[#121815]/95 shadow-[0_20px_50px_rgba(25,143,109,0.16)]'
                        : 'border-white/[0.08] bg-[#111312]/85 hover:border-[#198F6D]/40 shadow-[0_16px_40px_rgba(0,0,0,0.45)]'
                    }`}
                  >
                    {/* Top Metadata Row */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span
                        style={{ fontFamily: 'Poppins, sans-serif' }}
                        className="inline-flex items-center gap-2 rounded-full border border-[#198F6D]/30 bg-[#198F6D]/12 px-3.5 py-1 text-[11px] font-semibold tracking-[0.12em] text-[#198F6D] uppercase"
                      >
                        <StepIcon className="w-3.5 h-3.5" />
                        {step.badge}
                      </span>

                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono uppercase tracking-wider text-white/60 bg-white/[0.04] border border-white/[0.08] px-3 py-1 rounded-full">
                          {step.timeline}
                        </span>
                        <span
                          className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-300 ${
                            isActive
                              ? 'bg-[#198F6D] border-[#198F6D] text-[#FFFFFF] rotate-45'
                              : 'bg-white/[0.04] border-white/10 text-white/70 group-hover:border-[#198F6D]/50 group-hover:text-[#198F6D]'
                          }`}
                        >
                          <FiArrowUpRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>

                    {/* Title & Description */}
                    <h3
                      style={{ fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' }}
                      className="mt-4 text-2xl sm:text-[30px] font-semibold tracking-[-0.015em] text-[#FFFFFF] group-hover:text-[#198F6D] transition-colors duration-300"
                    >
                      {step.title}
                    </h3>

                    <p className="mt-3 max-w-[820px] text-sm sm:text-[16px] leading-[1.7] text-white/75">
                      {step.description}
                    </p>

                    {/* Interactive Deliverables Strip */}
                    <AnimatePresence initial={false}>
                      <motion.div
                        initial={{ opacity: 0.85 }}
                        animate={{ opacity: 1 }}
                        className="mt-6 pt-5 border-t border-white/[0.08] flex flex-wrap items-center gap-2.5 sm:gap-3"
                      >
                        {step.deliverables.map((item) => (
                          <span
                            key={item}
                            className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium transition-colors duration-300 ${
                              isActive
                                ? 'bg-[#198F6D]/15 border border-[#198F6D]/40 text-[#FFFFFF]'
                                : 'bg-white/[0.03] border border-white/[0.07] text-white/75'
                            }`}
                          >
                            <FiCheckCircle className="w-3.5 h-3.5 text-[#198F6D] shrink-0" />
                            {item}
                          </span>
                        ))}
                      </motion.div>
                    </AnimatePresence>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default OurProcessSection;