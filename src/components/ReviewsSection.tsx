import React, { useEffect, useState, useRef } from 'react';

interface ReviewProps {
  name: string;
  company: string;
  rating: number;
  review: string;
  avatar: string;
  delay?: number;
}

const Review: React.FC<ReviewProps> = ({ name, company, rating, review, avatar, delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const reviewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
        }
      },
      { threshold: 0.3 }
    );

    if (reviewRef.current) {
      observer.observe(reviewRef.current);
    }

    return () => observer.disconnect();
  }, [delay]);

  return (
    <div 
      ref={reviewRef}
      className={`group relative overflow-hidden rounded-3xl bg-card/50 backdrop-blur-sm border border-border transition-all duration-700 hover:scale-105 ${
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
        {/* Rating stars with animation */}
        <div className="flex space-x-1 mb-4 sm:mb-6">
          {[...Array(rating)].map((_, i) => (
            <span 
              key={i} 
              className={`text-accent text-lg sm:text-xl transition-all duration-300 ${
                isHovered ? 'scale-125' : 'scale-100'
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              ★
            </span>
          ))}
        </div>
        
        {/* Review text */}
        <p className="text-muted-foreground mb-6 sm:mb-8 leading-relaxed text-sm sm:text-base md:text-lg group-hover:text-foreground/80 transition-colors duration-300">
          "{review}"
        </p>
        
        {/* Client info */}
        <div className="flex items-center space-x-3 sm:space-x-4">
          <div className="relative">
            <img 
              src={avatar} 
              alt={name}
              className="w-12 h-12 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-accent/20 group-hover:border-accent/40 transition-all duration-300"
            />
            {/* Floating accent dot */}
            <div className={`absolute -top-1 -right-1 w-3 h-3 sm:w-4 sm:h-4 bg-accent rounded-full transition-all duration-500 ${
              isHovered ? 'scale-150 opacity-100' : 'scale-0 opacity-0'
            }`} />
          </div>
          <div>
            <h4 className="font-bold text-base sm:text-lg group-hover:text-accent transition-colors duration-300">
              {name}
            </h4>
            <p className="text-xs sm:text-sm text-muted-foreground group-hover:text-foreground/60 transition-colors duration-300">
              {company}
            </p>
          </div>
        </div>
        
        {/* Quote icon */}
        <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
          <svg className="w-8 h-8 text-accent" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z"/>
          </svg>
        </div>
      </div>
    </div>
  );
};

const ReviewsSection = () => {
  return (
    <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 relative overflow-hidden" id="reviews">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-surface-dark via-background to-surface-dark" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-brand-yellow/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto relative z-10">
        {/* Modern section header */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-4 sm:mb-6">
            <span className="text-accent font-semibold text-sm">Client Reviews</span>
          </div>
          <h2 className="text-3xl p-2 md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground via-foreground to-accent bg-clip-text text-transparent">
            What our clients say about us
          </h2>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed px-2 sm:px-0">
            Don't just take our word for it - hear from the businesses we've helped transform 
            and the success stories they've achieved with our partnership.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-6 sm:gap-8 max-w-4xl mx-auto">
          <div className="w-full sm:w-1/2 max-w-md">
            <Review
              name="Keerthy Vinu"
              company="Edge Opticals"
              rating={5}
              review="We recently received an AI video from ZtackX, and it turned out absolutely superb. The quality and creativity were beyond our expectations. Truly impressed with their work."
              avatar="edgeopticalslogo.jpg"
              delay={0}
            />
          </div>
          
          <div className="w-full sm:w-1/2 max-w-md">
            <Review
              name="Rahul S"
              company="Taxpaie Business Consulting"
              rating={5}
              review="We recently collaborated for our website development and designing, and the results were outstanding. The website is not only visually appealing but also highly user-friendly and responsive. The team delivered a professional and creative website that exceeded our expectations. Highly recommended for anyone looking for quality web solutions."
              avatar="taxpaielogo.png"
              delay={200}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;