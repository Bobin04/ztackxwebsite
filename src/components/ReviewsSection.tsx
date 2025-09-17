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
      className={`bg-card rounded-2xl p-6 border border-border card-hover transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="flex space-x-1 mb-4">
        {[...Array(rating)].map((_, i) => (
          <span key={i} className="text-accent text-lg">★</span>
        ))}
      </div>
      
      <p className="text-muted-foreground mb-6 leading-relaxed">"{review}"</p>
      
      <div className="flex items-center space-x-3">
        <img 
          src={avatar} 
          alt={name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <h4 className="font-semibold">{name}</h4>
          <p className="text-sm text-muted-foreground">{company}</p>
        </div>
      </div>
    </div>
  );
};

const ReviewsSection = () => {
  return (
    <section className="py-20 px-6 bg-surface-dark" id="reviews">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <p className="text-accent font-semibold mb-4">Reviews</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            What our clients say about us
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Don't just take our word for it - hear from the businesses we've helped transform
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