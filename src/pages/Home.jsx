import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Footer from '../components/Footer';

const Home = () => {
    return (
        <div className="min-h-screen bg-[#0B0E14] text-white font-sans">
            <Navbar />
            <Hero />

            {/* Short Feature Section (Placeholder for now) */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Thuraya?</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Experience the future of satellite communication with our robust network and innovative devices.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { title: "Global Coverage", desc: "Reliable connection across 160+ countries." },
                        { title: "Innovation", desc: "Pioneering satellite smartphones and dual-mode devices." },
                        { title: "Reliability", desc: "Trusted by professionals in the most demanding environments." }
                    ].map((item, idx) => (
                        <div key={idx} className="bg-white/5 p-8 rounded-lg border border-white/10 hover:border-[#D4AF37]/50 transition-all duration-300 hover:transform hover:-translate-y-2">
                            <h3 className="text-xl font-bold mb-3 text-[#D4AF37]">{item.title}</h3>
                            <p className="text-gray-400">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Home;
