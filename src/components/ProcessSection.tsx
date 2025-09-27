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

  // Determine if this is the first step (black background) or other steps (light background)
  const isFirstStep = number === 1;
  
  return (
    <div 
      ref={stepRef}
      className={`transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className={`h-full rounded-2xl sm:rounded-3xl ${isFirstStep ? 'bg-black text-white' : 'bg-gray-100 text-black'} p-4 sm:p-6 md:p-8`}>
        <div className="flex flex-col h-full">
          <div className="mb-4 sm:mb-6">
            <span className={`text-[60px] sm:text-[80px] md:text-[100px] lg:text-[120px] font-bold leading-none ${isFirstStep ? 'text-white' : 'text-accent'}`}>
              {number}
            </span>
          </div>
          
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-3 sm:mb-4">
            {title}
          </h3>
          
          <p className={`leading-relaxed text-sm sm:text-base ${isFirstStep ? 'text-gray-300' : 'text-gray-700'}`}>
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};

const ProcessSection = () => {
  return (
    <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 relative overflow-hidden" id="process">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-surface-dark/50 to-background" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-yellow/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto relative z-10">
        {/* Modern section header */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-4 sm:mb-6">
            <span className="text-accent font-semibold text-sm">Our Work Process</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 leading-[1.2] px-2 sm:px-0">
            From idea to impact—<br />
            our process makes it easy,<br />
            exciting, and effective!
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-3xl mx-auto leading-[1.6] sm:leading-[1.8] px-2 sm:px-0">
            Our proven process ensures every project delivers exceptional results 
            through strategic planning, creative execution, and continuous optimization.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <ProcessStep
            number={1}
            title="Discover & Strategize"
            description="We dive deep into understanding your brand, goals, and audience. Through collaborative discussions and research, we craft a clear roadmap tailored to your needs."
            delay={0}
          />
          
          <ProcessStep
            number={2}
            title="Design"
            description="Our creative team develops visually stunning designs that align with your brand identity and business objectives."
            delay={200}
          />
          
          <ProcessStep
            number={3}
            title="Develop"
            description="We build robust, scalable solutions using cutting-edge technologies that bring your vision to life."
            delay={400}
          />
          
          <ProcessStep
            number={4}
            title="Deploy"
            description="We launch your project with precision, ensuring everything works flawlessly and meets the highest standards of quality."
            delay={600}
          />
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;