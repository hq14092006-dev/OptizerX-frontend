import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiPlus } from 'react-icons/hi';
import { HiArrowRight } from 'react-icons/hi2';

const faqData = [
  {
    question: 'What services does OptizerX offer?',
    answer:
      'We specialize in AI Automation and Workflows, AI Chatbots & Models Integration, Web Apps & Software Development, E-Commerce Stores Development, Video Editing & Social Media Branding, and Digital & Social Marketing — all under one roof.',
  },
  {
    question: 'How long does a web app, store, or automation build take?',
    answer:
      'Focused AI workflows, chatbots, or landing experiences typically ship in 1–2 weeks. Full web applications, custom software, or e-commerce stores generally take 3–5 weeks depending on scope and integrations.',
  },
  {
    question: 'Do you work with early-stage startups and growing brands?',
    answer:
      'Yes. Whether you are automating your first operational bottleneck or scaling a multi-channel brand across the USA, Canada, and the UK, we tailor execution to your stage and target budget.',
  },
  {
    question: 'Can you handle video branding, social growth, and AI systems together?',
    answer:
      'Definitely. Our build pod pairs high-retention video editing and social media branding with data-backed digital marketing and automated lead/CRM workflows so creative attention turns into measurable pipeline.',
  },
  {
    question: 'How do we get started with OptizerX?',
    answer:
      'Select your services and submit your project brief or book a discovery call. A build lead reviews your goals and responds within one business day with a clear execution roadmap.',
  },
];

const FaqsSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faqs"
      className="relative bg-[#0B0C0A] text-[#FFFFFF] py-24 px-6 md:px-12 lg:px-24 border-t border-white/[0.08] overflow-hidden selection:bg-[#198F6D] selection:text-[#FFFFFF]"
    >
      {/* Subtle Ambient Emerald Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/4 w-[480px] h-[340px] rounded-full bg-[#198F6D]/[0.08] blur-[130px]"
      />

      <div className="relative z-10 max-w-[1300px] mx-auto">
        {/* Heading Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center justify-center gap-3 mb-20 text-center"
        >
          <div className="flex items-center gap-4">
            <div className="h-px w-8 bg-gradient-to-r from-transparent to-[#198F6D]" />
            <span
              style={{ fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' }}
              className="text-4xl sm:text-5xl font-bold tracking-tight text-[#FFFFFF]"
            >
              FA<span className="text-[#198F6D]">Qs</span>
            </span>
            <div className="h-px w-8 bg-gradient-to-l from-transparent to-[#198F6D]" />
          </div>
          <h2
            style={{ fontFamily: 'Poppins, sans-serif' }}
            className="text-white/60 text-base sm:text-lg lg:text-xl tracking-wide font-normal mt-1"
          >
            Answers to common questions about building &amp; scaling with OptizerX
          </h2>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-start">
          {/* CTA Card — left on desktop, bottom on mobile */}
          <div className="w-full lg:w-[410px] flex justify-center lg:pt-2 order-2 lg:order-1">
            <div className="bg-[#FFFFFF]/[0.04] backdrop-blur-md p-9 sm:p-10 rounded-[32px] border border-white/[0.1] shadow-[0_24px_60px_rgba(0,0,0,0.55)] transform -rotate-[2deg] hover:rotate-0 transition-all duration-500 w-full">
              <div className="mb-8">
                <h3
                  style={{ fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' }}
                  className="text-2xl font-bold text-[#FFFFFF] leading-tight mb-1.5"
                >
                  Have more questions?
                </h3>
                <p
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                  className="text-white/65 text-sm sm:text-base"
                >
                  Book a discovery call with OptizerX
                </p>
              </div>

              <a
                href="#contact"
                style={{
                  clipPath:
                    'polygon(12px 0%, 100% 0%, calc(100% - 12px) 100%, 0% 100%)',
                  fontFamily: 'Poppins, sans-serif',
                }}
                className="relative overflow-hidden w-full bg-[#FFFFFF] text-[#198F6D] hover:text-[#FFFFFF] py-4 px-7 flex items-center justify-between group/btn transition-colors duration-300 shadow-lg shadow-white/10 hover:shadow-[#198F6D]/30 cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#198F6D] -translate-x-full group-hover/btn:translate-x-0 transition-transform duration-300 ease-out pointer-events-none"
                />
                <span className="relative z-10 font-extrabold text-xs uppercase tracking-[0.16em]">
                  Book a Discovery Call
                </span>
                <HiArrowRight className="relative z-10 text-lg text-[#198F6D] group-hover/btn:text-[#FFFFFF] transition-all duration-300 group-hover/btn:translate-x-1" />
              </a>

              <p
                style={{ fontFamily: 'Poppins, sans-serif' }}
                className="mt-6 text-center text-xs sm:text-sm text-white/55"
              >
                Or email us directly at{' '}
                <a
                  href="mailto:hello@optizerx.com?subject=Project%20Inquiry%20-%20OptizerX&body=Hello%20OptizerX%20Team,%0A%0AI%20would%20like%20to%20discuss%20a%20project."
                  className="text-[#198F6D] font-medium hover:underline transition-opacity"
                >
                  hello@optizerx.com
                </a>
              </p>
            </div>
          </div>

          {/* Accordion — right on desktop, top on mobile */}
          <div className="flex-1 w-full border-t border-white/[0.1] order-1 lg:order-2">
            {faqData.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div key={index} className="border-b border-white/[0.1]">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full py-7 sm:py-8 flex justify-between items-center text-left group cursor-pointer"
                  >
                    <span
                      style={{ fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' }}
                      className={`text-lg md:text-[22px] font-semibold tracking-tight transition-colors duration-300 ${
                        isOpen
                          ? 'text-[#198F6D]'
                          : 'text-[#FFFFFF] group-hover:text-[#198F6D]'
                      }`}
                    >
                      {faq.question}
                    </span>
                    <div className="ml-6 flex-shrink-0">
                      <HiPlus
                        className={`transition-all duration-500 ease-[cubic-bezier(0.2,1,0.3,1)] ${
                          isOpen
                            ? 'rotate-[135deg] text-[#198F6D]'
                            : 'rotate-0 text-white/50 group-hover:text-[#198F6D]'
                        }`}
                        size={26}
                      />
                    </div>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-500 ease-in-out ${
                      isOpen ? 'max-h-60 pb-8 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <p
                      style={{ fontFamily: 'Poppins, sans-serif' }}
                      className="text-white/75 text-sm sm:text-base md:text-[17px] leading-relaxed max-w-2xl"
                    >
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqsSection;