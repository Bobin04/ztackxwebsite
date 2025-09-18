import React from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ImageGallery from '@/components/ImageGallery';
import StatsSection from '@/components/StatsSection';
import BenefitsSection from '@/components/BenefitsSection';
import ServicesSection from '@/components/ServicesSection';
import ProcessSection from '@/components/ProcessSection';
import ReviewsSection from '@/components/ReviewsSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <section id="home">
        <Hero />
        <ImageGallery />
        <StatsSection />
        <BenefitsSection />
      </section>
      <ServicesSection />
      <ProcessSection />
      <ReviewsSection />
      <section id="contact">
        <Footer />
      </section>
    </div>
  );
};

export default Index;
