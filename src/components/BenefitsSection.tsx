import React, { useEffect, useState, useRef } from 'react';

interface BenefitProps {
  icon: string;
  title: string;
  description: string;
  delay?: number;
}

const Benefit: React.FC<BenefitProps> = ({ icon, title, description, delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const benefitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
        }
      },
      { threshold: 0.3 }
    );

    if (benefitRef.current) {
      observer.observe(benefitRef.current);
    }

    return () => observer.disconnect();
  }, [delay]);

  return (
    <div 
      ref={benefitRef}
      className={`group relative overflow-hidden rounded-3xl bg-card/50 backdrop-blur-sm border border-border transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Animated border effect */}
      <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-accent/30 transition-all duration-500" />
      
      {/* Shine effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
      
      <div className="relative p-4 sm:p-6 md:p-8">
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 items-center sm:items-start">
          <div className="flex-shrink-0">
            <div className={`w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-t from-accent to-brand-accent/90 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 ${
              isHovered ? 'shadow-2xl' : 'shadow-lg'
            }`}>
              <img src={icon} alt="" className="w-8 h-8 sm:w-10 sm:h-10" />
            </div>
          </div>
          <div className="flex-1 text-center sm:text-left">
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 sm:mb-3 leading-[1.3] group-hover:text-accent transition-colors duration-300">
              {title}
            </h3>
            <p className="text-muted-foreground leading-[1.6] sm:leading-[1.7] text-sm sm:text-base group-hover:text-foreground/80 transition-colors duration-300">
              {description}
            </p>
            
            {/* Modern CTA indicator */}
            {/* <div className="mt-4 flex items-center text-accent font-semibold text-sm opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
              <span>Learn More</span>
              <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
};

const BenefitsSection = () => {
  return (
    <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-surface-dark/50 to-background" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-brand-yellow/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto relative z-10">
        {/* Modern section header */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-4 sm:mb-6">
            <span className="text-accent font-semibold text-sm">Benefits</span>
          </div>
          <h2 className="text-3xl p-2 md:text-5xl font-bold mb-6 leading-[1.2] bg-gradient-to-r from-foreground via-foreground to-accent bg-clip-text text-transparent">
            See why partnering with us is the smartest move
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-3xl mx-auto leading-[1.6] sm:leading-[1.8] px-2 sm:px-0">
            We deliver exceptional value through innovative solutions, 
            dedicated support, and results that speak for themselves.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-6xl mx-auto">
          <Benefit
            icon="https://img.icons8.com/fluency/48/rocket.png"
            title="Lead Generation on Autopilot"
            description="We take care of generating leads while you focus on doing what you love—running your business!"
            delay={0}
          />
          
          <Benefit
            icon="https://img.icons8.com/fluency/48/clock.png"
            title="24/7 Brand Visibility"
            description="Your brand stays visible 24/7 with our automated marketing strategies."
            delay={200}
          />
          
          <Benefit
            icon="https://img.icons8.com/fluency/48/settings.png"
            title="Tailored Solutions"
            description="Every solution is tailored to fit your unique business needs—no cookie-cutter strategies here!"
            delay={400}
          />
          
          <Benefit
            icon="https://img.icons8.com/fluency/48/money.png"
            title="Big Agency Results, Small Business Price"
            description="Get big agency results without breaking the bank."
            delay={600}
          />
          
          <Benefit
            icon="/idea.png"
            title="Creative Innovation"
            description="Our team comes up with out-of-the-box ideas to make your brand stand out."
            delay={800}
          />
          
          <Benefit
            icon="https://img.icons8.com/fluency/48/target.png"
            title="Focus on Your Business"
            description="We take care of generating leads while you focus on doing what you love—running your business!"
            delay={1000}
          />
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;