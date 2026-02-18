import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Satellite, Phone, Globe, ChevronDown, User, Search } from 'lucide-react';

const Navbar = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Products', path: '/products' },
    { name: 'Solutions', path: '/solutions' },
    { name: 'Support', path: '/support' },
    { name: 'About Us', path: '/about' },
  ];

  const productCategories = [
    "Land Voice", "Land Data", "Marine", "Aero", "M2M", "Legacy", "Certified"
  ];

  const handleMouseEnter = (name) => {
    setActiveDropdown(name);
  };

  const handleMouseLeave = () => {
    setActiveDropdown(null);
  };

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#0B0E14]/95 backdrop-blur-md shadow-lg py-2' : 'bg-transparent py-4'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="relative">
              <Satellite className="h-8 w-8 text-[#D4AF37] group-hover:rotate-12 transition-transform duration-500" />
              <div className="absolute inset-0 bg-[#D4AF37] blur-lg opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
            </div>
            <span className="text-2xl font-bold text-white tracking-wider">
              THURAYA<span className="text-[#D4AF37]">.</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <div
                key={link.name}
                className="relative group h-16 flex items-center"
                onMouseEnter={() => handleMouseEnter(link.name)}
                onMouseLeave={handleMouseLeave}
              >
                <Link
                  to={link.path}
                  className="text-gray-300 hover:text-white transition-colors duration-300 text-sm font-medium tracking-wide flex items-center"
                >
                  {link.name}
                  {['Products', 'Solutions'].includes(link.name) && (
                    <ChevronDown className={`ml-1 h-3 w-3 transition-transform duration-300 ${activeDropdown === link.name ? 'rotate-180' : ''}`} />
                  )}
                </Link>
                <div className="absolute bottom-4 left-0 w-0 h-0.5 bg-[#D4AF37] group-hover:w-full transition-all duration-300"></div>

                {/* Dropdown Menu for Products */}
                {link.name === 'Products' && activeDropdown === 'Products' && (
                  <div className="absolute top-14 left-0 w-64 bg-[#0B0E14] border border-gray-800 shadow-xl rounded-md overflow-hidden animate-fade-in-up">
                    <div className="py-2">
                      {productCategories.map((category) => (
                        <Link
                          key={category}
                          to={`/products#${category.replace(/\s+/g, '-').toLowerCase()}`}
                          className="block px-4 py-3 text-sm text-gray-400 hover:bg-[#D4AF37] hover:text-[#0B0E14] transition-colors border-b border-gray-800 last:border-0"
                        >
                          {category}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right Icons */}
          <div className="hidden md:flex items-center space-x-6">
            <button className="text-gray-300 hover:text-white transition-colors">
              <Search className="h-5 w-5" />
            </button>
            <button className="text-gray-300 hover:text-white transition-colors">
              <User className="h-5 w-5" />
            </button>
            <button className="bg-gradient-to-r from-[#D4AF37] to-[#B4941F] text-[#0B0E14] px-5 py-2 rounded-full font-semibold text-sm hover:shadow-[0_0_15px_rgba(212,175,55,0.5)] transition-all duration-300 transform hover:scale-105">
              My Thuraya
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#0B0E14] border-t border-gray-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <div key={link.name}>
                <Link
                  to={link.path}
                  className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium hover:bg-white/5 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
                {/* Mobile Submenu for Products */}
                {link.name === 'Products' && (
                  <div className="pl-6 space-y-1">
                    {productCategories.map(cat => (
                      <Link
                        key={cat}
                        to={`/products#${cat.replace(/\s+/g, '-').toLowerCase()}`}
                        className="block px-3 py-2 text-sm text-gray-500 hover:text-[#D4AF37]"
                        onClick={() => setIsOpen(false)}
                      >
                        {cat}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-4 border-t border-gray-800 flex justify-around">
              <button className="text-gray-300 hover:text-white p-2">
                <Search className="h-5 w-5" />
              </button>
              <button className="text-gray-300 hover:text-white p-2">
                <User className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
