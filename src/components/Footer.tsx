import React from 'react';
import { Button } from '@/components/ui/button';

const Footer = () => {
  return (
    <footer className="bg-[#F15533] py-20 px-6 text-white">
      <div className="container mx-auto">
        {/* CTA Section */}
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-8 tracking-tight text-white">
            Ready to make your mark?
          </h2>
        </div>

        {/* Footer Content */}
        <div className="flex flex-col md:flex-row justify-between items-start">
          {/* Logo and Tagline */}
          <div className="mb-8 md:mb-0">
            <div className="flex items-center mb-4">
              <span className="text-5xl font-display font-bold tracking-tight text-white">ztackx.</span>
            </div>
            <p className="text-white/80 text-sm">Create. Launch. Grow. Repeat.</p>
          </div>

          {/* Contact Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16">
            <div>
              <div className="flex items-center mb-2">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span className="uppercase text-xs font-medium">Phone</span>
              </div>
              <p className="text-white">6374499526</p>
            </div>
            
            <div>
              <div className="flex items-center mb-2">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="uppercase text-xs font-medium">Email</span>
              </div>
              <p className="text-white">info.ztackx@gmail.com</p>
            </div>
            
            <div>
              <div className="flex items-center mb-2">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="uppercase text-xs font-medium">Address</span>
              </div>
              <p className="text-white">Tamilnadu & Kerala</p>
            </div>
            
            <div>
              <div className="flex items-center mb-2">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="uppercase text-xs font-medium">Opening Hours</span>
              </div>
              <p className="text-white">Mon to Sat: 9:00am - 8:30pm</p>
              <p className="text-white">Sun: Closed</p>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="mt-16 flex flex-col md:flex-row justify-between">
          <div className="flex flex-wrap gap-6 mb-8 md:mb-0">
            <a href="#" className="text-white hover:text-white/80 transition-colors">Home</a>
            <a href="#" className="text-white hover:text-white/80 transition-colors">Benefits</a>
            <a href="#" className="text-white hover:text-white/80 transition-colors">Portfolio</a>
            <a href="#" className="text-white hover:text-white/80 transition-colors">About</a>
          </div>
          
          <div className="flex flex-wrap gap-6">
            <a href="#" className="text-white hover:text-white/80 transition-colors">LinkedIn</a>
            <a href="#" className="text-white hover:text-white/80 transition-colors">Twitter</a>
            <a href="#" className="text-white hover:text-white/80 transition-colors">Instagram</a>
            <a href="#" className="text-white hover:text-white/80 transition-colors">YouTube</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;