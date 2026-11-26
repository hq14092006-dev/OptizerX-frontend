import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowUpRight, FiCheckCircle, FiChevronDown } from 'react-icons/fi';

const SERVICE_OPTIONS = [
  'AI Automation & Workflows',
  'AI Chatbots & Models',
  'Web Apps & Software',
  'E-Commerce Stores',
  'Video Editing & Branding',
  'Digital & Social Marketing',
];

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    budget: '',
    message: '',
  });

  const [selectedServices, setSelectedServices] = useState<string[]>([
    'AI Automation & Workflows',
  ]);
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        budget: '',
        message: '',
      });
    }, 4500);
  };

  const fieldClasses =
    'w-full rounded-xl bg-[#131715]/95 hover:bg-[#171C19] focus:bg-[#111513] border border-white/[0.1] hover:border-white/20 focus:border-[#198F6D] text-[#FFFFFF] placeholder:text-white/40 text-xs sm:text-[13px] tracking-wide px-5 py-4 outline-none transition-all duration-200 focus:ring-2 focus:ring-[#198F6D]/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]';

  return (
    <section
      id="contact"
      className="relative w-full bg-[#0B0C0A] text-[#FFFFFF] py-24 px-4 sm:px-8 border-t border-white/[0.08] overflow-hidden selection:bg-[#198F6D] selection:text-[#FFFFFF]"
    >
      {/* Subtle Ambient Emerald Glow */}
      <div className="absolute -bottom-24 left-1/4 w-[520px] h-[360px] bg-[#198F6D]/[0.09] rounded-full blur-[130px] pointer-events-none" />

      <div className="relative z-10 max-w-[1340px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Heading & Service Chips */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="lg:col-span-6 flex flex-col justify-between h-full"
        >
          <div>
            {/* Small Tag */}
            <div
              style={{ fontFamily: 'Poppins, sans-serif' }}
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#198F6D] uppercase mb-4"
            >
              <span className="w-2 h-2 rounded-full bg-[#198F6D]" />
              <span>READY TO SCALE WITH OPTIZERX</span>
            </div>

            {/* Main Headline */}
            <h2
              style={{ fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' }}
              className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.08] text-[#FFFFFF] mb-6"
            >
              DROP THE BOTTLE-NECKS.
              <div className="flex flex-wrap gap-2 mt-3">
                <span className="bg-[#198F6D] text-[#FFFFFF] px-3 py-1 rounded-md">
                  SHIP
                </span>
                <span className="bg-[#198F6D] text-[#FFFFFF] px-3 py-1 rounded-md">
                  FASTER
                </span>
                <span className="bg-[#198F6D] text-[#FFFFFF] px-3 py-1 rounded-md">
                  WITH
                </span>
                <span className="bg-[#198F6D] text-[#FFFFFF] px-3 py-1 rounded-md">
                  OPTIZERX.
                </span>
              </div>
            </h2>

            {/* Interactive Service Selector Chips */}
            <div className="mt-8">
              <p
                style={{ fontFamily: 'Poppins, sans-serif' }}
                className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60 mb-3"
              >
                What are we building together? (Select all that apply)
              </p>
              <div className="flex flex-wrap gap-2">
                {SERVICE_OPTIONS.map((service) => {
                  const isSelected = selectedServices.includes(service);
                  return (
                    <button
                      key={service}
                      type="button"
                      onClick={() => toggleService(service)}
                      style={{ fontFamily: 'Poppins, sans-serif' }}
                      className={`px-3.5 py-2 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer border ${
                        isSelected
                          ? 'bg-[#198F6D] text-[#FFFFFF] border-[#198F6D] shadow-md shadow-[#198F6D]/25'
                          : 'bg-[#141715] text-white/80 border-white/[0.1] hover:border-[#198F6D] hover:text-[#198F6D]'
                      }`}
                    >
                      {service}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="lg:col-span-6"
        >
          <form
            onSubmit={handleSubmit}
            style={{ fontFamily: 'Poppins, sans-serif' }}
            className="flex flex-col gap-4 rounded-2xl bg-[#0F1210]/90 border border-white/[0.08] p-5 sm:p-7 shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
          >
            {/* Row 1: Name & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-medium text-white/65 px-1">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="Alex Morgan"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className={fieldClasses}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-medium text-white/65 px-1">
                  Work Email
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="alex@company.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={fieldClasses}
                />
              </div>
            </div>

            {/* Row 2: Phone & Budget */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-medium text-white/65 px-1">
                  Phone / WhatsApp (Optional)
                </label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="+1 (555) 234-5678"
                  value={formData.phone}
                  onChange={handleChange}
                  className={fieldClasses}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-medium text-white/65 px-1">
                  Estimated Budget
                </label>
                <div className="relative">
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className={`${fieldClasses} appearance-none cursor-pointer pr-11`}
                  >
                    <option value="" disabled className="bg-[#141715] text-white/50">
                      Select a range ($500 – $20,000)
                    </option>
                    <option value="500-1.5k" className="bg-[#141715] text-white">
                      $500 - $1,500
                    </option>
                    <option value="1.5k-5k" className="bg-[#141715] text-white">
                      $1,500 - $5,000
                    </option>
                    <option value="5k-10k" className="bg-[#141715] text-white">
                      $5,000 - $10,000
                    </option>
                    <option value="10k-20k" className="bg-[#141715] text-white">
                      $10,000 - $20,000 (Max)
                    </option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/60">
                    <FiChevronDown className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>

            {/* Message Area */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-medium text-white/65 px-1">
                Project Brief
              </label>
              <textarea
                name="message"
                placeholder="Tell us what workflows to automate, what product or store to build, or what growth goals you want to hit..."
                rows={4}
                value={formData.message}
                onChange={handleChange}
                required
                className={`${fieldClasses} resize-none leading-relaxed`}
              />
            </div>

            {/* Submit Button: Clean Slanted Cut (#FFFFFF -> #198F6D sweep) */}
            <button
              type="submit"
              style={{
                clipPath:
                  'polygon(12px 0%, 100% 0%, calc(100% - 12px) 100%, 0% 100%)',
              }}
              className="relative overflow-hidden w-full mt-1 group bg-[#FFFFFF] text-[#198F6D] hover:text-[#FFFFFF] font-extrabold text-xs tracking-[0.16em] uppercase py-4 px-7 flex items-center justify-between transition-colors duration-300 cursor-pointer shadow-lg shadow-white/10 hover:shadow-[#198F6D]/30 active:scale-[0.99]"
            >
              {/* Left-to-Right Emerald Sweep Layer */}
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[#198F6D] -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out pointer-events-none"
              />

              <span className="relative z-10">LAUNCH YOUR PROJECT BRIEF</span>
              <FiArrowUpRight className="relative z-10 w-4 h-4 stroke-[2.5] text-[#198F6D] group-hover:text-[#FFFFFF] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            {/* Interactive Confirmation Banner */}
            <AnimatePresence>
              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="rounded-xl bg-[#198F6D]/15 border border-[#198F6D]/45 px-4 py-3.5 flex items-center gap-3 text-xs font-medium text-[#FFFFFF]"
                >
                  <FiCheckCircle className="w-4 h-4 text-[#198F6D] shrink-0" />
                  <span>
                    Brief received for{' '}
                    <strong className="text-[#198F6D]">
                      {selectedServices.length > 0
                        ? selectedServices.join(', ')
                        : 'your project'}
                    </strong>
                    . We&apos;ll follow up within one business day.
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;