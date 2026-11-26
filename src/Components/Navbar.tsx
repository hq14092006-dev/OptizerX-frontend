import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FiArrowUpRight, FiX } from 'react-icons/fi';
import { HiOutlineMenuAlt4 } from 'react-icons/hi';
import logoImg from '../assets/logo.png';

interface NavItem {
  name: string;
  to: string;
}

const navItems: NavItem[] = [
  { name: 'HOME', to: '/' },
  { name: 'ABOUT', to: '/about' },
  { name: 'SERVICES', to: '/services' },
  { name: 'PROJECTS', to: '/projects' },
  { name: 'REVIEWS', to: '/reviews' },
  { name: 'BLOG', to: '/blog' },
  { name: 'CONTACT', to: '/contact' },
];

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full bg-[#0B0C0A]/90 backdrop-blur-md border-b border-white/[0.06]">
      <nav className="w-full max-w-[1340px] mx-auto px-4 sm:px-8 py-5 flex items-center justify-between bg-[#0B0C0A]">
        {/* Left: Brand Logo */}
        <Link
          to="/"
          onClick={closeMobileMenu}
          className="flex items-center gap-2.5 group transition-transform duration-200 hover:scale-[1.02]"
        >
          <img
            src={logoImg}
            alt="AGEL Logo"
            className="h-9 sm:h-11 w-auto object-contain select-none"
          />
        </Link>

        {/* Center: Desktop Capsule Navigation Bar */}
        <div className="hidden lg:flex items-center justify-center">
          <div className="flex items-center gap-1.5 bg-[#0d0d0d] border border-white/[0.12] rounded-full p-1.5 shadow-lg shadow-black/50">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative px-5 py-2.5 rounded-full text-xs tracking-wider uppercase transition-all duration-300 select-none font-semibold ${
                    isActive
                      ? 'bg-white/15 backdrop-blur-md border border-white/20 text-[#198F6D] shadow-inner'
                      : 'bg-transparent text-[#FFFFFF] hover:text-[#198F6D]'
                  }`
                }
                style={{ fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' }}
              >
                {item.name}
              </NavLink>
            ))}
          </div>
        </div>

        {/* Right: Desktop Slanted Cut CTA Button & Mobile 2-Bar Hamburger Toggle */}
        <div className="flex items-center gap-3">
          {/* Desktop Slanted Cut "Contact Us" CTA Button with Left-to-Right Motion Sweep */}
          <Link
            to="/contact"
            style={{ clipPath: 'polygon(12px 0%, 100% 0%, calc(100% - 12px) 100%, 0% 100%)' }}
            className="relative overflow-hidden hidden lg:inline-flex group items-center justify-center gap-2 bg-[#FFFFFF] text-[#198F6D] hover:text-[#FFFFFF] font-extrabold text-xs tracking-[0.15em] uppercase px-7 py-3.5 transition-colors duration-300 transform hover:scale-[1.02] active:scale-95 shadow-lg shadow-white/10 hover:shadow-[#198F6D]/30 select-none cursor-pointer"
          >
            {/* Left-to-Right Animated Fill Layer */}
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-[#198F6D] -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out pointer-events-none"
            />

            {/* Button Text & React Icon above fill layer */}
            <span className="relative z-10">CONTACT US</span>
            <FiArrowUpRight className="relative z-10 w-4 h-4 stroke-[2.5] text-[#198F6D] group-hover:text-[#FFFFFF] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          {/* Mobile 2-Bar (=) Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-lg text-neutral-300 hover:text-white hover:bg-neutral-800 transition-colors"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? (
              <FiX className="w-6 h-6" />
            ) : (
              <HiOutlineMenuAlt4 className="w-6 h-6" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Navigation Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0d0d0d]/98 border-b border-white/[0.08] px-4 py-5 animate-in fade-in duration-200">
          <div className="flex flex-col gap-2 max-w-sm mx-auto bg-[#141414] border border-white/[0.1] rounded-2xl p-3 shadow-xl">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.to}
                end={item.to === '/'}
                onClick={closeMobileMenu}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-xl text-xs tracking-wider uppercase transition-all duration-300 flex items-center justify-between font-semibold ${
                    isActive
                      ? 'bg-white/15 backdrop-blur-md border border-white/20 text-[#198F6D]'
                      : 'bg-transparent text-[#FFFFFF] hover:text-[#198F6D]'
                  }`
                }
                style={{ fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' }}
              >
                {({ isActive }) => (
                  <>
                    <span>{item.name}</span>
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#198F6D]"></span>
                    )}
                  </>
                )}
              </NavLink>
            ))}

            {/* Mobile Slanted Cut Contact Us Button with Left-to-Right Motion Sweep */}
            <Link
              to="/contact"
              onClick={closeMobileMenu}
              style={{ clipPath: 'polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)' }}
              className="relative overflow-hidden mt-2 group w-full inline-flex items-center justify-center gap-2 bg-[#FFFFFF] text-[#198F6D] hover:text-[#FFFFFF] font-extrabold text-xs tracking-[0.15em] uppercase px-5 py-3.5 transition-colors duration-300 active:scale-95 shadow-md"
            >
              {/* Left-to-Right Animated Fill Layer */}
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[#198F6D] -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out pointer-events-none"
              />

              <span className="relative z-10">CONTACT US</span>
              <FiArrowUpRight className="relative z-10 w-3.5 h-3.5 stroke-[2.5] text-[#198F6D] group-hover:text-[#FFFFFF] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
