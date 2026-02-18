import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Solutions = () => {
    const sectors = [
        { title: "Maritime", desc: "Reliable connectivity for fishing, merchant, and leisure vessels.", icon: "⚓" },
        { title: "Energy", desc: "Secure communications for oil, gas, and mining operations.", icon: "⚡" },
        { title: "Government", desc: "Mission-critical solutions for defense and border control.", icon: "🏛️" },
        { title: "Relief & NGO", desc: "Rapid deployment for humanitarian aid and disaster response.", icon: "⛑️" },
        { title: "Enterprise", desc: "Business continuity and remote office connectivity.", icon: "🏢" }
    ];

    return (
        <div className="min-h-screen bg-[#0B0E14] text-white pt-20">
            <Navbar />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <h1 className="text-4xl font-bold mb-6 text-center text-[#D4AF37]">Industry Solutions</h1>
                <p className="text-center text-gray-400 mb-16 max-w-3xl mx-auto">
                    Thuraya provides tailored satellite communications solutions designed to meet the unique challenges of various sectors.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {sectors.map((sector, idx) => (
                        <div key={idx} className="bg-[#11161F] p-8 rounded-lg border border-gray-800 hover:border-[#D4AF37]/50 transition-all hover:bg-[#1A202C]">
                            <div className="text-4xl mb-4">{sector.icon}</div>
                            <h3 className="text-2xl font-bold mb-3 text-white">{sector.title}</h3>
                            <p className="text-gray-400">{sector.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Solutions;
