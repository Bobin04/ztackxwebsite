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
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 py-4">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <img 
              src="/Logo.png" 
              alt="Logo" 
              className="h-8 w-auto object-contain"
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
          <div className="md:hidden">
            <Button 
              variant="ghost" 
              size="sm"
              onClick={toggleMobileMenu}
              className="text-foreground hover:bg-accent/10"
            >
              <svg 
                className={`w-6 h-6 transition-transform duration-300 ${isMobileMenuOpen ? 'rotate-90' : ''}`} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </Button>
          </div>
        </nav>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-md border-b border-border shadow-lg">
            <div className="container mx-auto px-6 py-4">
              <div className="flex flex-col space-y-4">
                <button
                  onClick={() => scrollToSection('home')}
                  className="text-foreground font-medium text-left py-2"
                >
                  Home
                </button>
                <button
                  onClick={() => scrollToSection('services')}
                  className="text-foreground font-medium text-left py-2"
                >
                  Services
                </button>
                <button
                  onClick={() => scrollToSection('process')}
                  className="text-foreground font-medium text-left py-2"
                >
                  Process
                </button>
                <button
                  onClick={() => scrollToSection('reviews')}
                  className="text-foreground font-medium text-left py-2"
                >
                  Reviews
                </button>
                <div className="pt-2 border-t border-border mt-2">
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