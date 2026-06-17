import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Twitter, Instagram, Cpu, Globe } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#050505] border-t border-darkBorder py-16 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* Brand */}
        <div className="space-y-4">
          <Link to="/" className="flex items-center space-x-2">
            <Cpu className="h-6 w-6 text-primaryRed" />
            <span className="font-extrabold text-xl tracking-wider text-white">
              BOT<span className="text-primaryRed">LEAGUE</span>
            </span>
          </Link>
          <p className="text-gray-500 text-sm leading-relaxed">
            India's ultimate robotics arena. Unleashing machine intelligence and engineering marvels. Join the league, build your crew, and conquer the battlefield.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-bold uppercase tracking-wider text-sm mb-6">Quick Links</h4>
          <ul className="space-y-3 text-sm">
            <li>
              <Link to="/" className="text-gray-500 hover:text-white transition-colors duration-200">
                Home Arena
              </Link>
            </li>
            <li>
              <a href="#categories" className="text-gray-500 hover:text-white transition-colors duration-200">
                Categories
              </a>
            </li>
            <li>
              <a href="#disciplines" className="text-gray-500 hover:text-white transition-colors duration-200">
                Competition Disciplines
              </a>
            </li>
            <li>
              <a href="#sponsors" className="text-gray-500 hover:text-white transition-colors duration-200">
                Ecosystem Sponsors
              </a>
            </li>
          </ul>
        </div>

        {/* Portals */}
        <div>
          <h4 className="text-white font-bold uppercase tracking-wider text-sm mb-6">User Portals</h4>
          <ul className="space-y-3 text-sm">
            <li>
              <Link to="/login" className="text-gray-500 hover:text-white transition-colors duration-200">
                Competitor Login
              </Link>
            </li>
            <li>
              <Link to="/register" className="text-gray-500 hover:text-white transition-colors duration-200">
                Join the League
              </Link>
            </li>
            <li>
              <Link to="/contact" className="text-gray-500 hover:text-white transition-colors duration-200">
                Support & Contact
              </Link>
            </li>
            <li>
              <Link to="/dashboard" className="text-gray-500 hover:text-white transition-colors duration-200">
                Crew Dashboard
              </Link>
            </li>
          </ul>
        </div>

        {/* Social & Contact info */}
        <div>
          <h4 className="text-white font-bold uppercase tracking-wider text-sm mb-6">Connect With Us</h4>
          <div className="flex space-x-4 mb-6">
            <a href="#" className="p-2.5 rounded-full bg-darkCard border border-darkBorder hover:border-primaryRed text-gray-400 hover:text-white transition-all duration-300">
              <Twitter className="h-4 w-4" />
            </a>
            <a href="#" className="p-2.5 rounded-full bg-darkCard border border-darkBorder hover:border-primaryRed text-gray-400 hover:text-white transition-all duration-300">
              <Instagram className="h-4 w-4" />
            </a>
            <a href="#" className="p-2.5 rounded-full bg-darkCard border border-darkBorder hover:border-primaryRed text-gray-400 hover:text-white transition-all duration-300">
              <Github className="h-4 w-4" />
            </a>
            <a href="#" className="p-2.5 rounded-full bg-darkCard border border-darkBorder hover:border-primaryRed text-gray-400 hover:text-white transition-all duration-300">
              <Globe className="h-4 w-4" />
            </a>
          </div>
          <p className="text-xs text-gray-600">
            © {new Date().getFullYear()} Botleague India. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
