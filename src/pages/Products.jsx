import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Smartphone, Wifi, Anchor, Plane, Cpu, Archive, BadgeCheck } from 'lucide-react';
import axios from 'axios';

const Products = () => {
    const { hash } = useLocation();
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([
        { id: 'land-voice', title: 'Land Voice', icon: <Smartphone className="w-6 h-6" />, description: "Stay connected beyond the reach of terrestrial networks.", products: [] },
        { id: 'land-data', title: 'Land Data', icon: <Wifi className="w-6 h-6" />, description: "High-speed IP broadband terminals for mission-critical operations.", products: [] },
        { id: 'marine', title: 'Marine', icon: <Anchor className="w-6 h-6" />, description: "Maritime voice and data solutions for vessels of all sizes.", products: [] },
        { id: 'aero', title: 'Aero', icon: <Plane className="w-6 h-6" />, description: "Aeronautical satellite communication systems.", products: [] },
        { id: 'm2m', title: 'M2M', icon: <Cpu className="w-6 h-6" />, description: "Machine-to-Machine solutions for remote asset monitoring.", products: [] },
        { id: 'legacy', title: 'Legacy', icon: <Archive className="w-6 h-6" />, description: "Previous generation products and accessories.", products: [] },
        { id: 'certified', title: 'Certified', icon: <BadgeCheck className="w-6 h-6" />, description: "Third-party solutions certified for the Thuraya network.", products: [] },
    ]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/products');
                const data = res.data;

                // Organize products by category
                const updatedCategories = categories.map(cat => ({
                    ...cat,
                    products: data.filter(product => product.category === cat.id)
                }));

                setCategories(updatedCategories);
                setLoading(false);
            } catch (err) {
                console.error("Error fetching products:", err);
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    useEffect(() => {
        if (!loading && hash) {
            const element = document.getElementById(hash.replace('#', ''));
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        } else if (!loading) {
            window.scrollTo(0, 0);
        }
    }, [hash, loading]);

    if (loading) {
        return (
            <div className="min-h-screen bg-[#0B0E14] flex items-center justify-center">
                <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-[#D4AF37]"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#0B0E14] text-white pt-20">
            <Navbar />

            {/* Header */}
            <div className="bg-[#11161F] py-16 border-b border-gray-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-5xl font-bold mb-6 text-white tracking-tight">
                        Explore Our <span className="text-[#D4AF37]">Products</span>
                    </h1>
                    <p className="text-gray-400 max-w-3xl mx-auto text-lg">
                        Multipurpose satellite connectivity solutions for broadband, broadcast, government, and commercial communications.
                    </p>
                </div>
            </div>

            {/* Category Navigation (Sticky) */}
            <div className="sticky top-20 z-40 bg-[#0B0E14]/95 backdrop-blur-md border-b border-gray-800 py-4 hidden md:block">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center space-x-8">
                    {categories.map((cat) => (
                        <a
                            key={cat.id}
                            href={`#${cat.id}`}
                            className="flex items-center space-x-2 text-sm font-medium text-gray-400 hover:text-[#D4AF37] transition-colors"
                        >
                            {cat.icon}
                            <span>{cat.title}</span>
                        </a>
                    ))}
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-24">
                {categories.map((category) => (
                    <section key={category.id} id={category.id} className="scroll-mt-40">
                        <div className="flex items-center space-x-4 mb-8">
                            <div className="p-3 bg-[#D4AF37]/10 rounded-full text-[#D4AF37]">
                                {React.cloneElement(category.icon, { className: "w-8 h-8" })}
                            </div>
                            <div>
                                <h2 className="text-3xl font-bold text-white">{category.title}</h2>
                                <p className="text-gray-400 mt-1">{category.description}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {category.products.length > 0 ? (
                                category.products.map((product, idx) => (
                                    <div key={idx} className="group bg-[#11161F] rounded-xl overflow-hidden border border-gray-800 hover:border-[#D4AF37] transition-all duration-300 hover:shadow-[0_0_20px_rgba(212,175,55,0.1)]">
                                        <div className="h-64 bg-gradient-to-b from-gray-800/30 to-transparent flex items-center justify-center p-8 relative overflow-hidden">
                                            <div className="absolute inset-0 bg-[#D4AF37]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                            {product.image ? (
                                                <img
                                                    src={product.image}
                                                    alt={product.name}
                                                    className="max-h-full max-w-full object-contain transform group-hover:scale-110 transition-transform duration-500 drop-shadow-2xl"
                                                    onError={(e) => {
                                                        e.target.onerror = null;
                                                        e.target.parentElement.innerHTML = `<span class="text-4xl font-bold text-gray-700 opacity-20 select-none">${product.name[0]}</span>`;
                                                    }}
                                                />
                                            ) : (
                                                <span className="text-4xl font-bold text-gray-700 opacity-20 select-none">{product.name[0]}</span>
                                            )}
                                        </div>
                                        <div className="p-6">
                                            <h3 className="text-xl font-bold mb-2 text-white group-hover:text-[#D4AF37] transition-colors">{product.name}</h3>
                                            <p className="text-sm text-gray-400 mb-6 line-clamp-2">{product.description}</p>
                                            <button className="w-full py-2.5 bg-transparent border border-gray-700 text-gray-300 font-medium rounded hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all duration-300 flex items-center justify-center space-x-2 group-hover:bg-[#D4AF37]/5">
                                                <span>View Specifications</span>
                                            </button>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p className="text-gray-500 italic">No products available in this category.</p>
                            )}
                        </div>
                    </section>
                ))}
            </div>

            <Footer />
        </div>
    );
};

export default Products;
