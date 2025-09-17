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
      className={`text-center transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="flex items-center justify-center mb-4">
        <span className="text-6xl md:text-8xl font-bold counter text-gradient">
          {count}
        </span>
        <span className="text-4xl md:text-6xl font-bold text-accent ml-2">
          {suffix}
        </span>
      </div>
      <h3 className="text-2xl font-bold mb-2">{title}</h3>
      <p className="text-muted-foreground max-w-xs mx-auto">{description}</p>
    </div>
  );
};

const StatsSection = () => {
  return (
    <section className="py-20 px-6 bg-surface-dark">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-3 gap-12">
          <Counter
            end={250}
            suffix="+"
            title="Projects Delivered"
            description="We've successfully completed over 250 projects—and we're just getting started!"
          />
          <Counter
            end={70}
            suffix="%"
            title="Business Growth"
            description="Our strategies have helped clients achieve up to 70% revenue growth in just one year!"
          />
          <Counter
            end={500}
            suffix="+"
            title="Happy Clients"
            description="More than 500 satisfied clients trust us to bring their ideas to life."
          />
        </div>
      </div>
    </section>
  );
};

export default StatsSection;