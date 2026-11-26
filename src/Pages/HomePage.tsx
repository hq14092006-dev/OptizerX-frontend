import React from 'react';
import HeroSection from '../Components/heroSection';
import HeadlineSection from '../Components/HeadlineSection';
import AboutSection from '../Components/AboutSection';
import ServicesSection from '../Components/ServicesSection';
import ExpertiseSection from '../Components/ExpertiseSection';
import SpecialitiesSection from '../Components/SpecialitiesSection';
import ProcessSection from '../Components/ProcessSection';
import OurProcessSection from '../Components/OurProcessSection';
import HowItWorksSection from '../Components/HowItWorksSection';
import CasestudySection from '../Components/CasestudySection';
import TechStackSection from '../Components/TechStackSection';
import ChooseusSection from '../Components/ChooseusSection';
import MapSection from '../Components/MapSection';
import FaqsSection from '../Components/FaqsSection';
import BannerSection from '../Components/BannerSection';
import ContactSection from '../Components/ContactSection';

export const HomePage: React.FC = () => {
  return (
    <div>
      <HeroSection />
      <HeadlineSection />
      <AboutSection />
      <ServicesSection />
      <ExpertiseSection />
      <SpecialitiesSection />
      <ProcessSection />
      <OurProcessSection />
      <HowItWorksSection />
      <CasestudySection />
      <TechStackSection />
      <ChooseusSection />
      <MapSection />
      <FaqsSection />
      <BannerSection />
      <ContactSection />
    </div>
  );
};

export default HomePage;
