import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <div className="relative h-screen w-full overflow-hidden flex items-center justify-center">
            {/* Background Video/Image Overlay */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-b from-[#0B0E14]/80 via-[#0B0E14]/50 to-[#0B0E14] z-10"></div>
                <img
                    src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop"
                    alt="Satellite in space"
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Content */}
            <div className="relative z-20 text-center max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                >
                    <div className="flex justify-center mb-6">
                        <span className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1 text-sm font-medium text-[#D4AF37] tracking-wider flex items-center gap-2">
                            <Globe size={14} /> CONNECTING THE WORLD
                        </span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight tracking-tight">
                        Beyond Boundaries, <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB]">
                            Beyond Limits.
                        </span>
                    </h1>
                    <p className="text-xl text-gray-300 mb-10 max-w-3xl mx-auto font-light">
                        Stay connected anywhere on Earth with Thuraya’s cutting-edge satellite technology.
                        Reliable voice and data solutions where terrestrial networks fail.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            to="/products"
                            className="group relative px-8 py-4 bg-[#D4AF37] text-[#0B0E14] font-bold rounded-sm overflow-hidden transition-all duration-300 hover:shadow-[0_0_20px_rgba(212,175,55,0.6)]"
                        >
                            <span className="absolute inset-0 w-full h-full bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500"></span>
                            <span className="relative flex items-center gap-2">
                                Explore Products <ArrowRight size={20} />
                            </span>
                        </Link>
                        <Link
                            to="/solutions"
                            className="px-8 py-4 bg-transparent border border-white/30 text-white font-medium rounded-sm hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
                        >
                            View Solutions
                        </Link>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
                    <div className="w-1 h-2 bg-[#D4AF37] rounded-full"></div>
                </div>
            </motion.div>
        </div>
    );
};

export default Hero;
