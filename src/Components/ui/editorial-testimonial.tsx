import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface EditorialTestimonial {
  id: number;
  quote: string;
  author: string;
  role: string;
  company?: string;
}

const TEKTUR_COUNTER_STYLE = {
  fontFamily: 'Tektur, "Tektur Placeholder", sans-serif',
  fontWeight: 700,
  letterSpacing: '-1.35px',
} as const;

const TEKTUR_NAME_STYLE = {
  fontFamily: 'Tektur, "Tektur Placeholder", sans-serif',
  fontSize: '45px',
  fontWeight: 700,
  lineHeight: '49px',
  letterSpacing: '-1.35px',
  color: '#FFFFFF',
} as const;

const TEKTUR_ACCENT_ROLE_STYLE = {
  fontFamily: 'Tektur, "Tektur Placeholder", sans-serif',
  color: '#188B67',
} as const;

const POPPINS_REVIEW_STYLE = {
  fontFamily: 'Poppins, sans-serif',
} as const;

const TESTIMONIALS: EditorialTestimonial[] = [
  {
    id: 1,
    quote: 'The attention to detail and creative vision transformed our brand identity completely.',
    author: 'Sarah Chen',
    role: 'Creative Director',
    company: 'Studio Forma',
  },
  {
    id: 2,
    quote: 'Working with them felt like a true creative partnership from day one.',
    author: 'Marcus Webb',
    role: 'Head of Design',
    company: 'Minimal Co',
  },
  {
    id: 3,
    quote: 'They understand that great design is invisible yet unforgettable.',
    author: 'Elena Voss',
    role: 'Art Director',
    company: 'Pixel & Co',
  },
  {
    id: 4,
    quote: 'Our new website launched on time, runs fast, and immediately brought in better leads.',
    author: 'Tariq Al-Mansoor',
    role: 'Founder',
    company: 'Riyadh Dental Studio',
  },
  {
    id: 5,
    quote: 'Their automation workflows saved our team hours every week without adding complexity.',
    author: 'Hannah Lindqvist',
    role: 'Operations Lead',
    company: 'Nordic Estates',
  },
  {
    id: 6,
    quote: 'Clear communication, sharp execution, and real results from the very first week.',
    author: 'David Park',
    role: 'Co-Founder',
    company: 'ClearPath Health',
  },
];

interface TestimonialsEditorialProps {
  testimonials?: EditorialTestimonial[];
  className?: string;
  autoPlayMs?: number;
  autoScrollOnTick?: boolean;
}

