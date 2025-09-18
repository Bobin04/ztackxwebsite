import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';

interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
}

const services: Service[] = [
  {
    id: 'web-design',
    title: 'Web Design and Development',
    description: 'Your website is like your digital handshake—it\'s the first thing people notice about you online. Our Web Design & Development services are all about making that handshake firm, friendly, and unforgettable.',
    features: [
      'UI UX Design',
      'Custom Website Design',
      'E-Commerce Development',
      'Content Management Systems (CMS)',
      'Website Maintenance and Support',
      'SEO Integration',
      'UX/UI Optimization'
    ]
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    description: 'Let\'s face it, the internet is a noisy place. But with our Digital Marketing services, you won\'t just stand out—you\'ll shine. We\'ll help you show up where your customers are hanging out, whether that\'s Google, Instagram, or somewhere in between.',
    features: [
      'SEO (Search Engine Optimization)',
      'PPC Advertising',
      'Social Media Marketing',
      'Email Marketing',
      'Content Marketing'
    ]
  },
  {
    id: 'branding',
    title: 'Branding & Creative Services',
    description: 'Your brand is so much more than a logo—it\'s your story, your personality, and your promise to customers. Our Branding & Creative Services bring your identity to life in a way that\'s bold, beautiful, and 100% you.',
    features: [
      'Logo Design',
      'Brand Strategy & Positioning',
      'Visual Identity Design',
      'Brand Guidelines'
    ]
  },
  {
    id: 'app-development',
    title: 'App Design & Development',
    description: 'Create mobile experiences that users love and remember. Our app development services combine stunning design with powerful functionality to deliver apps that stand out in the crowded app stores.',
    features: [
      'iOS App Development',
      'Android App Development',
      'Cross-Platform Solutions',
      'App UI/UX Design',
      'App Store Optimization'
    ]
  },
  {
    id: 'content-video',
    title: 'Content And Video Production',
    description: 'Engaging content that tells your story and connects with your audience. From video production to content strategy, we help you create content that converts.',
    features: [
      'Video Production',
      'Content Strategy',
      'Social Media Content',
      'Promotional Videos',
      'Brand Storytelling'
    ]
  }
];

const ServicesSection = () => {
  const [activeService, setActiveService] = useState(services[0].id);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const activeServiceData = services.find(service => service.id === activeService) || services[0];

  return (
    <section ref={sectionRef} className="py-24 px-6 relative overflow-hidden" id="services">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-surface-dark via-background to-surface-dark" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-yellow/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto relative z-10">
        {/* Modern section header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
            <span className="text-accent font-semibold text-sm">Our services</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-[1.2]">
            Services designed to help<br />
            your brand shine brighter.
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-[1.8]">
            Comprehensive digital solutions tailored to elevate your business 
            and drive exceptional results in today's competitive market.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Service Navigation */}
          <div className={`space-y-4 transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
          }`}>
            {services.map((service, index) => (
              <button
                key={service.id}
                onClick={() => setActiveService(service.id)}
                className={`group relative w-full text-left p-6 rounded-2xl transition-all duration-500 hover:scale-105 ${
                  activeService === service.id
                    ? 'bg-accent text-accent-foreground shadow-2xl border-2 border-accent/30'
                    : 'bg-card/50 backdrop-blur-sm hover:bg-card border border-border hover:border-accent/30 text-card-foreground'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Animated border effect */}
                <div className={`absolute inset-0 rounded-2xl border-2 border-transparent transition-all duration-500 ${
                  activeService === service.id ? 'border-accent/30' : 'group-hover:border-accent/20'
                }`} />
                
                {/* Shine effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                
                <div className="relative">
                  <h3 className="font-bold text-lg group-hover:text-accent transition-colors duration-300">
                    {service.title}
                  </h3>
                  <div className="mt-2 flex items-center text-sm opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
                    <span>Explore Service</span>
                    <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Service Content */}
          <div className={`lg:col-span-2 transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
          }`}>
            <div className="group relative overflow-hidden bg-card/50 backdrop-blur-sm rounded-3xl p-8 border border-border hover:border-accent/30 transition-all duration-500">
              {/* Animated border effect */}
              <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-accent/30 transition-all duration-500" />
              
              {/* Shine effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              
              <div className="relative">
                <h3 className="text-2xl md:text-3xl font-bold mb-6 leading-[1.3] bg-gradient-to-r from-foreground to-accent bg-clip-text text-transparent">
                  {activeServiceData.title}
                </h3>
                <p className="text-muted-foreground mb-8 leading-[1.8] text-base">
                  {activeServiceData.description}
                </p>
                
                <div className="grid sm:grid-cols-2 gap-4 mb-8">
                  {activeServiceData.features.map((feature, index) => (
                    <div 
                      key={feature} 
                      className="group/feature flex items-center space-x-3 p-3 rounded-xl hover:bg-accent/5 transition-all duration-300"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className="w-3 h-3 bg-gradient-to-r from-accent to-brand-yellow rounded-full flex-shrink-0 group-hover/feature:scale-125 transition-transform duration-300" />
                      <span className="text-sm font-medium group-hover/feature:text-accent transition-colors duration-300">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button 
                    className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-3 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-xl"
                  >
                    Get Started
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="border-accent text-accent hover:bg-accent hover:text-accent-foreground font-semibold px-8 py-3 rounded-xl transition-all duration-300 hover:scale-105"
                  >
                    View Portfolio
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;