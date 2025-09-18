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
      
      <div className="relative p-8">
        {/* Rating stars with animation */}
        <div className="flex space-x-1 mb-6">
          {[...Array(rating)].map((_, i) => (
            <span 
              key={i} 
              className={`text-accent text-xl transition-all duration-300 ${
                isHovered ? 'scale-125' : 'scale-100'
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              ★
            </span>
          ))}
        </div>
        
        {/* Review text */}
        <p className="text-muted-foreground mb-8 leading-relaxed text-lg group-hover:text-foreground/80 transition-colors duration-300">
          "{review}"
        </p>
        
        {/* Client info */}
        <div className="flex items-center space-x-4">
          <div className="relative">
            <img 
              src={avatar} 
              alt={name}
              className="w-16 h-16 rounded-full object-cover border-2 border-accent/20 group-hover:border-accent/40 transition-all duration-300"
            />
            {/* Floating accent dot */}
            <div className={`absolute -top-1 -right-1 w-4 h-4 bg-accent rounded-full transition-all duration-500 ${
              isHovered ? 'scale-150 opacity-100' : 'scale-0 opacity-0'
            }`} />
          </div>
          <div>
            <h4 className="font-bold text-lg group-hover:text-accent transition-colors duration-300">
              {name}
            </h4>
            <p className="text-sm text-muted-foreground group-hover:text-foreground/60 transition-colors duration-300">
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
    <section className="py-24 px-6 relative overflow-hidden" id="reviews">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-surface-dark via-background to-surface-dark" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-brand-yellow/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto relative z-10">
        {/* Modern section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
            <span className="text-accent font-semibold text-sm">Client Reviews</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground via-foreground to-accent bg-clip-text text-transparent">
            What our clients say about us
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Don't just take our word for it - hear from the businesses we've helped transform 
            and the success stories they've achieved with our partnership.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <Review
            name="Sarah Johnson"
            company="TechStart Inc."
            rating={5}
            review="ZtackX transformed our online presence completely. Our website traffic increased by 300% and conversions doubled within 3 months. Their team is incredibly professional and results-driven."
            avatar="https://images.unsplash.com/photo-1494790108755-2616b612b1e5?w=100&h=100&fit=crop&crop=face"
            delay={0}
          />
          
          <Review
            name="Michael Chen"
            company="GrowthCorp"
            rating={5}
            review="The mobile app they developed for us has been a game-changer. User engagement is through the roof, and the design is absolutely stunning. Best investment we've made in years."
            avatar="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
            delay={200}
          />
          
          <Review
            name="Emily Rodriguez"
            company="Fashion Forward"
            rating={5}
            review="From branding to digital marketing, ZtackX handled everything perfectly. Our brand recognition has skyrocketed, and sales have increased by 250%. Absolutely recommend them!"
            avatar="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
            delay={400}
          />
          
          <Review
            name="James Wilson"
            company="Local Biz Solutions"
            rating={5}
            review="Their SEO and digital marketing strategies brought us from page 3 to the top of Google search results. The ROI has been incredible - 400% increase in qualified leads."
            avatar="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
            delay={600}
          />
          
          <Review
            name="Lisa Thompson"
            company="Creative Studio"
            rating={5}
            review="The website they created for us is not just beautiful, it's a lead-generating machine. Our online inquiries have tripled, and clients constantly compliment our professional image."
            avatar="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face"
            delay={800}
          />
          
          <Review
            name="David Park"
            company="E-commerce Plus"
            rating={5}
            review="ZtackX built our e-commerce platform from scratch and implemented marketing strategies that resulted in $500K revenue in the first quarter. They truly understand business growth."
            avatar="https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=100&h=100&fit=crop&crop=face"
            delay={1000}
          />
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;