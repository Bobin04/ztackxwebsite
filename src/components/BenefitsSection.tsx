import React, { useEffect, useState, useRef } from 'react';

interface BenefitProps {
  icon: string;
  title: string;
  description: string;
  delay?: number;
}

const Benefit: React.FC<BenefitProps> = ({ icon, title, description, delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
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
      className={`flex items-start space-x-4 p-6 rounded-2xl bg-card border border-border card-hover transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="flex-shrink-0">
        <div className="w-16 h-16 bg-gradient-to-r from-brand-orange to-brand-yellow rounded-2xl flex items-center justify-center">
          <img src={icon} alt="" className="w-8 h-8" />
        </div>
      </div>
      <div>
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

const BenefitsSection = () => {
  return (
    <section className="py-20 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <p className="text-accent font-semibold mb-4">Benefits</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            See why partnering with us is the smartest move.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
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
            icon="https://img.icons8.com/fluency/48/light-bulb.png"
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