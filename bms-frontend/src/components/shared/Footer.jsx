import React from "react";
import mainLogo from "../../assets/main-icon-white.png";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#2b2b2b] text-gray-400 text-sm">
      <div className="border-t border-gray-600 w-full" />
            <div className="flex flex-col items-center py-6">
              <img src={mainLogo} alt="BookMyScreen Logo" className="w-28 mb-4" />

            <div className="flex space-x-4 mb-4">
            <FaFacebookF className="w-8 h-8 p-2 rounded-full bg-gray-400 text-white cursor-pointer" />
            <FaTwitter className="w-8 h-8 p-2 rounded-full bg-gray-400 text-white cursor-pointer" />
            <FaInstagram className="w-8 h-8 p-2 rounded-full bg-gray-400 text-white cursor-pointer" />
            </div>

            <p className="text-center text-xs">
            &copy; 2026 BookMyScreen. All rights reserved.
            </p>
            </div>
    </footer>
  );
};
export default Footer;
