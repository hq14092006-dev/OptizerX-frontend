import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowRight,
  ArrowUp,
  CalendarClock,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Link2,
  Mail,
  Sparkles,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const DISPLAY_FONT = { fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' } as const;
const BODY_FONT = { fontFamily: 'Poppins, Inter, sans-serif' } as const;

export interface LegalSection {
  id: string;
  icon: LucideIcon;
  title: string;
  short: string;
  points: string[];
  details: string[];
}

export interface LegalFaq {
  question: string;
  answer: string;
}

export interface LegalHighlight {
  icon: LucideIcon;
  title: string;
  text: string;
}

interface LegalPageShellProps {
  eyebrow: string;
  title: React.ReactNode;
  intro: string;
  metaTitle: string;
  updated: string;
  highlights: LegalHighlight[];
  sections: LegalSection[];
  faqs: LegalFaq[];
  related: { label: string; to: string; text: string };
}

const SCROLL_OFFSET = 108;

export const LegalPageShell: React.FC<LegalPageShellProps> = ({
  eyebrow,
  title,
  intro,
  metaTitle,
  updated,
  highlights,
  sections,
  faqs,
  related,
}) => {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? '');
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [expandAll, setExpandAll] = useState(false);
  const [openIds, setOpenIds] = useState<string[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const readingMinutes = useMemo(() => {
    const words = sections.reduce(
      (total, section) =>
        total + `${section.short} ${section.points.join(' ')} ${section.details.join(' ')}`.split(/\s+/).length,
      0,
    );
    return Math.max(2, Math.round(words / 200));
  }, [sections]);

  // Set the page title and land at the top (or at a copied #section link) on navigation.
  useEffect(() => {
    document.title = metaTitle;

    const hash = window.location.hash.replace('#', '');
    const target = hash ? document.getElementById(hash) : null;

    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET;
      window.scrollTo({ top });
    } else {
      window.scrollTo({ top: 0 });
    }
  }, [metaTitle]);

  // Scroll-spy for the table of contents + back-to-top visibility.
  useEffect(() => {
    let frame = 0;

    const handleScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        let current = sections[0]?.id ?? '';
        for (const section of sections) {
          const el = document.getElementById(section.id);
          if (el && el.getBoundingClientRect().top <= 190) current = section.id;
        }
        setActiveId(current);
        setShowBackToTop(window.scrollY > 600);
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [sections]);

  const jumpTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET;
    window.scrollTo({ top, behavior: 'smooth' });
    setActiveId(id);
    window.history.replaceState(null, '', `#${id}`);
  }, []);

  const copySectionLink = useCallback(async (id: string) => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}${window.location.pathname}#${id}`);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // Clipboard can be blocked by browser permissions; the section anchor still works.
    }
  }, []);

  const isSectionOpen = (id: string) => expandAll || openIds.includes(id);

  const toggleSection = (id: string) => {
    if (expandAll) {
      setExpandAll(false);
      setOpenIds(sections.filter((section) => section.id !== id).map((section) => section.id));
      return;
    }
    setOpenIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const toggleExpandAll = () => {
    if (expandAll) {
      setExpandAll(false);
      setOpenIds([]);
      return;
    }
    setExpandAll(true);
  };

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <div className="relative min-h-screen bg-[#080808] text-[#FFFFFF] selection:bg-[#198F6D] selection:text-[#FFFFFF]">
      {/* Reading progress bar pinned above the navbar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="fixed top-0 left-0 right-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#198F6D] via-[#34D399] to-[#198F6D]"
      />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/[0.06] px-4 sm:px-8 pt-32 pb-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/4 h-[420px] w-[420px] rounded-full bg-[#198F6D]/[0.14] blur-[150px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-stripes opacity-40 [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_75%)]"
        />

        <div className="relative z-10 mx-auto grid max-w-[1200px] items-end gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <span
              style={BODY_FONT}
              className="inline-flex items-center gap-2 rounded-full border border-[#198F6D]/30 bg-[#198F6D]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#34D399]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" aria-hidden="true" />
              {eyebrow}
            </span>

            <h1
              style={DISPLAY_FONT}
              className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl xl:text-[64px]"
            >
              {title}
            </h1>

            <p style={BODY_FONT} className="mt-5 max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">
              {intro}
            </p>

            <div
              style={BODY_FONT}
              className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-white/50 sm:text-sm"
            >
              <span className="inline-flex items-center gap-2">
                <CalendarClock size={15} className="text-[#198F6D]" aria-hidden="true" />
                Last updated {updated}
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock size={15} className="text-[#198F6D]" aria-hidden="true" />
                ~{readingMinutes} min read
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 size={15} className="text-[#198F6D]" aria-hidden="true" />
                No jargon, no traps
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: 'easeOut' }}
            className="relative rounded-2xl border border-white/[0.1] bg-[#FFFFFF]/[0.04] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.5)] backdrop-blur-md sm:p-7"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#198F6D]/20 blur-3xl"
            />
            <p style={DISPLAY_FONT} className="relative text-sm font-semibold uppercase tracking-[0.16em] text-white/85">
              How to read this page
            </p>
            <ul style={BODY_FONT} className="relative mt-5 space-y-4 text-sm text-white/65">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#198F6D]/30 bg-[#198F6D]/12">
                  <Sparkles size={15} className="text-[#34D399]" aria-hidden="true" />
                </span>
                <span>
                  <span className="font-semibold text-white">Green bubbles</span> give you the 30-second version of
                  every section.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.06]">
                  <Link2 size={15} className="text-white/70" aria-hidden="true" />
                </span>
                <span>
                  <span className="font-semibold text-white">The fine print</span> holds the full legal wording, one
                  click away.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.06]">
                  <Mail size={15} className="text-white/70" aria-hidden="true" />
                </span>
                <span>
                  <span className="font-semibold text-white">Still stuck?</span> Email us and a real human replies.
                </span>
              </li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Mobile jump chips */}
      <div className="border-b border-white/[0.06] bg-white/[0.02] lg:hidden">
        <div className="mx-auto flex max-w-[1200px] gap-2 overflow-x-auto px-4 py-4 sm:px-8">
          {sections.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => jumpTo(section.id)}
              style={BODY_FONT}
              className={`shrink-0 rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                activeId === section.id
                  ? 'border-[#198F6D] bg-[#198F6D]/15 text-[#34D399]'
                  : 'border-white/10 bg-white/[0.03] text-white/60'
              }`}
            >
              {section.title}
            </button>
          ))}
        </div>
      </div>

      {/* Quick answer cards */}
      <section className="relative px-4 pt-14 sm:px-8">
        <div className="mx-auto grid max-w-[1200px] gap-4 md:grid-cols-3">
          {highlights.map(({ icon: Icon, title: highlightTitle, text }, index) => (
            <motion.div
              key={highlightTitle}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: index * 0.08, ease: 'easeOut' }}
              className="group rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#198F6D]/45 hover:bg-white/[0.05]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#198F6D]/30 bg-[#198F6D]/12 transition-transform duration-300 group-hover:scale-110">
                <Icon size={20} className="text-[#34D399]" aria-hidden="true" />
              </span>
              <h2 style={DISPLAY_FONT} className="mt-5 text-base font-semibold text-white">
                {highlightTitle}
              </h2>
              <p style={BODY_FONT} className="mt-2 text-sm leading-relaxed text-white/60">
                {text}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Body: sticky TOC + sections */}
      <section className="px-4 pt-12 pb-4 sm:px-8">
        <div className="mx-auto max-w-[1200px] lg:grid lg:grid-cols-12 lg:gap-12">
          <aside className="hidden lg:col-span-4 lg:block xl:col-span-3">
            <div className="sticky top-28">
              <span
                style={BODY_FONT}
                className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/40"
              >
                On this page
              </span>
              <nav aria-label="On this page" className="mt-4 flex flex-col">
                {sections.map((section, index) => {
                  const isActive = activeId === section.id;
                  return (
                    <button
                      key={section.id}
                      type="button"
                      onClick={() => jumpTo(section.id)}
                      aria-current={isActive ? 'location' : undefined}
                      style={BODY_FONT}
                      className={`relative flex items-center gap-3 border-l-2 py-2.5 pl-4 pr-2 text-left transition-colors duration-200 ${
                        isActive
                          ? 'border-[#198F6D] text-white'
                          : 'border-white/[0.08] text-white/45 hover:border-white/25 hover:text-white/80'
                      }`}
                    >
                      <span
                        style={DISPLAY_FONT}
                        className={`text-[10px] tracking-widest ${isActive ? 'text-[#34D399]' : 'text-white/25'}`}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="text-[13px] font-medium leading-snug">{section.title}</span>
                    </button>
                  );
                })}
              </nav>

              <div className="mt-8 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5">
                <p style={BODY_FONT} className="text-sm font-medium text-white/85">
                  Prefer a real conversation?
                </p>
                <p style={BODY_FONT} className="mt-1.5 text-xs leading-relaxed text-white/50">
                  Skip the reading — ask us directly.
                </p>
                <Link
                  to="/contact"
                  style={BODY_FONT}
                  className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#34D399] transition-colors hover:text-white"
                >
                  Talk to us <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-8 xl:col-span-9">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <span style={BODY_FONT} className="text-xs text-white/40">
                {sections.length} topics · plain English · legal details optional
              </span>
              <button
                type="button"
                onClick={toggleExpandAll}
                aria-expanded={expandAll}
                style={BODY_FONT}
                className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-xs font-medium text-white/70 transition-colors hover:border-[#198F6D]/50 hover:text-white"
              >
                {expandAll ? 'Collapse all fine print' : 'Show all fine print'}
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-300 ${expandAll ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
            </div>

            <div className="space-y-5">
              {sections.map((section, index) => {
                const Icon = section.icon;
                const isOpen = isSectionOpen(section.id);
                const isCopied = copiedId === section.id;

                return (
                  <motion.article
                    key={section.id}
                    id={section.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.45, ease: 'easeOut' }}
                    className="scroll-mt-28 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 transition-colors duration-300 hover:border-[#198F6D]/35 sm:p-8"
                  >
                    <div className="flex items-start gap-4">
                      <span
                        style={DISPLAY_FONT}
                        className="mt-0.5 hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[11px] font-semibold tracking-widest text-[#34D399] sm:flex"
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <h2
                            style={DISPLAY_FONT}
                            className="flex items-center gap-3 text-lg font-semibold leading-snug text-white sm:text-xl"
                          >
                            <Icon size={20} className="shrink-0 text-[#34D399]" aria-hidden="true" />
                            {section.title}
                          </h2>
                          <button
                            type="button"
                            onClick={() => copySectionLink(section.id)}
                            aria-label={isCopied ? 'Link copied' : `Copy link to ${section.title}`}
                            className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 text-white/40 transition-colors hover:border-[#198F6D]/50 hover:text-[#34D399]"
                          >
                            {isCopied ? (
                              <Check size={14} aria-hidden="true" />
                            ) : (
                              <Link2 size={14} aria-hidden="true" />
                            )}
                          </button>
                        </div>

                        <div className="mt-4 rounded-xl border border-[#198F6D]/25 bg-[#198F6D]/[0.09] p-4 sm:p-5">
                          <span
                            style={BODY_FONT}
                            className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#34D399]"
                          >
                            <Sparkles size={12} aria-hidden="true" /> In short
                          </span>
                          <p style={BODY_FONT} className="mt-2 text-sm leading-relaxed text-white/85 sm:text-[15px]">
                            {section.short}
                          </p>
                        </div>

                        <ul style={BODY_FONT} className="mt-4 space-y-2.5">
                          {section.points.map((point) => (
                            <li key={point} className="flex items-start gap-2.5 text-sm text-white/65">
                              <CheckCircle2
                                size={15}
                                className="mt-0.5 shrink-0 text-[#198F6D]"
                                aria-hidden="true"
                              />
                              <span className="leading-relaxed">{point}</span>
                            </li>
                          ))}
                        </ul>

                        <button
                          type="button"
                          onClick={() => toggleSection(section.id)}
                          aria-expanded={isOpen}
                          aria-controls={`${section.id}-fine-print`}
                          style={BODY_FONT}
                          className="mt-5 flex w-full items-center justify-between gap-3 border-t border-white/[0.08] pt-4 text-left text-xs font-semibold uppercase tracking-[0.16em] text-white/50 transition-colors hover:text-[#34D399]"
                        >
                          {isOpen ? 'Hide the fine print' : 'The fine print'}
                          <ChevronDown
                            size={16}
                            className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                            aria-hidden="true"
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              key={`${section.id}-content`}
                              id={`${section.id}-fine-print`}
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.32, ease: 'easeInOut' }}
                              className="overflow-hidden"
                            >
                              <div style={BODY_FONT} className="space-y-3 pt-4 text-sm leading-relaxed text-white/55">
                                {section.details.map((paragraph) => (
                                  <p key={paragraph}>{paragraph}</p>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="px-4 pt-16 sm:px-8">
        <div className="mx-auto max-w-[1200px]">
          <div className="lg:grid lg:grid-cols-12 lg:gap-12">
            <div className="hidden lg:col-span-4 xl:col-span-3" aria-hidden="true" />
            <div className="lg:col-span-8 xl:col-span-9">
              <span style={BODY_FONT} className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#34D399]">
                Quick answers
              </span>
              <h2 style={DISPLAY_FONT} className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                Questions people actually ask
              </h2>
              <p style={BODY_FONT} className="mt-2 text-sm text-white/50">
                Short, straight answers. No legal maze.
              </p>

              <div className="mt-8 border-t border-white/[0.1]">
                {faqs.map((faq, index) => {
                  const isOpen = openFaq === index;
                  return (
                    <div key={faq.question} className="border-b border-white/[0.1]">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : index)}
                        aria-expanded={isOpen}
                        style={DISPLAY_FONT}
                        className={`flex w-full items-center justify-between gap-6 py-6 text-left text-base font-semibold transition-colors sm:text-lg ${
                          isOpen ? 'text-[#34D399]' : 'text-white hover:text-[#34D399]'
                        }`}
                      >
                        {faq.question}
                        <ChevronDown
                          size={20}
                          className={`shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                          aria-hidden="true"
                        />
                      </button>
                      <div
                        className={`overflow-hidden transition-all duration-300 ease-in-out ${
                          isOpen ? 'max-h-96 pb-6 opacity-100' : 'max-h-0 opacity-0'
                        }`}
                      >
                        <p style={BODY_FONT} className="max-w-2xl text-sm leading-relaxed text-white/65">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-16 sm:px-8">
        <div className="mx-auto max-w-[1200px]">
          <div className="lg:grid lg:grid-cols-12 lg:gap-12">
            <div className="hidden lg:col-span-4 xl:col-span-3" aria-hidden="true" />
            <div className="lg:col-span-8 xl:col-span-9">
              <div className="relative overflow-hidden rounded-3xl border border-[#198F6D]/30 bg-gradient-to-br from-[#198F6D]/[0.16] via-white/[0.03] to-transparent p-7 sm:p-10">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#198F6D]/25 blur-[90px]"
                />
                <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                  <div>
                    <h2 style={DISPLAY_FONT} className="text-2xl font-bold sm:text-3xl">
                      Still have a question?
                    </h2>
                    <p style={BODY_FONT} className="mt-2 max-w-md text-sm leading-relaxed text-white/60">
                      Reading is fast, but a conversation is faster. Tell us what you are working on and we will walk
                      you through it.
                    </p>
                  </div>
                  <div className="flex flex-col gap-3 sm:flex-row md:shrink-0">
                    <Link
                      to="/contact"
                      style={{
                        ...BODY_FONT,
                        clipPath: 'polygon(12px 0%, 100% 0%, calc(100% - 12px) 100%, 0% 100%)',
                      }}
                      className="inline-flex items-center justify-center gap-2 bg-[#FFFFFF] px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.15em] text-[#0B0C0A] transition-colors duration-300 hover:bg-[#34D399]"
                    >
                      Contact us <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                    <a
                      href="mailto:hello@optizerx.com"
                      style={BODY_FONT}
                      className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/15 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-white/80 transition-colors hover:border-[#198F6D]/60 hover:text-white"
                    >
                      <Mail size={15} aria-hidden="true" /> Email us
                    </a>
                  </div>
                </div>

                <div className="relative mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5 text-xs">
                  <span style={BODY_FONT} className="text-white/45">
                    {related.text}
                  </span>
                  <Link
                    to={related.to}
                    style={BODY_FONT}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#34D399] transition-colors hover:text-white"
                  >
                    {related.label} <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 8 }}
            transition={{ duration: 0.2 }}
            onClick={scrollToTop}
            aria-label="Back to top"
            className="fixed bottom-6 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#198F6D]/40 bg-[#0B0C0A]/90 text-[#34D399] shadow-lg shadow-black/50 backdrop-blur transition-colors hover:bg-[#198F6D] hover:text-white"
          >
            <ArrowUp size={18} aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LegalPageShell;
