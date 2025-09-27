import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  const scrollToService = () => {
    const element = document.getElementById('services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Modern background with animated elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-surface-dark to-surface-darker z-0" />

      {/* Futuristic 3D-style background elements (visible) */}
      <div className="absolute inset-0 pointer-events-none z-[2] overflow-hidden">
        {/* Glowing Orb */}
        <div
          className="absolute -left-4 sm:-left-6 top-10 w-48 sm:w-64 md:w-96 h-48 sm:h-64 md:h-96 rounded-full blur-xl opacity-40 sm:opacity-60 mix-blend-screen animate-float"
          style={{
            background:
              'radial-gradient(closest-side, rgba(241,85,51,0.75), rgba(241,85,51,0.35), rgba(241,85,51,0) 70%)',
            filter: 'drop-shadow(0 0 30px rgba(241,85,51,0.45))'
          }}
          aria-hidden
        />

        {/* Holographic Torus Ring */}
        <div
          className="absolute -right-4 sm:-right-10 bottom-16 w-64 sm:w-80 md:w-[28rem] h-64 sm:h-80 md:h-[28rem] rounded-full opacity-50 sm:opacity-70 animate-float"
          style={{
            background:
              'conic-gradient(from 0deg, rgba(255,255,255,0.08), rgba(255,255,255,0.18), rgba(255,255,255,0.08))',
            boxShadow:
              '0 0 40px rgba(255,255,255,0.08), inset 0 0 60px rgba(255,255,255,0.06)',
            transform: 'perspective(1000px) rotateX(70deg) rotateZ(-8deg)'
          }}
          aria-hidden
        />

        {/* Light Beam */}
        <div
          className="absolute left-1/2 -translate-x-1/2 top-8 w-[2px] sm:w-[3px] h-48 sm:h-64 md:h-96 opacity-40 sm:opacity-60 animate-float"
          style={{
            background:
              'linear-gradient(to bottom, rgba(255,255,255,0), rgba(255,255,255,0.6), rgba(255,255,255,0))',
            filter: 'blur(1px)',
            transform: 'skewX(-8deg)'
          }}
          aria-hidden
        />

        {/* Star Particles */}
        <div
          className="absolute inset-0 opacity-20 sm:opacity-40"
          style={{
            backgroundImage:
              'radial-gradient(rgba(255,255,255,0.35) 1px, transparent 1px)',
            backgroundSize: '16px 16px',
            backgroundPosition: '0 0, 8px 8px'
          }}
          aria-hidden
        />
      </div>
      
      {/* Animated background patterns (subtle, behind 3D) */}
      <div className="absolute inset-0 opacity-20 z-[1]">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-yellow/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-accent/5 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '4s' }} />
      </div>
      
      {/* Grid pattern overlay disabled to avoid visible texture/grain */}
      <div className="hidden" />
      
      {/* Content */}
      <div className="w-full px-4 sm:px-6 relative z-10 py-8 sm:py-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 
            className={`font-display text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold leading-[1.1] sm:leading-[1.2] tracking-tighter mb-6 sm:mb-8 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <span className="inline-block pb-1 bg-gradient-to-r from-foreground via-foreground to-accent bg-clip-text text-transparent">
              Crafting digital experiences
            </span>
            <br />
            <span className="inline-block pb-1 bg-gradient-to-r from-foreground via-foreground to-accent bg-clip-text text-transparent">
              that don't just look
            </span>
            <br />
            <span className="inline-block pb-1 bg-gradient-to-r from-foreground via-accent to-brand-yellow bg-clip-text text-transparent">
              good they <span className="lightning-text">⚡</span>work
            </span>
          </h1>
          
          <p 
            className={`font-sans text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground leading-[1.6] sm:leading-[1.8] tracking-wide mb-8 sm:mb-10 max-w-3xl mx-auto px-2 sm:px-0 transition-all duration-1000 delay-300 ${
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
                className="relative bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl border-0"
                onClick={scrollToService}
              >
                Get Started
                <svg className="w-4 h-4 sm:w-5 sm:h-5 ml-2 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Button>
            </div>
          </div>
          
          {/* Rating */}
          <div 
            className={`flex flex-col sm:flex-row items-center justify-center mt-6 sm:mt-8 space-y-2 sm:space-y-0 sm:space-x-2 transition-all duration-1000 delay-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="flex space-x-1">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-accent text-lg sm:text-xl">★</span>
              ))}
            </div>
            <span className="text-muted-foreground text-sm sm:text-base">Over 10+ Five Star Reviews</span>
          </div>
        </div>
      </div>
      
      {/* Neon Perspective Grid at bottom */}
      <div
        className="absolute bottom-[-120px] left-1/2 -translate-x-1/2 w-[140%] h-[360px] opacity-35 pointer-events-none z-[1]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          transform: 'perspective(1000px) rotateX(65deg)'
        }}
        aria-hidden
      />
    </section>
  );
};

export default Hero;