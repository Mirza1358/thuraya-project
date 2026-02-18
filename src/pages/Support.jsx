import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Mail, Phone, FileText, Download } from 'lucide-react';

const Support = () => {
    return (
        <div className="min-h-screen bg-[#0B0E14] text-white pt-20">
            <Navbar />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <h1 className="text-4xl font-bold mb-12 text-center text-[#D4AF37]">Support Center</h1>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Section */}
                    <div>
                        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                            <Mail className="text-[#D4AF37]" /> Contact Us
                        </h2>
                        <form className="space-y-4 bg-[#11161F] p-8 rounded-lg border border-gray-800">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-1">Name</label>
                                    <input type="text" className="w-full bg-[#0B0E14] border border-gray-700 rounded p-2 focus:border-[#D4AF37] outline-none transition-colors" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-1">Email</label>
                                    <input type="email" className="w-full bg-[#0B0E14] border border-gray-700 rounded p-2 focus:border-[#D4AF37] outline-none transition-colors" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Subject</label>
                                <input type="text" className="w-full bg-[#0B0E14] border border-gray-700 rounded p-2 focus:border-[#D4AF37] outline-none transition-colors" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Message</label>
                                <textarea rows="4" className="w-full bg-[#0B0E14] border border-gray-700 rounded p-2 focus:border-[#D4AF37] outline-none transition-colors"></textarea>
                            </div>
                            <button className="w-full bg-[#D4AF37] text-[#0B0E14] font-bold py-3 rounded hover:bg-[#B4941F] transition-colors">
                                Send Message
                            </button>
                        </form>
                    </div>

                    {/* Resources Section */}
                    <div className="space-y-8">
                        <div>
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                                <Download className="text-[#D4AF37]" /> Downloads
                            </h2>
                            <div className="space-y-4">
                                {['Thuraya XT-PRO User Manual', 'Thuraya X5-Touch Brochure', 'Coverage Map High-Res'].map((item, idx) => (
                                    <div key={idx} className="flex justify-between items-center bg-[#11161F] p-4 rounded hover:bg-[#1A202C] border border-gray-800 transition-colors cursor-pointer group">
                                        <span className="flex items-center gap-3">
                                            <FileText size={18} className="text-gray-500" />
                                            {item}
                                        </span>
                                        <Download size={18} className="text-gray-500 group-hover:text-[#D4AF37]" />
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-[#11161F] p-6 rounded border border-gray-800">
                            <h3 className="text-xl font-bold mb-4">24/7 Customer Care</h3>
                            <p className="text-gray-400 mb-4">Our dedicated support team is available round the clock to assist you.</p>
                            <div className="flex items-center gap-3 text-lg font-mono text-[#D4AF37]">
                                <Phone /> +971 4 448 8888
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Support;
