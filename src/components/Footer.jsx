import React from "react";
import { FaInstagram, FaYoutube, FaTwitter, FaTiktok, FaFacebookF, FaStar, FaPhone, FaCar, FaChevronUp } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#1D2228] text-white relative">

      {/* ==== SOCIAL ICONS RIGHT SIDE ==== */}
      <div className="hidden lg:flex flex-col gap-4 fixed right-6 top-1/3 z-50">

        <div className="w-12 h-12 bg-[#2A2F36] rounded-full flex items-center justify-center cursor-pointer hover:bg-[#363B42]">
          <FaInstagram size={20} />
        </div>

        <div className="w-12 h-12 bg-[#2A2F36] rounded-full flex items-center justify-center cursor-pointer hover:bg-[#363B42]">
          <FaYoutube size={20} />
        </div>

        <div className="w-12 h-12 bg-[#2A2F36] rounded-full flex items-center justify-center cursor-pointer hover:bg-[#363B42]">
          <FaTwitter size={20} />
        </div>

        <div className="w-12 h-12 bg-[#2A2F36] rounded-full flex items-center justify-center cursor-pointer hover:bg-[#363B42]">
          <FaTiktok size={20} />
        </div>

        <div className="w-12 h-12 bg-[#2A2F36] rounded-full flex items-center justify-center cursor-pointer hover:bg-[#363B42]">
          <FaFacebookF size={20} />
        </div>

        <div className="w-12 h-12 bg-[#2A2F36] rounded-full flex items-center justify-center cursor-pointer hover:bg-[#363B42]">
          <FaStar size={20} />
        </div>

        <div className="w-12 h-12 bg-[#2A2F36] rounded-full flex items-center justify-center cursor-pointer hover:bg-[#363B42]">
          <FaPhone size={20} />
        </div>

        <div className="w-12 h-12 bg-[#2A2F36] rounded-full flex items-center justify-center cursor-pointer hover:bg-[#363B42]">
          <FaCar size={20} />
        </div>

        <div className="w-12 h-12 bg-[#2A2F36] rounded-full flex items-center justify-center cursor-pointer hover:bg-[#363B42]">
          <FaChevronUp size={20} />
        </div>
      </div>

      
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-12">

        {/* MODELS */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Models</h3>
          <div className="w-8 h-2px bg-red-600 mb-4"></div>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li>BJ30</li>
            <li>BJ40 PLUS</li>
            <li>BJ40 SE</li>
            <li>BJ80</li>
            <li>BJ60</li>
            <li>F40</li>
            <li>X35</li>
            <li>X55 II</li>
            <li>ALL NEW X7</li>
            <li>U5 PLUS</li>
            <li>EU5</li>
          </ul>
        </div>

        {/* INNOVATION */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Innovation</h3>
          <div className="w-8 h-2px bg-red-600 mb-4"></div>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li>Capital Beauty</li>
            <li>Concept Car</li>
            <li>Off Road</li>
            <li>Power</li>
          </ul>
        </div>

        {/* ABOUT */}
        <div>
          <h3 className="text-lg font-semibold mb-2">About</h3>
          <div className="w-8 h-2px bg-red-600 mb-4"></div>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li>About Us</li>
            <li>History</li>
            <li>ESG</li>
            <li>After-sales Service</li>
          </ul>
        </div>

        {/* NEWSROOM */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Newsroom</h3>
          <div className="w-8 h-2px bg-red-600 mb-4"></div>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li>News Release</li>
            <li>Subscribe</li>
            <li>Media Contact</li>
          </ul>
        </div>

        {/* CONNECT */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Connect</h3>
          <div className="w-8 h-2px bg-red-600 mb-4"></div>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li>Contact Us</li>
            <li>Join Us</li>
            <li>Distributor Center</li>
            <li>Download Center</li>
          </ul>
        </div>
      </div>

      {/* ==== BOTTOM SECTION ==== */}
      <div className="border-t border-gray-700 py-6 text-center text-gray-400 text-sm">

        <p>Copyright©2023 Beijing Automotive Group Co., Ltd.</p>
        <p>京ICP备19052818号  京公网安备 11011302005196号</p>

        

        <div className="flex justify-center gap-6 text-gray-300 text-sm">
          <p className="cursor-pointer hover:text-white">Privacy Statement</p>
          <p className="cursor-pointer hover:text-white">Cookie Settings</p>
          <p className="cursor-pointer hover:text-white">
            More BAIC Websites ▼
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
