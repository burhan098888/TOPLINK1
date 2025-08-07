import React from 'react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import StatsSection from '../components/StatsSection';
import InfoSection from '../components/InfoSection';
import BenefitsSection from '../components/BenefitsSection';
import ProductsSection from '../components/ProductsSection';
import TestimonialSection from '../components/TestimonialSection';
import FAQSection from '../components/FAQSection';
import Footer from '../components/Footer';
import FloatingContact from '../components/FloatingContact';

const HomePage = () => {
  return (
    <div>
      <Header />
      <HeroSection />
      <StatsSection />
      <InfoSection />
      <BenefitsSection />
      <ProductsSection />
      <TestimonialSection />
      <FAQSection />
      <Footer />
      <FloatingContact />
    </div>
  );
};

export default HomePage;
