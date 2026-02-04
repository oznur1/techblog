import React from "react";
import { Link } from "react-router-dom";
import { FaGlobeAmericas } from "react-icons/fa";
import { BsTwitter } from "react-icons/bs";
import { TbInfinity } from "react-icons/tb";

const Header = () => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div>
            <Link to="/">
              <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent hover:scale-105 transition-transform cursor-pointer">
                TECHLOG
              </h1>
            </Link>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            <Link 
              to="/" 
              className="text-gray-700 hover:text-purple-600 font-medium transition-colors duration-200"
            >
              Home
            </Link>
            <Link 
              to="/services" 
              className="text-gray-700 hover:text-purple-600 font-medium transition-colors duration-200"
            >
              Services
            </Link>
            <Link 
              to="/about" 
              className="text-gray-700 hover:text-purple-600 font-medium transition-colors duration-200"
            >
              About
            </Link>
            <Link 
              to="/blogs" 
              className="text-gray-700 hover:text-purple-600 font-medium transition-colors duration-200"
            >
              Blogs
            </Link>
            <Link 
              to="/contact" 
              className="text-gray-700 hover:text-purple-600 font-medium transition-colors duration-200"
            >
              Contact
            </Link>
          </nav>

          {/* Social Icons & Login Button - Birlikte gruplandırıldı */}
          <div className="flex items-center gap-10">
            {/* Social Icons */}
            <div className="flex items-center gap-5">
              {React.createElement(TbInfinity as any, { 
                size: 20, 
                className: "text-gray-600 hover:text-purple-600 cursor-pointer transition-colors duration-200" 
              })}
              {React.createElement(FaGlobeAmericas as any, { 
                size: 20, 
                className: "text-gray-600 hover:text-blue-600 cursor-pointer transition-colors duration-200" 
              })}
              {React.createElement(BsTwitter as any, { 
                size: 20, 
                className: "text-gray-600 hover:text-sky-500 cursor-pointer transition-colors duration-200" 
              })}
            </div>

            {/* Login Button */}
            <Link to="/login">
              <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 hover:shadow-lg transform hover:scale-105 transition-all duration-200">
                Login
              </button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;