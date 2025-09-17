import React, { useEffect, useState } from 'react';

interface ImageCardProps {
  image: string;
  title: string;
  subtitle: string;
  delay?: number;
}

const ImageCard: React.FC<ImageCardProps> = ({ image, title, subtitle, delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div 
      className={`relative group overflow-hidden rounded-2xl card-hover transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <img 
        src={image} 
        alt={title}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
        <p className="text-gray-300">{subtitle}</p>
      </div>
    </div>
  );
};

const ImageGallery = () => {
  return (
    <section className="py-20 px-6">
      <div className="container mx-auto">
        {/* First row - Large cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <ImageCard
            image="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=600&fit=crop"
            title="Create with passion."
            subtitle="Deliver with purpose."
            delay={0}
          />
          <ImageCard
            image="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop"
            title="Building brands,"
            subtitle="boosting businesses, and redefining possibilities. Let's grow your brand together."
            delay={200}
          />
        </div>

        {/* Second row - Three columns */}
        <div className="grid md:grid-cols-3 gap-8">
          <ImageCard
            image="https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&h=400&fit=crop"
            title="Give your customers"
            subtitle="an experience they deserve"
            delay={400}
          />
          <ImageCard
            image="https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&h=400&fit=crop"
            title="Build mobile apps"
            subtitle="with centric mobile designs"
            delay={600}
          />
          <ImageCard
            image="https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop"
            title="Digital solutions"
            subtitle="that drive real results"
            delay={800}
          />
        </div>
      </div>
    </section>
  );
};

export default ImageGallery;