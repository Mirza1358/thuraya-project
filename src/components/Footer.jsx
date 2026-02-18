import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, Satellite } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-[#050608] border-t border-gray-800 text-gray-400 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand Column */}
                    <div>
                        <Link to="/" className="flex items-center space-x-2 mb-6">
                            <Satellite className="h-8 w-8 text-[#D4AF37]" />
                            <span className="text-2xl font-bold text-white tracking-wider">
                                THURAYA<span className="text-[#D4AF37]">.</span>
                            </span>
                        </Link>
                        <p className="mb-6 text-sm leading-relaxed">
                            Empowering global communication through advanced satellite technology.
                            We connect the unconnected, ensuring safety and productivity in the most remote locations.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-[#D4AF37] transition-colors"><Facebook size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-[#D4AF37] transition-colors"><Twitter size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-[#D4AF37] transition-colors"><Instagram size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-[#D4AF37] transition-colors"><Linkedin size={20} /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-bold text-lg mb-6 relative inline-block">
                            Quick Links
                            <span className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-[#D4AF37]"></span>
                        </h3>
                        <ul className="space-y-3">
                            {['Home', 'Products', 'Solutions', 'Sectors', 'About Us', 'Contact'].map((item) => (
                                <li key={item}>
                                    <Link to={`/${item.toLowerCase().replace(' ', '-')}`} className="hover:text-[#D4AF37] transition-colors text-sm flex items-center">
                                        <span className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full mr-2 opacity-0 hover:opacity-100 transition-opacity"></span>
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-white font-bold text-lg mb-6 relative inline-block">
                            Contact Us
                            <span className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-[#D4AF37]"></span>
                        </h3>
                        <ul className="space-y-4 text-sm">
                            <li className="flex items-start">
                                <MapPin size={18} className="mr-3 text-[#D4AF37] mt-0.5" />
                                <span>Level 29, Dubai Media City,<br />P.O. Box 283333, Dubai, UAE</span>
                            </li>
                            <li className="flex items-center">
                                <Phone size={18} className="mr-3 text-[#D4AF37]" />
                                <span>+971 4 448 8888</span>
                            </li>
                            <li className="flex items-center">
                                <Mail size={18} className="mr-3 text-[#D4AF37]" />
                                <span>customer.care@thuraya.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="text-white font-bold text-lg mb-6 relative inline-block">
                            Newsletter
                            <span className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-[#D4AF37]"></span>
                        </h3>
                        <p className="text-sm mb-4">Subscribe to receive the latest updates and offers.</p>
                        <form className="flex flex-col space-y-3">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="bg-[#1F2937] border border-gray-700 text-white px-4 py-2 rounded focus:outline-none focus:border-[#D4AF37] transition-colors"
                            />
                            <button className="bg-[#D4AF37] text-[#0B0E14] font-bold py-2 rounded hover:bg-[#B4941F] transition-colors">
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
                    <p>&copy; 2024 Thuraya Telecommunications Company. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
                        <a href="#" className="hover:text-white transition-colors">Sitemap</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
