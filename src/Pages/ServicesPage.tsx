import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';

interface ServiceDetail {
  id: string;
  title: string;
  howItGrowsBusiness: string;
  keyOutcomes: string[];
}

const SERVICES: ServiceDetail[] = [
  {
    id: '01',
    title: 'AI Automation And Workflows',
    howItGrowsBusiness:
      'Automates repetitive lead routing, follow-ups, invoicing, and internal handoffs so your team closes faster without hiring extra headcount or letting leads go cold.',
    keyOutcomes: ['Faster Lead Response', 'Fewer Manual Errors', '24/7 Automated Ops'],
  },
  {
    id: '02',
    title: 'AI Chatbots and AI models Integration',
    howItGrowsBusiness:
      'Captures and qualifies visitors around the clock, answers product questions instantly, and books calls directly on your calendar—turning passive site traffic into revenue.',
    keyOutcomes: ['24/7 Lead Capture', 'Instant Support Answers', 'More Booked Calls'],
  },
  {
    id: '03',
    title: 'Web Apps and Software Development',
    howItGrowsBusiness:
      'Gives customers a fast, reliable digital product or client portal that improves retention, streamlines service delivery, and supports recurring or scalable revenue.',
    keyOutcomes: ['Higher User Retention', 'Scalable Architecture', 'Streamlined Delivery'],
  },
  {
    id: '04',
    title: 'E-Commerce Stores Development',
    howItGrowsBusiness:
      'Reduces cart abandonment with faster load times, clearer product funnels, and smoother checkout flows—increasing conversion rate and average order value.',
    keyOutcomes: ['Higher Conversion Rate', 'Frictionless Checkout', 'Repeat Buyer Loops'],
  },
  {
    id: '05',
    title: 'Video Editing and Social Media Branding',
    howItGrowsBusiness:
      'Builds recognizable authority and stops the scroll across short- and long-form feeds, turning strangers into warm prospects who already trust your brand before speaking.',
    keyOutcomes: ['Stronger Brand Recall', 'Higher Watch Retention', 'Warm Inbound Demand'],
  },
  {
    id: '06',
    title: 'Digital Marketing and Social Media Marketing',
    howItGrowsBusiness:
      'Targets high-intent buyers with structured paid and organic campaigns, tracks real ROI at every funnel step, and scales profitable acquisition channels predictably.',
    keyOutcomes: ['Qualified Pipeline', 'Measurable ROAS', 'Predictable Growth'],
  },
];

interface LocationState {
  serviceId?: string;
}

