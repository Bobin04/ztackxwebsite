import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Modern background with animated elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-surface-dark to-surface-darker" />
      
      {/* Animated background patterns */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-yellow/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-accent/5 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '4s' }} />
      </div>
      
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />
      
      {/* Content */}
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 
            className={`font-display text-4xl md:text-6xl font-bold leading-[1.2] md:leading-[1.2] tracking-tighter mb-8 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <span className="inline-block bg-gradient-to-r from-foreground via-foreground to-accent bg-clip-text text-transparent">
              Crafting digital experiences
            </span>
            <br />
            <span className="inline-block bg-gradient-to-r from-foreground via-foreground to-accent bg-clip-text text-transparent">
              that don't just look
            </span>
            <br />
            <span className="inline-block bg-gradient-to-r from-foreground via-accent to-brand-yellow bg-clip-text text-transparent">
              good they <span className="lightning-text">⚡</span>work
            </span>
          </h1>
          
          <p 
            className={`font-sans text-lg md:text-xl text-muted-foreground leading-[1.8] tracking-wide mb-10 max-w-3xl mx-auto transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            We don't just deliver services — we deliver revolutions in design and strategy. 
            Our work brings bold ideas to life through standout design, smart tech, and a deep sense of what truly connects with people
          </p>
          
          <div 
            className={`transition-all duration-1000 delay-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-gradient-to-r from-accent to-brand-yellow rounded-xl blur-lg opacity-75 animate-pulse" />
              <Button 
                size="lg" 
                className="relative bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-4 text-lg rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl border-0"
              >
                Get Started
                <svg className="w-5 h-5 ml-2 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Button>
            </div>
          </div>
          
          {/* Rating */}
          <div 
            className={`flex items-center justify-center mt-8 space-x-2 transition-all duration-1000 delay-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="flex space-x-1">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-accent text-xl">★</span>
              ))}
            </div>
            <span className="text-muted-foreground">Over 200+ Five Star Reviews</span>
          </div>
        </div>
      </div>
      
      {/* Floating elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-accent/20 rounded-full blur-xl animate-float" />
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-brand-yellow/20 rounded-full blur-xl animate-float" style={{ animationDelay: '2s' }} />
    </section>
  );
};

export default Hero;