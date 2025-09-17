import React, { useEffect, useState, useRef } from 'react';

interface ProcessStepProps {
  number: number;
  title: string;
  description: string;
  delay?: number;
}

const ProcessStep: React.FC<ProcessStepProps> = ({ number, title, description, delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const stepRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
        }
      },
      { threshold: 0.3 }
    );

    if (stepRef.current) {
      observer.observe(stepRef.current);
    }

    return () => observer.disconnect();
  }, [delay]);

  return (
    <div 
      ref={stepRef}
      className={`text-center transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="relative mb-6">
        <div className="w-20 h-20 bg-gradient-to-r from-brand-orange to-brand-yellow rounded-full flex items-center justify-center mx-auto glow-effect">
          <span className="text-2xl font-bold text-black">{number}</span>
        </div>
      </div>
      <h3 className="text-2xl font-bold mb-4">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
};

const ProcessSection = () => {
  return (
    <section className="py-20 px-6" id="process">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <p className="text-accent font-semibold mb-4">Process</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            How we make magic happen
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our proven process ensures every project delivers exceptional results
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-12">
          <ProcessStep
            number={1}
            title="Discovery"
            description="We dive deep into understanding your business, goals, and target audience to create the perfect strategy."
            delay={0}
          />
          
          <ProcessStep
            number={2}
            title="Strategy"
            description="Based on our findings, we craft a comprehensive plan that aligns with your objectives and market needs."
            delay={200}
          />
          
          <ProcessStep
            number={3}
            title="Design & Develop"
            description="Our team brings your vision to life with stunning designs and powerful functionality that delivers results."
            delay={400}
          />
          
          <ProcessStep
            number={4}
            title="Launch & Optimize"
            description="We launch your project and continuously optimize performance to ensure maximum impact and growth."
            delay={600}
          />
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;