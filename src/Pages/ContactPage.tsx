import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Copy,
  Globe,
  Loader2,
  Mail,
  Rocket,
} from 'lucide-react';
import { FaFacebookF, FaInstagram } from 'react-icons/fa6';
import type { IconType } from 'react-icons';

const DISPLAY_FONT = { fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' } as const;
const HERO_FONT = { fontFamily: 'Unbounded, "Unbounded Placeholder", sans-serif' } as const;
const BODY_FONT = { fontFamily: 'Poppins, Inter, sans-serif' } as const;

const CONTACT_EMAIL = 'hello@optizerx.com';

const SERVICE_OPTIONS = [
  'AI Automation & Workflows',
  'AI Chatbots & Models',
  'Web Apps & Software',
  'E-Commerce Stores',
  'Video Editing & Branding',
  'Digital & Social Marketing',
];

const SOCIALS: { label: string; handle: string; href: string; icon: IconType }[] = [
  { label: 'Instagram', handle: '@optizerx', href: 'https://www.instagram.com/optizerx', icon: FaInstagram },
  { label: 'Facebook', handle: '/optizerx', href: 'https://www.facebook.com/optizerx', icon: FaFacebookF },
];

const STEPS = [
  {
    icon: ClipboardList,
    title: 'You send the brief',
    text: 'Two minutes, no commitment. Tell us the goal, the timeline and what has been getting in the way.',
  },
  {
    icon: CalendarCheck,
    title: 'We reply with a plan',
    text: 'Within one business day you get a 30-minute discovery call and a clear scope with a fixed price.',
  },
  {
    icon: Rocket,
    title: 'Build starts',
    text: 'One senior lead runs your project from kickoff to launch, with weekly demos you can actually test.',
  },
];

type FormState = {
  name: string;
  email: string;
  company: string;
  phone: string;
  service: string;
  budget: string;
  message: string;
  consent: boolean;
};

const EMPTY_FORM: FormState = {
  name: '',
  email: '',
  company: '',
  phone: '',
  service: '',
  budget: '',
  message: '',
  consent: false,
};

const fieldClasses =
  'w-full rounded-xl bg-[#101412] border border-white/[0.1] hover:border-white/20 focus:border-[#188B67] text-[#FFFFFF] placeholder:text-white/35 text-[13px] tracking-wide px-4 py-3.5 outline-none transition-all duration-200 focus:ring-2 focus:ring-[#188B67]/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]';

const labelClasses = 'text-[11px] font-semibold uppercase tracking-[0.12em] text-white/55';

export const ContactPage: React.FC = () => {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    document.title = 'Contact | OptizerX';
    window.scrollTo({ top: 0 });
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (status !== 'idle') return;

    setStatus('sending');
    timerRef.current = window.setTimeout(() => {
      setStatus('sent');
      timerRef.current = null;
    }, 900);
  };

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setStatus('idle');
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const firstName = form.name.trim().split(' ')[0] || 'there';

  return (
    <div className="w-full bg-[#080808] text-[#FFFFFF] selection:bg-[#188B67] selection:text-[#FFFFFF]">
      {/* Hero */}
      <section className="relative overflow-hidden px-4 pt-32 pb-12 sm:px-8 sm:pb-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 left-1/2 h-[460px] w-[85%] max-w-5xl -translate-x-1/2 rounded-full bg-[#188B67]/[0.14] blur-[150px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-stripes opacity-30 [mask-image:radial-gradient(ellipse_at_top,black_15%,transparent_75%)]"
        />

        <div className="relative z-10 mx-auto flex max-w-[1200px] flex-col items-center text-center">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={HERO_FONT}
            className="max-w-[900px] text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl xl:text-[60px]"
          >
            Tell us the goal.{' '}
            <span className="text-[#188B67]">We&apos;ll handle the how.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={BODY_FONT}
            className="mt-6 max-w-[900px] text-sm leading-relaxed text-white/60 sm:text-base"
          >
            Whether it&apos;s an AI workflow, a new product or a full growth engine — share the
            brief and a senior builder will come back with a plan, not a sales pitch.
          </motion.p>
        </div>
      </section>

      {/* Main Form Container (max-w-1200px) */}
      <section id="contact-form" className="px-4 pb-16 sm:px-8 sm:pb-20">
        <div className="mx-auto max-w-[1200px]">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15 }}
          >
            <form
              onSubmit={handleSubmit}
              style={BODY_FONT}
              className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0B0E0C]/95 p-6 shadow-[0_30px_80px_rgba(0,0,0,0.65)] sm:p-10 lg:p-12"
            >
              {/* Subtle top emerald accent glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#188B67]/60 to-transparent"
              />

              {/* Form Header */}
              <div className="flex flex-col justify-between gap-4 border-b border-white/[0.07] pb-6 sm:flex-row sm:items-center">
                <div>
                  <h2 style={DISPLAY_FONT} className="text-2xl font-semibold text-white sm:text-3xl">
                    Send a project brief
                  </h2>
                  <p className="mt-1.5 text-sm text-white/50">
                    Takes about two minutes. No commitment yet.
                  </p>
                </div>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                {status === 'sent' ? (
                  <motion.div
                    key="sent"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35 }}
                    className="flex flex-col items-center py-16 text-center"
                  >
                    <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#188B67]/40 bg-[#188B67]/15">
                      <CheckCircle2 size={30} className="text-[#34D399]" aria-hidden="true" />
                    </span>
                    <h3 style={DISPLAY_FONT} className="mt-6 text-2xl font-semibold sm:text-3xl">
                      Brief received, {firstName}.
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-white/60">
                      We&apos;ll reply to <span className="text-[#34D399]">{form.email}</span> within
                      one business day with next steps and a 30-minute call slot.
                    </p>
                    {(form.service || form.budget) && (
                      <div className="mt-6 flex flex-wrap justify-center gap-2">
                        {form.service && (
                          <span className="rounded-full border border-white/[0.1] bg-white/[0.04] px-3.5 py-1.5 text-xs text-white/70">
                            {form.service}
                          </span>
                        )}
                        {form.budget && (
                          <span className="rounded-full border border-[#188B67]/30 bg-[#188B67]/10 px-3.5 py-1.5 text-xs text-[#34D399]">
                            {form.budget}
                          </span>
                        )}
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={resetForm}
                      className="mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#34D399] transition-colors hover:text-white"
                    >
                      Send another brief <ArrowRight size={14} aria-hidden="true" />
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="mt-8 flex flex-col gap-6"
                  >
                    {/* Row 1: Name + Email */}
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                      <div className="flex flex-col gap-2">
                        <label htmlFor="name" className={labelClasses}>
                          Your name *
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          placeholder="Alex Morgan"
                          value={form.name}
                          onChange={handleChange}
                          required
                          className={fieldClasses}
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label htmlFor="email" className={labelClasses}>
                          Work email *
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          placeholder="alex@company.com"
                          value={form.email}
                          onChange={handleChange}
                          required
                          className={fieldClasses}
                        />
                      </div>
                    </div>

                    {/* Row 2: Company + Phone */}
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                      <div className="flex flex-col gap-2">
                        <label htmlFor="company" className={labelClasses}>
                          Company
                        </label>
                        <input
                          id="company"
                          name="company"
                          type="text"
                          autoComplete="organization"
                          placeholder="Studio, store or startup"
                          value={form.company}
                          onChange={handleChange}
                          className={fieldClasses}
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label htmlFor="phone" className={labelClasses}>
                          Phone / WhatsApp
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          placeholder="+1 (555) 000-0000"
                          value={form.phone}
                          onChange={handleChange}
                          className={fieldClasses}
                        />
                      </div>
                    </div>

                    {/* Row 3: Service + Budget */}
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                      <div className="flex flex-col gap-2">
                        <label htmlFor="service" className={labelClasses}>
                          What are we building? *
                        </label>
                        <div className="relative">
                          <select
                            id="service"
                            name="service"
                            value={form.service}
                            onChange={handleChange}
                            required
                            className={`${fieldClasses} cursor-pointer appearance-none pr-11 ${
                              form.service ? 'text-white' : 'text-white/35'
                            }`}
                          >
                            <option value="" disabled className="bg-[#101412] text-white/50">
                              Select a service
                            </option>
                            {SERVICE_OPTIONS.map((option) => (
                              <option key={option} value={option} className="bg-[#101412] text-white">
                                {option}
                              </option>
                            ))}
                          </select>
                          <ChevronDown
                            size={16}
                            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-white/50"
                            aria-hidden="true"
                          />
                        </div>
                      </div>

                      <div className="flex flex-col gap-2">
                        <label htmlFor="budget" className={labelClasses}>
                          Estimated budget
                        </label>
                        <input
                          id="budget"
                          name="budget"
                          type="text"
                          placeholder="e.g. $3,000 or Not sure yet"
                          value={form.budget}
                          onChange={handleChange}
                          className={fieldClasses}
                        />
                      </div>
                    </div>

                    {/* Row 4: Project Brief */}
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between">
                        <label htmlFor="message" className={labelClasses}>
                          Project brief *
                        </label>
                        <span className="text-[11px] tabular-nums text-white/30">
                          {form.message.length} / 1200
                        </span>
                      </div>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        maxLength={1200}
                        minLength={10}
                        placeholder="What are you building, what is the deadline, and what has been slowing you down? Links to references are welcome."
                        value={form.message}
                        onChange={handleChange}
                        required
                        className={`${fieldClasses} resize-none leading-relaxed`}
                      />
                    </div>

                    {/* Bottom Bar: Consent + CTA Button */}
                    <div className="flex flex-col justify-between gap-5 pt-1 lg:flex-row lg:items-center">
                      <label className="flex items-start gap-3 text-[12px] leading-relaxed text-white/55 lg:max-w-xl">
                        <input
                          type="checkbox"
                          name="consent"
                          checked={form.consent}
                          onChange={(e) => setForm((prev) => ({ ...prev, consent: e.target.checked }))}
                          required
                          className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[#188B67]"
                        />
                        <span>
                          I agree to the{' '}
                          <Link to="/privacy-policy" className="text-[#34D399] underline-offset-2 hover:underline">
                            privacy policy
                          </Link>{' '}
                          and I&apos;m happy to be contacted about this project. No spam, no drip sequences.
                        </span>
                      </label>

                      <button
                        type="submit"
                        disabled={status === 'sending'}
                        style={BODY_FONT}
                        className="group inline-flex shrink-0 items-center justify-center gap-2.5 rounded-sm border border-[#188B67]/60 bg-[#188B67]/20 px-9 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:border-[#188B67] hover:bg-[#188B67] hover:text-white active:scale-[0.99] disabled:cursor-wait disabled:opacity-80"
                      >
                        <span>
                          {status === 'sending' ? 'Sending your brief...' : 'Launch your project brief'}
                        </span>
                        {status === 'sending' ? (
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        ) : (
                          <ArrowUpRight
                            size={16}
                            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>

          {/* Direct Contact & Studio Info Strip (3-column bento row) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.25 }}
            className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3"
          >
            {/* Card 1: Direct Email */}
            <div className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0B0E0C]/80 p-6 transition-all duration-300 hover:border-[#188B67]/45 hover:bg-white/[0.03]">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#188B67]/30 bg-[#188B67]/12 text-[#34D399]">
                    <Mail size={16} aria-hidden="true" />
                  </span>
                  <span style={BODY_FONT} className={labelClasses}>
                    Email us
                  </span>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  style={BODY_FONT}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.02] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/60 transition-colors hover:border-[#188B67]/50 hover:text-[#34D399]"
                >
                  {copied ? (
                    <>
                      <Check size={11} className="text-[#34D399]" aria-hidden="true" />
                      <span className="text-[#34D399]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={11} aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-5">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  style={DISPLAY_FONT}
                  className="block break-all text-lg font-semibold tracking-tight text-white transition-colors hover:text-[#34D399] sm:text-xl"
                >
                  {CONTACT_EMAIL}
                </a>
                <p style={BODY_FONT} className="mt-1.5 text-xs leading-relaxed text-white/50">
                  Briefs, quotes and partnership ideas. Read by a senior builder.
                </p>
              </div>
            </div>

            {/* Card 2: Where we work */}
            <div className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0B0E0C]/80 p-6 transition-all duration-300 hover:border-[#188B67]/45 hover:bg-white/[0.03]">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#188B67]/30 bg-[#188B67]/12 text-[#34D399]">
                    <Globe size={16} aria-hidden="true" />
                  </span>
                  <span style={BODY_FONT} className={labelClasses}>
                    Where we work
                  </span>
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#34D399]/80">
                  Global
                </span>
              </div>

              <div className="mt-5">
                <p style={DISPLAY_FONT} className="text-lg font-semibold text-white sm:text-xl">
                  Remote-first studio
                </p>
                <p style={BODY_FONT} className="mt-1.5 text-xs leading-relaxed text-white/50">
                  A 15+ person team serving North America, Europe, the Middle East and APAC.
                </p>
              </div>
            </div>

            {/* Card 3: Follow the work */}
            <div className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0B0E0C]/80 p-6 transition-all duration-300 hover:border-[#188B67]/45 hover:bg-white/[0.03]">
              <div className="flex items-center justify-between gap-3">
                <span style={BODY_FONT} className={labelClasses}>
                  Follow the work
                </span>
                <div className="flex items-center gap-4">
                  {SOCIALS.map(({ label, href, icon: Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`OptizerX on ${label}`}
                      title={label}
                      className="inline-flex items-center justify-center text-white/65 transition-all duration-200 hover:-translate-y-0.5 hover:text-[#34D399]"
                    >
                      <Icon size={17} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <div className="flex items-center gap-3">
                  {SOCIALS.map(({ label, handle, href }, idx) => (
                    <React.Fragment key={label}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={DISPLAY_FONT}
                        className="text-base font-semibold text-white transition-colors hover:text-[#34D399] sm:text-lg"
                      >
                        {handle}
                      </a>
                      {idx === 0 && <span className="text-white/20">/</span>}
                    </React.Fragment>
                  ))}
                </div>
                <p style={BODY_FONT} className="mt-1.5 text-xs leading-relaxed text-white/50">
                  Work-in-progress clips, builds and behind-the-scenes.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* What happens next */}
      <section className="border-t border-white/[0.08] bg-[#0B0C0A] px-4 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-[1200px]">
          <div className="mx-auto max-w-[760px] text-center">
            <span
              style={BODY_FONT}
              className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#34D399]"
            >
              After you hit send
            </span>
            <h2
              style={DISPLAY_FONT}
              className="mt-2.5 text-3xl font-semibold leading-[1.12] tracking-tight sm:text-4xl"
            >
              Three steps from brief to build.
            </h2>
            <p style={BODY_FONT} className="mt-3 text-sm leading-relaxed text-white/60 sm:text-base">
              No hand-offs, no account-manager maze. The same senior lead follows you through all
              three.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {STEPS.map(({ icon: Icon, title, text }, index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 transition-all duration-300 hover:border-[#188B67]/45 hover:bg-white/[0.04]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#188B67]/30 bg-[#188B67]/12 text-[#34D399] transition-transform duration-300 group-hover:scale-105">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <span
                      style={DISPLAY_FONT}
                      className="text-sm font-semibold tracking-widest text-[#34D399]/70"
                    >
                      0{index + 1}
                    </span>
                  </div>
                  <h3 style={DISPLAY_FONT} className="mt-5 text-lg font-semibold text-white">
                    {title}
                  </h3>
                  <p style={BODY_FONT} className="mt-2.5 text-sm leading-relaxed text-white/60">
                    {text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;