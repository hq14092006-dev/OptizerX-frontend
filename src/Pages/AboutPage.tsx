import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Clapperboard,
  Code2,
  Compass,
  Gauge,
  Handshake,
  Mail,
  MapPin,
  PenTool,
  TrendingUp,
  Users,
} from 'lucide-react';
import logoImg from '../assets/logo.png';

const DISPLAY_FONT = { fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' } as const;
const HERO_FONT = { fontFamily: 'Unbounded, "Unbounded Placeholder", sans-serif' } as const;
const BODY_FONT = { fontFamily: 'Poppins, Inter, sans-serif' } as const;

const STATS = [
  { value: 2019, suffix: '', label: 'Building since', countUp: true },
  { value: 200, suffix: '+', label: 'Projects delivered', countUp: true },
  { value: 98, suffix: '%', label: 'Client success rate', countUp: true },
  { value: 15, suffix: '+', label: 'Team members', countUp: true },
];

const VALUES = [
  {
    icon: Compass,
    title: 'Clarity over complexity',
    text: 'Plain scopes, fixed deliverables and honest timelines. You always know what we are building, why it matters and what it costs.',
  },
  {
    icon: Code2,
    title: 'Senior craft, no hand-offs',
    text: 'The strategist in your kickoff call is the engineer in your build. Fifteen senior specialists, zero telephone game.',
  },
  {
    icon: Gauge,
    title: 'Speed with standards',
    text: 'We ship in tight, reviewable increments — fast enough to keep momentum, disciplined enough to stay stable.',
  },
  {
    icon: Handshake,
    title: 'Partnership, not tickets',
    text: 'We work like part of your team, not a vendor queue. Your goals become our roadmap, and your launch is our launch.',
  },
];

const DISCIPLINES = [
  {
    icon: Bot,
    title: 'AI & automation',
    text: 'Agents, chatbots and workflows that remove manual busywork.',
  },
  {
    icon: Code2,
    title: 'Full-stack engineering',
    text: 'Web apps, dashboards and APIs built to survive real traffic.',
  },
  {
    icon: PenTool,
    title: 'Product & brand design',
    text: 'Interfaces and identities people actually remember.',
  },
  {
    icon: Clapperboard,
    title: 'Video & social',
    text: 'Edits and brand systems made for the scroll.',
  },
  {
    icon: TrendingUp,
    title: 'Growth & marketing',
    text: 'Funnels, campaigns and analytics tied to real pipeline.',
  },
];

const ORBIT_ITEMS = [
  { label: 'AI Automation', position: 'left-1/2 top-0 -translate-x-1/2 -translate-y-1/2' },
  { label: 'Web Apps', position: 'right-0 top-1/2 -translate-y-1/2' },
  { label: 'E-Commerce', position: 'left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2' },
  { label: 'Growth', position: 'left-0 top-1/2 -translate-y-1/2' },
];

const StatNumber: React.FC<{ value: number; suffix: string; countUp: boolean }> = ({
  value,
  suffix,
  countUp,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [display, setDisplay] = useState(countUp ? 0 : value);

  useEffect(() => {
    if (!countUp || !inView) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value);
      return;
    }

    let frame = 0;
    const startedAt = performance.now();
    const duration = 1600;

    const tick = (now: number) => {
      const progress = Math.min((now - startedAt) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [countUp, inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix && <span className="text-[#188B67]">{suffix}</span>}
    </span>
  );
};

export const AboutPage: React.FC = () => {
  const [storyOpen, setStoryOpen] = useState(false);

  useEffect(() => {
    document.title = 'About | OptizerX';
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <div className="w-full bg-[#080808] text-[#FFFFFF] selection:bg-[#188B67] selection:text-[#FFFFFF]">
      {/* Hero */}
      <section className="relative overflow-hidden px-4 pt-32 pb-16 sm:px-8 sm:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 left-1/2 h-[480px] w-[85%] max-w-5xl -translate-x-1/2 rounded-full bg-[#188B67]/[0.14] blur-[150px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-stripes opacity-30 [mask-image:radial-gradient(ellipse_at_top,black_15%,transparent_75%)]"
        />

        <div className="relative z-10 mx-auto grid max-w-[1200px] items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              style={HERO_FONT}
              className="mt-6 text-3xl font-semibold leading-[1.08] tracking-tight sm:text-4xl xl:text-[52px]"
            >
              We build the digital backbone of{' '}
              <span className="text-[#188B67]">ambitious brands.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              style={BODY_FONT}
              className="mt-6 max-w-xl text-sm leading-relaxed text-white/60 sm:text-base"
            >
              OptizerX is a 15+ person team of engineers, designers, AI specialists and growth
              marketers. Since 2019 we have partnered with clients around the world and shipped
              200+ projects — with a 98% client success rate.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="mt-9 flex flex-col gap-3 sm:flex-row"
            >
              <Link
                to="/contact"
                style={BODY_FONT}
                className="group inline-flex items-center justify-center gap-2 rounded-sm border border-[#188B67]/60 bg-[#188B67]/20 px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:border-[#188B67] hover:bg-[#188B67] hover:text-white"
              >
                Start a project
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link
                to="/services"
                style={BODY_FONT}
                className="group inline-flex items-center justify-center gap-2 rounded-sm border border-white/15 bg-transparent px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white/85 transition-all duration-300 hover:border-[#188B67] hover:bg-[#188B67] hover:text-white"
              >
                Explore services
                <ArrowRight
                  size={16}
                  className="text-[#34D399] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white"
                  aria-hidden="true"
                />
              </Link>
            </motion.div>
          </div>

          {/* Orbit visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative mx-auto w-full max-w-[380px]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full bg-[#188B67]/20 blur-[90px]"
            />

            <div className="relative aspect-square w-full">
              <div className="absolute inset-0 rounded-full border border-white/[0.08]" />
              <div className="absolute inset-[14%] rounded-full border border-dashed border-[#188B67]/25 animate-[spin_60s_linear_infinite] motion-reduce:animate-none" />

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex h-[44%] w-[44%] items-center justify-center rounded-full border border-[#188B67]/35 bg-[#0B0C0A]/85 shadow-[0_0_60px_rgba(24,139,103,0.35)] backdrop-blur-md">
                  <img
                    src={logoImg}
                    alt="OptizerX"
                    className="w-[62%] select-none"
                    draggable={false}
                  />
                </div>
              </div>

              {ORBIT_ITEMS.map((item, index) => (
                <motion.div
                  key={item.label}
                  animate={{ y: [0, -6, 0] }}
                  transition={{
                    duration: 4 + index,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: index * 0.4,
                  }}
                  className={`absolute ${item.position}`}
                >
                  <span
                    style={BODY_FONT}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/[0.12] bg-[#0B0C0A]/90 px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/75 shadow-lg shadow-black/40 backdrop-blur"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" aria-hidden="true" />
                    {item.label}
                  </span>
                </motion.div>
              ))}
            </div>

            <p
              style={BODY_FONT}
              className="mt-6 text-center text-[11px] uppercase tracking-[0.22em] text-white/35"
            >
              One team. Every system your growth needs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-white/[0.08] bg-[#0B0C0A]">
        <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-px bg-white/[0.06] lg:grid-cols-4">
          {STATS.map((stat) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45 }}
              className="group bg-[#0B0C0A] px-5 py-9 text-center transition-colors duration-300 hover:bg-[#0F120F] sm:px-8 sm:py-11"
            >
              <div
                style={DISPLAY_FONT}
                className="text-4xl font-semibold leading-none tracking-tight text-white sm:text-5xl"
              >
                <StatNumber value={stat.value} suffix={stat.suffix} countUp={stat.countUp} />
              </div>
              <div
                style={BODY_FONT}
                className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-white/55 transition-colors group-hover:text-white/80 sm:text-sm"
              >
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Story */}
      <section id="story" className="relative overflow-hidden border-b border-white/[0.08] px-4 py-20 sm:px-8 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 -right-24 h-[380px] w-[380px] rounded-full bg-[#188B67]/[0.08] blur-[130px]"
        />

        <div className="relative z-10 mx-auto grid max-w-[1200px] items-start gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <span
              style={BODY_FONT}
              className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#34D399]"
            >
              Our story
            </span>
            <h2
              style={DISPLAY_FONT}
              className="mt-3 text-3xl font-semibold leading-[1.12] tracking-tight sm:text-4xl lg:text-[44px]"
            >
              From a small studio in 2019 to a global build partner.
            </h2>

            <div style={BODY_FONT} className="mt-6 space-y-4 text-base leading-relaxed text-white/65">
              <p>
                OptizerX started in 2019 with a simple observation: growing brands were juggling
                too many vendors to move quickly. One agency for the website, another for ads, a
                freelancer for video — and nobody owning the outcome.
              </p>
              <p>
                So we built the alternative: a single senior team that designs, engineers and
                scales the entire digital stack. AI automation, custom software, e-commerce, brand
                and growth — under one roof, on one roadmap.
              </p>
              <p>
                Seven years and 200+ delivered projects later, we work with clients across North
                America, Europe, the Middle East and APAC. Our success rate sits at 98%, and most
                new projects arrive through referrals.
              </p>
            </div>

            <AnimatePresence initial={false}>
              {storyOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <div style={BODY_FONT} className="space-y-4 pt-4 text-base leading-relaxed text-white/65">
                    <p>
                      We stay deliberately lean at 15+ in-house specialists. Every project is led by
                      a senior builder — the person you meet in the first call is the person
                      shipping the work.
                    </p>
                    <ul className="space-y-2.5 pt-1">
                      {[
                        'One accountable lead from kickoff to launch.',
                        'Weekly progress you can actually see and test.',
                        'Systems designed to keep working long after handover.',
                      ].map((point) => (
                        <li key={point} className="flex items-start gap-2.5 text-white/75">
                          <CheckCircle2
                            size={16}
                            className="mt-1 shrink-0 text-[#188B67]"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="button"
              onClick={() => setStoryOpen((prev) => !prev)}
              aria-expanded={storyOpen}
              style={BODY_FONT}
              className="mt-7 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#34D399] transition-colors hover:text-white"
            >
              {storyOpen ? 'Show less' : 'Read more of our story'}
              <motion.span
                animate={{ rotate: storyOpen ? 180 : 0 }}
                transition={{ duration: 0.25 }}
                className="inline-flex"
              >
                <ArrowRight size={14} className="rotate-90" aria-hidden="true" />
              </motion.span>
            </button>
          </div>

          {/* Story visual */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.03]"
          >
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1100&q=80"
              alt="The OptizerX team collaborating around a table"
              loading="lazy"
              className="h-[340px] w-full object-cover grayscale-[35%] transition-all duration-700 hover:grayscale-0 sm:h-[420px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/25 to-transparent"
            />
            <span
              style={BODY_FONT}
              className="absolute left-5 top-5 rounded-full border border-[#188B67]/35 bg-[#0B0C0A]/85 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#34D399] backdrop-blur"
            >
              Est. 2019
            </span>
            <div className="absolute inset-x-5 bottom-5">
              <p style={DISPLAY_FONT} className="text-xl font-semibold leading-snug text-white sm:text-2xl">
                “Good work is the best pitch.”
              </p>
              <p style={BODY_FONT} className="mt-1.5 text-sm text-white/55">
                The OptizerX team
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section id="values" className="border-b border-white/[0.08] bg-[#0B0C0A] px-4 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span
                style={BODY_FONT}
                className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#34D399]"
              >
                What we stand for
              </span>
              <h2
                style={DISPLAY_FONT}
                className="mt-3 max-w-xl text-3xl font-semibold leading-[1.12] tracking-tight sm:text-4xl lg:text-[44px]"
              >
                Four rules we refuse to break.
              </h2>
            </div>
            <p style={BODY_FONT} className="max-w-sm text-base leading-relaxed text-white/60">
              They shape every scope, sprint and launch — from the first call to the final handover.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(({ icon: Icon, title, text }, index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: index * 0.07 }}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#188B67]/45 hover:bg-white/[0.05]"
              >
                <span
                  style={DISPLAY_FONT}
                  className="absolute right-5 top-4 text-xs tracking-widest text-white/25"
                >
                  0{index + 1}
                </span>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#188B67]/30 bg-[#188B67]/12 transition-transform duration-300 group-hover:scale-110">
                  <Icon size={20} className="text-[#34D399]" aria-hidden="true" />
                </span>
                <h3 style={DISPLAY_FONT} className="mt-5 text-lg font-semibold leading-snug text-white">
                  {title}
                </h3>
                <p style={BODY_FONT} className="mt-3 text-[15px] leading-relaxed text-white/65">
                  {text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="border-b border-white/[0.08] px-4 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span
                style={BODY_FONT}
                className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#34D399]"
              >
                <Users size={13} aria-hidden="true" /> The team
              </span>
              <h2
                style={DISPLAY_FONT}
                className="mt-3 max-w-2xl text-3xl font-semibold leading-[1.12] tracking-tight sm:text-4xl lg:text-[44px]"
              >
                15+ specialists. One accountable pod.
              </h2>
            </div>
            <p style={BODY_FONT} className="max-w-sm text-base leading-relaxed text-white/60">
              Engineers, designers and growth minds who have shipped together for years — not a
              rotating bench of contractors.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {DISCIPLINES.map(({ icon: Icon, title, text }, index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="group rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 transition-all duration-300 hover:border-[#188B67]/45 hover:bg-white/[0.05]"
              >
                <Icon size={22} className="text-[#34D399]" aria-hidden="true" />
                <h3 style={DISPLAY_FONT} className="mt-4 text-base font-semibold leading-snug text-white">
                  {title}
                </h3>
                <p style={BODY_FONT} className="mt-2.5 text-[15px] leading-relaxed text-white/65">
                  {text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Global */}
      <section id="global" className="overflow-hidden border-b border-white/[0.08] bg-[#0B0C0A] py-20 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
          <div className="mx-auto max-w-[900px] text-center">
            <h2
              style={DISPLAY_FONT}
              className="text-3xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[56px]"
            >
              Clients across time zones.{' '}
              <span className="text-[#188B67]">Standards without borders.</span>
            </h2>
            <p style={BODY_FONT} className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/60">
              Since 2019 we have partnered with founders and teams across North America, Europe,
              the Middle East and APAC — with async updates, calls in your hours, and work that
              holds up in any market.
            </p>
          </div>
        </div>

        <div className="mx-auto mt-12 grid max-w-[1200px] gap-5 px-4 sm:grid-cols-3 sm:px-8">
          {[
            {
              title: 'North America',
              text: 'Product builds, commerce and AI systems for fast-moving teams.',
            },
            {
              title: 'Europe & UK',
              text: 'Brand, web and growth programs for established businesses.',
            },
            {
              title: 'Middle East & APAC',
              text: 'Automation and digital infrastructure for scaling operations.',
            },
          ].map((region, index) => (
            <motion.div
              key={region.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 transition-colors duration-300 hover:border-[#188B67]/45"
            >
              <MapPin size={20} className="text-[#34D399]" aria-hidden="true" />
              <h3 style={DISPLAY_FONT} className="mt-4 text-lg font-semibold text-white">
                {region.title}
              </h3>
              <p style={BODY_FONT} className="mt-2.5 text-[15px] leading-relaxed text-white/65">
                {region.text}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden px-4 py-20 sm:px-8 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[320px] w-[80%] max-w-3xl -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#188B67]/[0.14] blur-[140px]"
        />
        <div className="relative z-10 mx-auto max-w-[900px] text-center">
          <h2
            style={DISPLAY_FONT}
            className="text-3xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[56px]"
          >
            Your next chapter starts with{' '}
            <span className="text-[#188B67]">one conversation.</span>
          </h2>
          <p style={BODY_FONT} className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/60">
            Tell us where you want to be in twelve months. We will map the team, systems and
            roadmap that get you there.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/contact"
              style={BODY_FONT}
              className="group inline-flex items-center justify-center gap-2 rounded-sm border border-[#188B67]/60 bg-[#188B67]/20 px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:border-[#188B67] hover:bg-[#188B67] hover:text-white"
            >
              Book a discovery call <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <a
              href="mailto:hello@optizerx.com"
              style={BODY_FONT}
              className="group inline-flex items-center justify-center gap-2 rounded-sm border border-white/15 bg-transparent px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white/85 transition-all duration-300 hover:border-[#188B67] hover:bg-[#188B67] hover:text-white"
            >
              <Mail size={15} aria-hidden="true" /> hello@optizerx.com
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;