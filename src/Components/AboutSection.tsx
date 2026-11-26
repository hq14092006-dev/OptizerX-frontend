import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";

const HEADLINE_FONT = {
  fontFamily: 'Unbounded, "Unbounded Placeholder", sans-serif',
} as const;

const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative w-full py-24 bg-[#0B0C0A] overflow-hidden font-poppins"
    >
      <div className="max-w-[1340px] mx-auto px-4 sm:px-8 w-full">
        {/* Top Row: Left-Aligned Heading + Right-Side Navbar-Style CTA Link */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-16 pb-8 border-b border-white/[0.08]"
        >
          {/* Left Side Heading: About OptizerX */}
          <div className="flex items-center gap-4">
            <span className="h-8 w-1 rounded-full bg-[#198F6D]" />
            <h2
              style={{ fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' }}
              className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#FFFFFF]"
            >
              About OptizerX
            </h2>
          </div>

          {/* Right Side CTA navigating to /about */}
          <Link
            to="/about"
            style={{
              clipPath:
                "polygon(12px 0%, 100% 0%, calc(100% - 12px) 100%, 0% 100%)",
            }}
            className="relative overflow-hidden self-start sm:self-auto inline-flex group items-center justify-center gap-2 bg-[#FFFFFF] text-[#198F6D] hover:text-[#FFFFFF] font-extrabold text-xs tracking-[0.15em] uppercase px-7 py-3.5 transition-colors duration-300 transform hover:scale-[1.02] active:scale-95 shadow-lg shadow-white/10 hover:shadow-[#198F6D]/30 select-none"
          >
            {/* Left-to-Right Animated Fill Layer */}
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-[#198F6D] -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out pointer-events-none"
            />

            <span className="relative z-10">See More About OptizerX</span>
            <FiArrowUpRight className="relative z-10 w-4 h-4 stroke-[2.5] text-[#198F6D] group-hover:text-[#FFFFFF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
          </Link>
        </motion.div>

        {/* Centered Main Heading & Subtitle Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center max-w-[1200px] mx-auto"
        >
          <h3
            style={HEADLINE_FONT}
            className="text-[26px] sm:text-[38px] md:text-[52px] lg:text-[60px] font-medium leading-[1.16] sm:leading-[1.14] text-[#FFFFFF] tracking-tight mb-8 sm:mb-10"
          >
            We help businesses grow their{" "}
            <span className="text-[#198F6D] italic font-semibold">
              digital presence
            </span>{" "}
            through creative strategy and execution, transforming bold ideas
            into measurable results.
          </h3>

          <div className="flex flex-col items-center gap-6 w-full">
            <div className="w-20 h-[2px] bg-gradient-to-r from-transparent via-[#198F6D] to-transparent" />
            <p className="text-[#FFFFFF]/80 text-lg sm:text-xl md:text-2xl max-w-[820px] leading-relaxed font-light">
              One agency. Every service your brand needs to stand out and scale
              online.
            </p>
          </div>
        </motion.div>

        {/* Decorative Background Glows */}
        <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-[#198F6D]/10 rounded-full blur-[120px] -z-10 pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-white/5 rounded-full blur-[120px] -z-10 pointer-events-none" />
      </div>
    </section>
  );
};

export default AboutSection;