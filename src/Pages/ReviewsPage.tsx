import React from 'react';
import TestimonialsEditorial from '../Components/ui/editorial-testimonial';

const DISPLAY_FONT = { fontFamily: 'Unbounded, "Unbounded Placeholder", sans-serif' } as const;
const BODY_FONT = { fontFamily: 'Poppins, Inter, sans-serif' } as const;

export const ReviewsPage: React.FC = () => {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="relative w-full overflow-x-clip bg-[#080808] px-4 pb-24 pt-24 selection:bg-[#198F6D] selection:text-[#FFFFFF] sm:px-8 sm:pt-32"
    >
      {/* Top Emerald Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[85%] max-w-4xl -translate-x-1/2 rounded-full bg-[#198F6D]/25 blur-[130px]"
      />

      {/* Subtle Top Edge Light Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-px w-56 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#198F6D]/80 to-transparent"
      />

      {/* Faint vertical grid, fading out towards the bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-stripes opacity-30 [mask-image:radial-gradient(ellipse_at_top,black_15%,transparent_72%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1200px]">
        <div className="flex w-full flex-col items-center text-center">
          <h1
            id="testimonials-heading"
            style={DISPLAY_FONT}
            className="w-full whitespace-nowrap select-none text-[2.35rem] font-semibold uppercase leading-none tracking-[-0.035em] text-[#FFFFFF] min-[430px]:text-[2.75rem] sm:text-[5.5rem] md:text-[7.25rem] lg:text-[9.25rem] xl:text-[10.5rem]"
          >
            Testimonial
          </h1>

          <span className="mt-6 block h-1 w-16 rounded-full bg-[#198F6D]" aria-hidden="true" />

          <p
            style={BODY_FONT}
            className="mt-6 max-w-xl text-sm leading-relaxed text-white/60 sm:text-base"
          >
            See what our clients say about working with us and the results we help them build.
          </p>
        </div>

        <div className="mx-auto mt-10 w-full max-w-[1200px] sm:mt-14">
          <TestimonialsEditorial autoPlayMs={3000} autoScrollOnTick />
        </div>
      </div>
    </section>
  );
};

export default ReviewsPage;