export const ServicesPage: React.FC = () => {
  const location = useLocation();
  const state = location.state as LocationState | null;

  const [selectedId, setSelectedId] = useState<string | null>(
    state?.serviceId ?? null
  );

  useEffect(() => {
    if (state?.serviceId) {
      setSelectedId(state.serviceId);
    }
  }, [state?.serviceId]);

  return (
    <section
      id="services-page"
      className="relative w-full min-h-screen bg-[#0B0C0A] text-[#FFFFFF] py-20 sm:py-28 px-6 sm:px-12 md:px-16 lg:px-24 border-t border-white/[0.08] overflow-hidden selection:bg-[#198F6D] selection:text-[#FFFFFF]"
    >
      {/* Subtle Ambient Emerald Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-0 w-[460px] h-[360px] rounded-full bg-[#198F6D]/[0.08] blur-[130px]"
      />

      <div className="relative z-10 max-w-[1400px] mx-auto">
        {/* Top Heading Prompt */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div>
            <span
              style={{ fontFamily: 'Poppins, sans-serif' }}
              className="inline-block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#198F6D] mb-3"
            >
              BUSINESS GROWTH BREAKDOWN
            </span>
            <h1
              style={{ fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' }}
              className="text-3xl sm:text-4xl md:text-[48px] font-bold tracking-[-0.025em] uppercase leading-[1.08] text-[#FFFFFF] max-w-4xl"
            >
              CLICK A SERVICE TO SEE HOW IT{' '}
              <span className="text-[#198F6D]">GROWS YOUR BUSINESS</span>
            </h1>
          </div>

          <a
            href="#contact"
            style={{
              clipPath:
                'polygon(12px 0%, 100% 0%, calc(100% - 12px) 100%, 0% 100%)',
              fontFamily: 'Poppins, sans-serif',
            }}
            className="relative overflow-hidden self-start lg:self-auto inline-flex group items-center justify-center gap-2 bg-[#FFFFFF] text-[#198F6D] hover:text-[#FFFFFF] font-extrabold text-xs tracking-[0.15em] uppercase px-6 py-3.5 transition-colors duration-300 shadow-lg shadow-white/10 hover:shadow-[#198F6D]/30 select-none cursor-pointer shrink-0"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-[#198F6D] -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out pointer-events-none"
            />
            <span className="relative z-10">BOOK A STRATEGY CALL</span>
            <FiArrowUpRight className="relative z-10 w-4 h-4 stroke-[2.5] text-[#198F6D] group-hover:text-[#FFFFFF] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Services List (No left arrow; service name on left, number on right) */}
        <div className="w-full border-t border-white/[0.1]">
          {SERVICES.map((service) => {
            const isActive = selectedId === service.id;

            return (
              <div
                key={service.id}
                onMouseEnter={() => setSelectedId(service.id)}
                onClick={() =>
                  setSelectedId((prev) =>
                    prev === service.id ? null : service.id
                  )
                }
                className={`group relative border-b border-white/[0.1] transition-colors duration-300 cursor-pointer ${
                  isActive ? 'bg-[#198F6D]/[0.06]' : 'hover:bg-white/[0.02]'
                }`}
              >
                {/* Left Emerald Active Accent Bar */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-0 bottom-0 w-[3px] bg-[#198F6D] transition-opacity duration-300 ${
                    isActive
                      ? 'opacity-100'
                      : 'opacity-0 group-hover:opacity-60'
                  }`}
                />

                <div className="flex items-center justify-between py-6 sm:py-7 px-3 sm:px-5">
                  {/* Left Side: Service Name Only (No Arrow) */}
                  <span
                    style={{
                      fontFamily: 'Tektur, "Tektur Placeholder", sans-serif',
                    }}
                    className={`text-lg sm:text-xl md:text-[24px] font-semibold tracking-[-0.015em] pr-4 transition-colors duration-300 ${
                      isActive
                        ? 'text-[#FFFFFF]'
                        : 'text-white/90 group-hover:text-[#198F6D]'
                    }`}
                  >
                    {service.title}
                  </span>

                  {/* Right Side: Number Only */}
                  <span
                    style={{
                      fontFamily: 'Tektur, "Tektur Placeholder", sans-serif',
                    }}
                    className={`text-sm sm:text-[15px] font-bold shrink-0 transition-colors duration-300 ${
                      isActive
                        ? 'text-[#198F6D]'
                        : 'text-white/70 group-hover:text-[#198F6D]'
                    }`}
                  >
                    {service.id}
                  </span>
                </div>

                {/* Expandable Business Growth Explanation on Hover or Click */}
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <div
                        style={{ fontFamily: 'Poppins, sans-serif' }}
                        className="px-3 sm:px-5 pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
                      >
                        <div>
                          <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#198F6D] mb-1.5">
                            HOW IT GROWS YOUR BUSINESS
                          </span>
                          <p className="text-xs sm:text-sm text-white/80 leading-relaxed max-w-2xl">
                            {service.howItGrowsBusiness}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-2 shrink-0">
                          {service.keyOutcomes.map((outcome) => (
                            <span
                              key={outcome}
                              className="rounded-lg bg-[#198F6D]/15 border border-[#198F6D]/35 px-3 py-1 text-[11px] font-medium text-[#FFFFFF]"
                            >
                              {outcome}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesPage;