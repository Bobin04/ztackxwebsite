import { Clock8, Mail, MapPinned, Phone } from "lucide-react";
import React from "react";

const Footer = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <div className="bg-black text-white rounded-2xl sm:rounded-3xl mx-3 sm:mx-5 mb-3 sm:mb-5" >
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 items-center justify-between py-10 sm:py-14 md:py-20 max-w-[90%] sm:max-w-[80%] mx-auto">
          <div className="text-center md:text-left flex flex-col gap-2 sm:gap-3">
            <h1 className="text-[40px] sm:text-[60px] md:text-[80px] lg:text-9xl font-bold">
              ztackx<span className="text-[#f15533]">.</span>
            </h1>
            <p className="text-base sm:text-lg font-medium mt-3 sm:mt-5">
              Create. Launch. Grow. Repeat.
            </p>
          </div>

          <div className="flex pt-6 sm:pt-10 flex-row justify-center md:justify-end text-[#ffa587] gap-8 sm:gap-16 md:gap-10 font-medium text-sm sm:text-base">
            <div className="flex flex-col gap-2 sm:gap-3">
              <a className="cursor-pointer hover:text-white transition-colors" onClick={() => scrollToSection("home")}>Home</a>
              <a className="cursor-pointer hover:text-white transition-colors" onClick={() => scrollToSection("services")}>Services</a>
              <a className="cursor-pointer hover:text-white transition-colors" onClick={() => scrollToSection("process")}>Process</a>
              <a className="cursor-pointer hover:text-white transition-colors" onClick={() => scrollToSection("reviews")}>Reviews</a>
            </div>
            <div className="flex flex-col gap-2 sm:gap-3">
  <a 
    href="https://www.linkedin.com/company/ztackx/" 
    target="_blank" 
    rel="noopener noreferrer" 
    className="hover:text-white transition-colors"
  >
    LinkedIn
  </a>
  <a 
    href="https://x.com/ztackxofficial" 
    target="_blank" 
    rel="noopener noreferrer" 
    className="hover:text-white transition-colors"
  >
    X
  </a>
  <a 
    href="https://www.instagram.com/ztackxofficial/" 
    target="_blank" 
    rel="noopener noreferrer" 
    className="hover:text-white transition-colors"
  >
    Instagram
  </a>
  <a 
    href="https://www.youtube.com/" 
    target="_blank" 
    rel="noopener noreferrer" 
    className="hover:text-white transition-colors"
  >
    YouTube
  </a>
</div>
          </div>
        </div>

        <hr className="border-gray-500 mx-6 sm:mx-10 md:mx-28" />

        {/* Middle Section */}
        <div className="px-6 sm:px-10 flex flex-col sm:grid sm:grid-cols-2 md:flex md:flex-row justify-start md:justify-evenly md:text-left gap-6 sm:gap-8 md:gap-10 py-8 sm:py-10">
          <div>
            <div className="flex justify-center sm:justify-start gap-2">
              <Phone className="text-[#f15533] w-4 h-4 sm:w-5 sm:h-5" />
              <p className="font-semibold text-sm sm:text-base text-[#ffa587]">Phone</p>
            </div>
            <p className="text-sm sm:text-base mt-1 text-center sm:text-left">+91 6374499526</p>
          </div>

          <div>
            <div className="flex justify-center sm:justify-start gap-2">
              <Mail className="text-[#f15533] w-4 h-4 sm:w-5 sm:h-5" />
              <p className="font-semibold text-sm sm:text-base text-[#ffa587]">Email</p>
            </div>
            <p className="text-sm sm:text-base mt-1 text-center sm:text-left">info@ztackx.com</p>
          </div>

          <div>
            <div className="flex justify-center sm:justify-start gap-2">
              <MapPinned className="text-[#f15533] w-4 h-4 sm:w-5 sm:h-5" />
              <p className="font-semibold text-sm sm:text-base text-[#ffa587]">Address</p>
            </div>
            <p className="text-sm sm:text-base mt-1 text-center sm:text-left">Tamilnadu & Kerala</p>
          </div>

          <div>
            <div className="flex justify-center sm:justify-start gap-2">
              <Clock8 className="text-[#f15533] w-4 h-4 sm:w-5 sm:h-5" />
              <p className="font-semibold text-sm sm:text-base text-[#ffa587]">Opening Hours</p>
            </div>
            <p className="text-sm sm:text-base mt-1 text-center sm:text-left">Mon to Sat: 9.00am - 8.30pm</p>
            <p className="text-sm sm:text-base text-center sm:text-left">Sun: Closed</p>
          </div>
        </div>

        <hr className="border-gray-500 mx-6 sm:mx-10 md:mx-28" />

        {/* Bottom Section */}
        <div className="text-center py-8 sm:py-14">
          <p className="text-xs sm:text-sm text-gray-500">
            © 2025 All rights reserved.
          </p>
        </div>
      </div>
    </>
  );
};

export default Footer;
