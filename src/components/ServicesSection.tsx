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
    <section ref={sectionRef} className="py-20 px-6 bg-surface-dark" id="services">
      <div className="container mx-auto">
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <p className="text-accent font-semibold mb-4">Our services</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Services designed to help your brand shine brighter.
          </h2>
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
                className={`w-full text-left p-4 rounded-xl transition-all duration-300 ${
                  activeService === service.id
                    ? 'bg-accent text-accent-foreground'
                    : 'bg-card hover:bg-muted text-card-foreground'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <h3 className="font-semibold">{service.title}</h3>
              </button>
            ))}
          </div>

          {/* Service Content */}
          <div className={`lg:col-span-2 transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
          }`}>
            <div className="bg-card rounded-2xl p-8 border border-border">
              <h3 className="text-2xl font-bold mb-4 text-gradient">
                {activeServiceData.title}
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {activeServiceData.description}
              </p>
              
              <div className="grid sm:grid-cols-2 gap-3 mb-8">
                {activeServiceData.features.map((feature, index) => (
                  <div 
                    key={feature} 
                    className="flex items-center space-x-2"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
              
              <Button 
                variant="outline" 
                className="border-accent text-accent hover:bg-accent hover:text-accent-foreground"
              >
                View Details
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;