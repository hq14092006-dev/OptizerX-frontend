import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowDownRight, FiArrowUpRight } from 'react-icons/fi';

interface ServiceItem {
  id: string;
  title: string;
}

const SERVICES: ServiceItem[] = [
  { id: '01', title: 'AI Automation And Workflows' },
  { id: '02', title: 'AI Chatbots and AI models Integration' },
  { id: '03', title: 'Web Apps and Software Development' },
  { id: '04', title: 'E-Commerce Stores Development' },
  { id: '05', title: 'Video Editing and Social Media Branding' },
  { id: '06', title: 'Digital Marketing and Social Media Marketing' },
];

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="services"
      className="relative w-full bg-[#0B0C0A] text-[#FFFFFF] py-20 sm:py-28 px-6 sm:px-12 md:px-16 lg:px-24 border-t border-white/[0.08] overflow-hidden selection:bg-[#198F6D] selection:text-[#FFFFFF]"
    >
      {/* Subtle Ambient Emerald Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-0 w-[460px] h-[360px] rounded-full bg-[#198F6D]/[0.08] blur-[130px]"
      />

      <div className="relative z-10 max-w-[1400px] mx-auto">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div>
            <span
              style={{ fontFamily: 'Poppins, sans-serif' }}
              className="inline-block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#198F6D] mb-3"
            >
              WHAT WE DO
            </span>
            <h2
              style={{ fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' }}
              className="text-4xl sm:text-5xl md:text-[56px] font-bold tracking-[-0.03em] uppercase leading-none text-[#FFFFFF]"
            >
              OUR <span className="text-[#198F6D]">SERVICES</span>
            </h2>
          </div>

          <a
            href="#contact"
            style={{
              clipPath:
                'polygon(12px 0%, 100% 0%, calc(100% - 12px) 100%, 0% 100%)',
              fontFamily: 'Poppins, sans-serif',
            }}
            className="relative overflow-hidden self-start sm:self-auto inline-flex group items-center justify-center gap-2 bg-[#FFFFFF] text-[#198F6D] hover:text-[#FFFFFF] font-extrabold text-xs tracking-[0.15em] uppercase px-6 py-3.5 transition-colors duration-300 shadow-lg shadow-white/10 hover:shadow-[#198F6D]/30 select-none cursor-pointer"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-[#198F6D] -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out pointer-events-none"
            />
            <span className="relative z-10">BOOK A STRATEGY CALL</span>
            <FiArrowUpRight className="relative z-10 w-4 h-4 stroke-[2.5] text-[#198F6D] group-hover:text-[#FFFFFF] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Services Navigation List */}
        <div className="w-full border-t border-white/[0.1]">
          {SERVICES.map((service) => (
            <Link
              key={service.id}
              to="/services"
              state={{ serviceId: service.id, serviceTitle: service.title }}
              className="group relative flex items-center justify-between border-b border-white/[0.1] py-6 sm:py-7 px-3 sm:px-5 transition-colors duration-300 hover:bg-[#198F6D]/[0.06]"
            >
              {/* Left Emerald Hover Accent Bar */}
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#198F6D] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />

              {/* Left Side: Arrow Icon & Service Name */}
              <div className="flex items-center gap-4 sm:gap-6 pr-4">
                <FiArrowDownRight className="w-5 h-5 sm:w-[22px] sm:h-[22px] shrink-0 text-white/60 group-hover:text-[#198F6D] group-hover:translate-x-1 group-hover:translate-y-1 transition-all duration-300" />
                <span
                  style={{ fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' }}
                  className="text-lg sm:text-xl md:text-[24px] font-semibold tracking-[-0.015em] text-white/90 group-hover:text-[#198F6D] transition-colors duration-300"
                >
                  {service.title}
                </span>
              </div>

              {/* Right Side: Number Only */}
              <span
                style={{ fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' }}
                className="text-sm sm:text-[15px] font-bold text-white/70 group-hover:text-[#198F6D] transition-colors duration-300 shrink-0"
              >
                {service.id}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;