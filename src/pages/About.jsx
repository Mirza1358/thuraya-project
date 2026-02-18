import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const About = () => {
    return (
        <div className="min-h-screen bg-[#0B0E14] text-white pt-20">
            <Navbar />
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <h1 className="text-4xl font-bold mb-8 text-[#D4AF37]">About Thuraya</h1>

                <div className="prose prose-invert prose-lg">
                    <p className="mb-6">
                        Thuraya Telecommunications Company is the mobile satellite services subsidiary of the UAE-based Al Yah Satellite Communications Company (Yahsat). We are a leading provider of MSS (Mobile Satellite Services), offering innovative communications solutions to a variety of sectors including energy, government, broadcast media, maritime, military, aerospace, and humanitarian NGO.
                    </p>

                    <p className="mb-6">
                        Our superior network enables clear communications and uninterrupted coverage across two-thirds of the globe by satellite and across the whole planet through our unique GSM roaming capabilities.
                    </p>

                    <h3 className="text-2xl font-bold mt-10 mb-4 text-[#D4AF37]">Our Mission</h3>
                    <p className="mb-6">
                        To save and improve lives by developing and delivering the most innovative, reliable, and affordable satellite communication solutions.
                    </p>

                    <div className="my-10 p-6 bg-[#11161F] rounded-lg border-l-4 border-[#D4AF37]">
                        <p className="italic text-gray-300">
                            "We believe in a world where everyone is within reach, no matter where they are."
                        </p>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default About;
