import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const sections = ['home', 'services', 'process', 'reviews'];
      const scrollPosition = window.scrollY + 100;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-background/95 backdrop-blur-md border-b border-border' 
          : 'bg-background/80 backdrop-blur-sm'
      }`}
    >
      <div className="w-full px-4 sm:px-6 py-4">
        <nav className="flex items-center justify-between max-w-7xl mx-auto">
          {/* Logo */}
          <div className="flex items-center">
            <img 
              src="/Logo.png" 
              alt="Logo" 
              className="h-6 sm:h-8 w-auto object-contain"
            />
          </div>

          {/* Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('home')}
              className={`text-foreground font-heading font-medium tracking-wide transition-colors hover:text-accent ${activeSection === 'home' ? 'text-accent' : ''}`}
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className={`text-foreground font-heading font-medium tracking-wide transition-colors hover:text-accent ${activeSection === 'services' ? 'text-accent' : ''}`}
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('process')}
              className={`text-foreground font-heading font-medium tracking-wide transition-colors hover:text-accent ${activeSection === 'process' ? 'text-accent' : ''}`}
            >
              Process
            </button>
            <button
              onClick={() => scrollToSection('reviews')}
              className={`text-foreground font-heading font-medium tracking-wide transition-colors hover:text-accent ${activeSection === 'reviews' ? 'text-accent' : ''}`}
            >
              Reviews
            </button>
            <Button 
              onClick={() => scrollToSection('contact')}
              variant="outline" 
              className="border-accent text-accent hover:bg-accent hover:text-accent-foreground font-heading font-medium tracking-wide"
            >
              Contact Us
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={toggleMobileMenu}
              className="p-3 rounded-lg bg-accent text-accent-foreground hover:bg-accent/90 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent/20 shadow-lg"
              aria-label="Toggle mobile menu"
            >
              <svg 
                className={`w-6 h-6 transition-transform duration-300 ${isMobileMenuOpen ? 'rotate-90' : ''}`} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
                strokeWidth={2.5}
              >
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </nav>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-md border-b border-border shadow-lg z-50">
            <div className="w-full px-4 sm:px-6 py-4 max-w-7xl mx-auto">
              <div className="flex flex-col space-y-3">
                <button
                  onClick={() => scrollToSection('home')}
                  className="text-foreground font-medium py-3 text-left hover:text-accent transition-colors"
                >
                  Home
                </button>
                <button
                  onClick={() => scrollToSection('services')}
                  className="text-foreground font-medium py-3 text-left hover:text-accent transition-colors"
                >
                  Services
                </button>
                <button
                  onClick={() => scrollToSection('process')}
                  className="text-foreground font-medium py-3 text-left hover:text-accent transition-colors"
                >
                  Process
                </button>
                <button
                  onClick={() => scrollToSection('reviews')}
                  className="text-foreground font-medium py-3 text-left hover:text-accent transition-colors"
                >
                  Reviews
                </button>
                <div className="pt-3 border-t border-border">
                  <Button 
                    onClick={() => scrollToSection('contact')}
                    variant="outline"
                    className="w-full border-accent text-accent hover:bg-accent hover:text-accent-foreground"
                  >
                    Contact Us
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;