export function TestimonialsEditorial({
  testimonials = TESTIMONIALS,
  className = '',
  autoPlayMs = 3000,
  autoScrollOnTick = true,
}: TestimonialsEditorialProps) {
  const [active, setActive] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, visible: false });
  const containerRef = useRef<HTMLDivElement | null>(null);
  const timeoutRef = useRef<number | null>(null);
  const fadeInTimeoutRef = useRef<number | null>(null);

  if (testimonials.length === 0) return null;

  const safeIndex = active % testimonials.length;
  const current = testimonials[safeIndex] ?? testimonials[0];

  const clearTimers = () => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    if (fadeInTimeoutRef.current !== null) {
      window.clearTimeout(fadeInTimeoutRef.current);
      fadeInTimeoutRef.current = null;
    }
  };

  const transitionToIndex = (targetIndex: number, shouldAutoScroll = false) => {
    const normalized =
      ((targetIndex % testimonials.length) + testimonials.length) % testimonials.length;
    if (normalized === safeIndex || isFading) return;

    clearTimers();
    setIsFading(true);

    timeoutRef.current = window.setTimeout(() => {
      setActive(normalized);
      if (shouldAutoScroll && containerRef.current) {
        containerRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      fadeInTimeoutRef.current = window.setTimeout(() => {
        setIsFading(false);
      }, 50);
    }, 280);
  };

  const handleChange = (index: number) => {
    transitionToIndex(index, false);
  };

  const handlePrev = () => {
    transitionToIndex(safeIndex - 1, false);
  };

  const handleNext = () => {
    transitionToIndex(safeIndex + 1, false);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y, visible: true });
  };

  useEffect(() => {
    if (testimonials.length <= 1 || isPaused) return;

    const interval = window.setInterval(() => {
      transitionToIndex(safeIndex + 1, autoScrollOnTick);
    }, autoPlayMs);

    return () => {
      window.clearInterval(interval);
    };
  }, [testimonials.length, autoPlayMs, isPaused, safeIndex, autoScrollOnTick]);

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const formattedNumber = String(safeIndex + 1).padStart(2, '0');
  const leadingZero = formattedNumber.slice(0, -1);
  const trailingDigit = formattedNumber.slice(-1);
  const designation = current.company ? `${current.role} at ${current.company}` : current.role;

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        setIsPaused(false);
        setSpotlight((prev) => ({ ...prev, visible: false }));
      }}
      className={`group relative w-full max-w-[1200px] overflow-hidden rounded-3xl bg-[#080808] px-4 py-6 shadow-[0_25px_75px_rgba(0,0,0,0.9),0_10px_30px_rgba(0,0,0,0.75)] transition-transform duration-300 sm:px-8 sm:py-10 lg:px-10 ${className}`}
    >
      {/* Interactive cursor-following emerald shadow/glow inside #080808 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: spotlight.visible ? 1 : 0,
          background: `radial-gradient(520px circle at ${spotlight.x}% ${spotlight.y}%, rgba(24, 139, 103, 0.14), transparent 70%)`,
        }}
      />

      <div className="relative z-10 flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-8">
        {/* Large index counter: '0' in #FFFFFF, last digit (1-6) in #188B67 */}
        <span
          style={TEKTUR_COUNTER_STYLE}
          className={`shrink-0 select-none text-5xl leading-none tabular-nums transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:text-[120px] ${
            isFading ? '-translate-y-2 opacity-20' : 'translate-y-0 opacity-100'
          }`}
          aria-hidden="true"
        >
          <span style={{ color: '#FFFFFF' }}>{leadingZero}</span>
          <span style={{ color: '#188B67' }}>{trailingDigit}</span>
        </span>

        <div className="min-w-0 flex-1 sm:pt-2">
          {/* Review quote in Poppins */}
          <div className="relative">
            <blockquote
              aria-live="polite"
              style={POPPINS_REVIEW_STYLE}
              className={`min-h-[110px] text-xl font-normal leading-relaxed tracking-tight text-white/90 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:min-h-[140px] sm:text-3xl lg:text-4xl ${
                isFading
                  ? 'translate-y-3 opacity-0 blur-[3px]'
                  : 'translate-y-0 opacity-100 blur-0'
              }`}
            >
              {current.quote}
            </blockquote>
          </div>

          {/* Client name in #FFFFFF Tektur + larger role/designation in #188B67 Tektur */}
          <div
            className={`mt-7 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:mt-9 ${
              isFading ? 'translate-y-2 opacity-0' : 'translate-y-0 opacity-100'
            }`}
          >
            <p style={TEKTUR_NAME_STYLE} className="break-words">
              {current.author}
            </p>
            <p
              style={TEKTUR_ACCENT_ROLE_STYLE}
              className="mt-2 text-lg font-semibold leading-snug tracking-tight sm:text-xl lg:text-2xl"
            >
              {designation}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom navigation dots + arrows */}
      <div className="relative z-10 mt-10 flex items-center justify-between gap-4 pt-6 sm:mt-12">
        <div className="flex items-center gap-2.5" role="tablist" aria-label="Choose testimonial">
          {testimonials.map((testimonial, index) => {
            const isSelected = index === safeIndex;
            return (
              <button
                key={testimonial.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleChange(index)}
                aria-label={`Show testimonial ${index + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 ease-out ${
                  isSelected
                    ? 'w-8 bg-[#188B67] shadow-[0_0_12px_rgba(24,139,103,0.7)]'
                    : 'w-2.5 bg-white/25 hover:scale-110 hover:bg-white/55'
                }`}
              />
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="rounded-full border border-white/10 p-2.5 text-white/60 transition-all duration-300 hover:-translate-x-0.5 hover:border-[#188B67]/60 hover:bg-[#188B67] hover:text-white active:scale-95"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="rounded-full border border-white/10 p-2.5 text-white/60 transition-all duration-300 hover:translate-x-0.5 hover:border-[#188B67]/60 hover:bg-[#188B67] hover:text-white active:scale-95"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default TestimonialsEditorial;