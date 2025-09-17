import React from 'react';
import { Button } from '@/components/ui/button';

const Footer = () => {
  return (
    <footer className="bg-surface-darker py-20 px-6">
      <div className="container mx-auto">
        {/* CTA Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Ready to make your mark?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's create something amazing together. Get in touch and let's discuss how we can help your business grow.
          </p>
          <Button 
            size="lg" 
            className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-3 text-lg glow-effect"
          >
            Start Your Project
          </Button>
        </div>

        {/* Footer Content */}
        <div className="grid md:grid-cols-4 gap-8 pt-16 border-t border-border">
          {/* Logo and Description */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-brand-orange to-brand-yellow rounded-lg flex items-center justify-center">
                <span className="text-black font-bold text-sm">Z</span>
              </div>
              <span className="text-xl font-bold">ztackx</span>
            </div>
            <p className="text-muted-foreground leading-relaxed max-w-md">
              We don't just deliver services — we deliver revolutions in design and strategy. 
              Our work brings bold ideas to life through standout design, smart tech, and a deep sense of what truly connects with people.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#" className="hover:text-accent transition-colors">Web Design</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Digital Marketing</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Branding</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">App Development</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Content Creation</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>hello@ztackx.com</li>
              <li>+1 (555) 123-4567</li>
              <li>123 Business St<br />City, State 12345</li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 mt-8 border-t border-border">
          <p className="text-muted-foreground text-sm">
            © 2024 ZtackX. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-muted-foreground hover:text-accent transition-colors text-sm">
              Privacy Policy
            </a>
            <a href="#" className="text-muted-foreground hover:text-accent transition-colors text-sm">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;