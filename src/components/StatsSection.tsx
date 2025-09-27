import React, { useEffect, useState, useRef } from 'react';

interface CounterProps {
  end: number;
  suffix?: string;
  duration?: number;
  title: string;
  description: string;
}

const Counter: React.FC<CounterProps> = ({ end, suffix = '', duration = 2000, title, description }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const countRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (countRef.current) {
      observer.observe(countRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    const startValue = 0;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentCount = Math.floor(startValue + (end - startValue) * easeOutQuart);
      
      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible, end, duration]);

  return (
    <div 
      ref={countRef}
      className="bg-white rounded-lg p-4 sm:p-6 shadow-sm"
    >
      <div className="flex items-center mb-2">
        <span className="text-3xl sm:text-4xl md:text-5xl font-bold text-black">
          {count}
        </span>
        <span className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#F15533] ml-1 sm:ml-2">
          {suffix}
        </span>
      </div>
      <h3 className="text-base sm:text-lg font-medium mb-1">{title}</h3>
      <p className="text-gray-600 text-xs sm:text-sm">{description}</p>
    </div>
  );
};

const StatsSection = () => {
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

  return (
    <section ref={sectionRef} className="py-16 sm:py-20 px-4 sm:px-6 bg-white">
      <div className="container mx-auto">
        <div className="max-w-5xl mx-auto mb-12 sm:mb-16 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6 sm:mb-8 leading-tight px-2 sm:px-0">
            <span className="text-[#F15533]">Building</span> brands, 
            <span className="text-[#F15533]"> boosting</span> businesses,<br />
            and <span className="text-[#F15533]">redefining</span> possibilities. Let's<br />
            grow your brand together.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          <Counter
            end={20}
            suffix="+"
            title="Projects Delivered"
            description="We've successfully completed over 38 projects—and we're just getting started!"
          />
          <Counter
            end={70}
            suffix="%"
            title="Business Growth"
            description="Our strategies have helped clients achieve up to 70% revenue growth in just one year!"
          />
          <Counter
            end={15}
            suffix="+"
            title="Happy Clients"
            description="More than 15 satisfied clients trust us to bring their ideas to life."
          />
        </div>
      </div>
    </section>
  );
};

export default StatsSection;