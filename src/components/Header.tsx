'use client';

import { useState } from 'react';

interface HeaderProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export default function Header({ activeSection, setActiveSection }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white bg-opacity-95 backdrop-blur-sm shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-gradient">
              Bronze Brows & Brazilians
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <button 
              onClick={() => setActiveSection('about')}
              className={`transition-colors duration-200 ${
                activeSection === 'about' 
                  ? 'text-amber-700 font-semibold' 
                  : 'text-gray-700 hover:text-amber-700'
              }`}
            >
              About
            </button>
            <button 
              onClick={() => setActiveSection('services')}
              className={`transition-colors duration-200 ${
                activeSection === 'services' 
                  ? 'text-amber-700 font-semibold' 
                  : 'text-gray-700 hover:text-amber-700'
              }`}
            >
              Services{activeSection === 'services' && ' - Current location'}
            </button>
            <button 
              onClick={() => setActiveSection('location')}
              className={`transition-colors duration-200 ${
                activeSection === 'location' 
                  ? 'text-amber-700 font-semibold' 
                  : 'text-gray-700 hover:text-amber-700'
              }`}
            >
              Location
            </button>
            <button 
              onClick={() => setActiveSection('contact')}
              className={`transition-colors duration-200 ${
                activeSection === 'contact' 
                  ? 'text-amber-700 font-semibold' 
                  : 'text-gray-700 hover:text-amber-700'
              }`}
            >
              Contact
            </button>
            <button className="btn-primary">
              Book Now
            </button>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-amber-700 focus:outline-none focus:text-amber-700"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-100">
              <button 
                onClick={() => {
                  setActiveSection('about');
                  setIsMenuOpen(false);
                }}
                className={`block w-full text-left px-3 py-2 transition-colors duration-200 ${
                  activeSection === 'about' 
                    ? 'text-amber-700 font-semibold' 
                    : 'text-gray-700 hover:text-amber-700'
                }`}
              >
                About
              </button>
              <button 
                onClick={() => {
                  setActiveSection('services');
                  setIsMenuOpen(false);
                }}
                className={`block w-full text-left px-3 py-2 transition-colors duration-200 ${
                  activeSection === 'services' 
                    ? 'text-amber-700 font-semibold' 
                    : 'text-gray-700 hover:text-amber-700'
                }`}
              >
                Services{activeSection === 'services' && ' - Current location'}
              </button>
              <button 
                onClick={() => {
                  setActiveSection('location');
                  setIsMenuOpen(false);
                }}
                className={`block w-full text-left px-3 py-2 transition-colors duration-200 ${
                  activeSection === 'location' 
                    ? 'text-amber-700 font-semibold' 
                    : 'text-gray-700 hover:text-amber-700'
                }`}
              >
                Location
              </button>
              <button 
                onClick={() => {
                  setActiveSection('contact');
                  setIsMenuOpen(false);
                }}
                className={`block w-full text-left px-3 py-2 transition-colors duration-200 ${
                  activeSection === 'contact' 
                    ? 'text-amber-700 font-semibold' 
                    : 'text-gray-700 hover:text-amber-700'
                }`}
              >
                Contact
              </button>
              <div className="px-3 py-2">
                <button className="btn-primary w-full">
                  Book Now
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
