import React, { useEffect, useState } from 'react';

interface ImageCardProps {
  image: string;
  title: string;
  subtitle: string;
  delay?: number;
}

const ImageCard: React.FC<ImageCardProps> = ({ image, title, subtitle, delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div 
      className={`relative group overflow-hidden rounded-2xl sm:rounded-3xl card-hover transition-all duration-700 aspect-[3/4] sm:aspect-[4/3] ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img 
        src={image} 
        alt={title}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
      />
      
      {/* Modern gradient overlay with animation */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/70 to-black/20 group-hover:from-black/80 group-hover:via-black/40 transition-all duration-500" />
      
      {/* Animated border effect */}
      <div className="absolute inset-0 rounded-2xl sm:rounded-3xl border-2 border-transparent group-hover:border-accent/30 transition-all duration-500" />
      
      {/* Floating accent dot */}
      <div className={`bg-accent transition-all duration-500 ${
        isHovered ? 'scale-150 opacity-100' : 'scale-0 opacity-0'
      }`} />
      
      {/* Content with modern styling */}
      <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-5 lg:p-6">
        <div className="transform transition-all duration-500 group-hover:translate-y-[-8px]">
          <h3 className="text-base sm:text-xl md:text-2xl lg:text-3xl font-bold text-white mb-2 sm:mb-3 leading-tight group-hover:text-accent transition-colors duration-300 line-clamp-2">
            {title}
          </h3>
          <p className="text-gray-200 text-xs sm:text-sm lg:text-base leading-relaxed opacity-90 group-hover:opacity-100 transition-opacity duration-300 line-clamp-3 sm:line-clamp-none">
            {subtitle}
          </p>
          
          {/* Modern CTA indicator */}
          {/* <div className="mt-4 flex items-center text-accent font-semibold text-sm opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
            <span>Explore Service</span>
            <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div> */}
        </div>
      </div>
      
      {/* Shine effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
    </div>
  );
};

const ImageGallery = () => {
  return (
    <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-surface-dark/50 to-background" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-yellow/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto relative z-10">
        {/* Modern section header */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-4 sm:mb-6">
            <span className="text-accent font-semibold text-sm">Our Expertise</span>
          </div>
          <h2 className="text-3xl px-1 py-1 md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground via-foreground to-accent bg-clip-text text-transparent">
            Crafting Digital Excellence
          </h2>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed px-2 sm:px-0">
            We transform ideas into powerful digital experiences that drive results, 
            engage audiences, and elevate your brand to new heights.
          </p>
        </div>
        {/* First row - Large cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-6 sm:mb-8">
          <ImageCard
            image="/digital stratergy.jpg"
            title="Strategic Digital Excellence"
            subtitle="We craft digital experiences that transform businesses and captivate audiences through innovative design and cutting-edge technology."
            delay={0}
          />
          <ImageCard
            image="/digital solution.jpg"
            title="End-to-End Digital Solutions"
            subtitle="We deliver comprehensive digital strategies that drive growth, enhance brand presence, and maximize your market potential."
            delay={200}
          />
        </div>

        {/* Second row - Three columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <ImageCard
            image="/web.jpg"
            title="Premium Web Development"
            subtitle="Custom websites and applications built with modern technologies, optimized for performance and designed for conversion."
            delay={400}
          />
          <ImageCard
            image="/app.jpg"
            title="Mobile-First Applications"
            subtitle="Native and cross-platform mobile solutions that deliver exceptional user experiences across all devices and platforms."
            delay={600}
          />
          <ImageCard
            image="/marketing.jpg"
            title="Data-Driven Marketing"
            subtitle="Advanced digital marketing strategies powered by analytics and insights to accelerate your business growth and ROI."
            delay={800}
          />
        </div>
      </div>
    </section>
  );
};

export default ImageGallery;