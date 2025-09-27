import React, { useState, useEffect, useRef } from 'react';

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
    description:
      "Your website is like your digital handshake—it's the first thing people notice about you online. Our Web Design & Development services are all about making that handshake firm, friendly, and unforgettable.",
    features: [
      'UI UX Design',
      'Custom Website Design',
      'E-Commerce Development',
      'Content Management Systems (CMS)',
      'Website Maintenance and Support',
      'SEO Integration',
      'UX/UI Optimization',
      'Software Development',
    ],
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    description:
      "Let's face it, the internet is a noisy place. But with our Digital Marketing services, you won't just stand out—you'll shine.",
    features: [
      'SEO (Search Engine Optimization)',
      'PPC Advertising',
      'Social Media Marketing',
      'Email Marketing',
      'Content Marketing',
    ],
  },
  {
    id: 'branding',
    title: 'Branding & Creative Services',
    description:
      "Your brand is so much more than a logo—it's your story, your personality, and your promise to customers.",
    features: [
      'Logo Design',
      'Brand Strategy & Positioning',
      'Visual Identity Design',
      'Brand Guidelines',
    ],
  },
  {
    id: 'app-development',
    title: 'App Design & Development',
    description:
      'Create mobile experiences that users love and remember. Stunning design + powerful functionality.',
    features: [
      'iOS App Development',
      'Android App Development',
      'Cross-Platform Solutions',
      'App UI/UX Design',
      'App Store Optimization',
    ],
  },
  {
    id: 'content-video',
    title: 'Content And Video Production',
    description:
      'Engaging content that tells your story and connects with your audience.',
    features: [
      'Video Production',
      'Content Strategy',
      'Social Media Content',
      'Promotional Videos',
      'Brand Storytelling',
    ],
  },
];

const ServicesSection = () => {
  const [activeService, setActiveService] = useState(services[0].id);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.18 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const activeServiceData =
    services.find((s) => s.id === activeService) || services[0];

  return (
    <section
      ref={sectionRef}
      className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 relative"
      id="services"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-surface-dark via-background to-surface-dark" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-yellow/5 rounded-full blur-3xl" />

      <div className="container mx-auto relative z-10">
        {/* Header */}
        <div
          className={`text-center mb-12 sm:mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-4 sm:mb-6">
            <span className="text-accent font-semibold text-sm">
              Our services
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 leading-[1.2] px-2 sm:px-0">
            Services designed to help
            <br />
            your brand shine brighter.
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-3xl mx-auto leading-[1.6] sm:leading-[1.8] px-2 sm:px-0">
            Comprehensive digital solutions tailored to elevate your business
            and drive exceptional results in today&apos;s competitive market.
          </p>
        </div>

        {/* --- Mobile/Tablet (stacked) --- */}
        <div className="block lg:hidden space-y-6 sm:space-y-8">
          {services.map((service) => (
            <article
              key={service.id}
              className="bg-card/50 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-border transition-all"
            >
              <h3 className="text-lg sm:text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-muted-foreground mb-4 text-sm sm:text-base">{service.description}</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                {service.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-center space-x-2 sm:space-x-3 p-2 rounded-xl hover:bg-accent/5 transition"
                  >
                    <div className="w-2 h-2 sm:w-3 sm:h-3 bg-accent rounded-full flex-shrink-0" />
                    <span className="text-xs sm:text-sm">{f}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* --- Desktop (tabs) --- */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-8">
          {/* Nav */}
          <div
            className={`transition-all duration-1000 delay-300 ${
              isVisible
                ? 'opacity-100 translate-x-0'
                : 'opacity-0 -translate-x-10'
            }`}
          >
            <div className="space-y-4">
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
                  <div className="relative">
                    <h3
                      className={`font-bold text-lg ${
                        activeService === service.id
                          ? 'text-accent-foreground'
                          : 'text-card-foreground group-hover:text-accent'
                      }`}
                    >
                      {service.title}
                    </h3>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div
            className={`lg:col-span-2 transition-all duration-1000 delay-500 ${
              isVisible
                ? 'opacity-100 translate-x-0'
                : 'opacity-0 translate-x-10'
            }`}
          >
            <div className="bg-card/50 backdrop-blur-sm rounded-3xl p-8 border border-border transition-all hover:border-accent/30">
              <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-foreground to-accent bg-clip-text text-transparent">
                {activeServiceData.title}
              </h3>
              <p className="text-muted-foreground mb-8 leading-[1.8]">
                {activeServiceData.description}
              </p>
              <ul className="grid sm:grid-cols-2 gap-4">
                {activeServiceData.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-center space-x-3 p-3 rounded-xl hover:bg-accent/5 transition"
                  >
                    <div className="w-3 h-3 bg-accent rounded-full" />
                    <span className="text-sm font-medium">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
