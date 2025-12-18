import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Trophy, Users, Shield, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const SectionHeader = ({ title, subtitle }: { title: string, subtitle: string }) => (
    <div className="mb-12 border-l-4 border-muay-red pl-6">
        <motion.h4
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-muay-red font-sans font-semibold tracking-widest uppercase text-xs mb-2"
        >
            {subtitle}
        </motion.h4>
        <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-4xl md:text-5xl text-muay-bone uppercase"
        >
            {title}
        </motion.h2>
    </div>
);

const About = () => {
    return (
        <div className="pt-24 min-h-screen bg-muay-black text-muay-bone overflow-hidden">
            {/* Header Section */}
            <section className="relative py-24 px-6 border-b border-muay-bone/10">
                <div className="absolute inset-0 z-0 opacity-20">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
                </div>
                <div className="max-w-7xl mx-auto text-center relative z-10">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="font-display font-bold text-5xl md:text-7xl uppercase mb-6"
                    >
                        Authentic Thai Boxing <br />
                        <span className="text-muay-red">In the Heart of Bangkok</span>
                    </motion.h1>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-3 gap-16">

                {/* Main Content */}
                <div className="lg:col-span-2 space-y-32">

                    {/* History - Collage Style */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <SectionHeader title="A Living History" subtitle="Since 1965" />
                        <div className="flex flex-col md:flex-row gap-12 items-start">
                            <div className="flex-1">
                                <p className="font-sans text-muay-dim text-lg leading-relaxed mb-6 first-letter:text-6xl first-letter:font-display first-letter:text-muay-red first-letter:mr-2 first-letter:float-left">
                                    Walking into Sasiprapa Gym is walking into history. Founded in 1965 by Chanai Ponsupha, a decorated military officer, we have stood the test of time as one of Bangkok’s longest-running Muay Thai academies.
                                </p>
                                <p className="font-sans text-muay-dim text-lg leading-relaxed">
                                    For over half a century, we have transformed beginners into experts and fighters into champions. The walls here have absorbed the sweat and spirit of thousands who came before you.
                                </p>
                            </div>

                            {/* Stacked "Polaroid" Effect */}
                            <div className="w-full md:w-[45%] relative group pt-8 pl-8">
                                <div className="absolute top-0 left-0 w-full h-full border-2 border-muay-bone/10 bg-muay-black z-0 transform -rotate-3 transition-transform duration-500 group-hover:-rotate-6"></div>
                                <div className="absolute top-4 left-4 w-full h-full border border-muay-red/20 bg-muay-charcoal/50 z-10 transform rotate-2 transition-transform duration-500 group-hover:rotate-3"></div>
                                <div className="relative z-20 overflow-hidden sepia-[.5] brightness-90 contrast-125 group-hover:sepia-0 group-hover:brightness-100 transition-all duration-700">
                                    <img
                                        src="https://images.unsplash.com/photo-1595078475328-1ab05d0a6a0e?q=80&w=2000&auto=format&fit=crop"
                                        alt="Vintage style Muay Thai fighters"
                                        loading="lazy"
                                        decoding="async"
                                        className="w-full h-auto object-cover grayscale"
                                    />
                                    <div className="absolute inset-0 bg-muay-red/10 mix-blend-multiply pointer-events-none"></div>
                                    {/* Scratch/Grain Overlay simulated with opacity */}
                                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-40 mix-blend-overlay pointer-events-none"></div>
                                </div>
                                <div className="absolute -bottom-6 -right-6 text-muay-red font-handwriting text-2xl -rotate-12 opacity-80">
                                    Circa 1965
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Philosophy - Full Width Break */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        {/* Full width background hint */}
                        <div className="absolute -left-6 -right-6 md:-left-24 md:-right-24 top-1/2 -translate-y-1/2 h-[120%] bg-muay-charcoal/30 -skew-y-2 z-0"></div>

                        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                            <div className="order-2 md:order-1 relative">
                                <div className="aspect-[4/5] relative overflow-hidden grayscale contrast-110 border-l-4 border-muay-red">
                                    <img
                                        src="https://images.unsplash.com/photo-1544367563-12123d8965cd?q=80&w=2070&auto=format&fit=crop"
                                        alt="Respect and Tradition"
                                        loading="lazy"
                                        decoding="async"
                                        className="w-full h-full object-cover opacity-80"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-tr from-muay-black via-transparent to-transparent"></div>
                                </div>
                            </div>

                            <div className="order-1 md:order-2">
                                <SectionHeader title="Bridging Cultures" subtitle="Muay Thai For Everyone" />
                                <p className="font-sans text-muay-dim text-lg leading-relaxed mb-6">
                                    While we are deeply rooted in Thai tradition, Sasiprapa was one of the first authentic gyms in Bangkok to open its doors to international students. We believe Muay Thai is for everyone.
                                </p>
                                <div className="pl-6 border-l border-muay-bone/20 italic text-muay-bone/60">
                                    "Whether you are a professional fighter looking to sharpen your clinch game or a beginner wanting to get fit, you join a family."
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Standard - Atmospheric */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <SectionHeader title="The Sasiprapa Standard" subtitle="Excellence" />
                        <div className="mb-12 relative h-[400px] w-full overflow-hidden group">
                            {/* Parallax-ish Image */}
                            <div className="absolute inset-0 bg-muay-black">
                                <img
                                    src="https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=2069&auto=format&fit=crop"
                                    alt="Gym Atmosphere"
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-cover grayscale contrast-125 opacity-60 group-hover:scale-105 group-hover:opacity-40 transition-all duration-1000"
                                />
                            </div>

                            {/* Text Overlay */}
                            <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-8 bg-black/20 backdrop-blur-[1px]">
                                <h3 className="font-display font-bold text-4xl md:text-6xl text-transparent stroke-text uppercase mb-4 opacity-30 group-hover:opacity-100 transition-opacity duration-500">
                                    Old School <span className="text-muay-red">Toughness</span>
                                </h3>
                                <p className="font-sans text-muay-bone text-lg md:text-xl max-w-2xl leading-relaxed drop-shadow-md">
                                    Located in the Bang Kapi district, our gym maintains the open-air atmosphere that breeds mental resilience. Under the guidance of head trainer Thakoon Ponsupha, we maintain the standard that earned us the 2007 Gym of the Year award.
                                </p>
                            </div>
                        </div>

                        <div className="flex justify-center">
                            <Link to="/booking">
                                <button className="px-12 py-5 bg-muay-red text-white font-display font-bold text-xl uppercase tracking-widest hover:bg-white hover:text-muay-red transition-all shadow-[4px_4px_0px_0px_rgba(255,255,255,0.1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]">
                                    Inherit The Lineage
                                </button>
                            </Link>
                        </div>
                    </motion.div>
                </div>

                {/* Sidebar / Stats */}
                <aside className="lg:col-span-1">
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="bg-muay-charcoal p-8 border border-muay-bone/10 sticky top-32"
                    >
                        <h3 className="font-display font-bold text-2xl uppercase mb-8 pb-4 border-b border-muay-bone/10">
                            Gym Facts
                        </h3>

                        <ul className="space-y-8">
                            <li className="group">
                                <div className="flex items-center gap-3 mb-2 text-muay-red font-bold uppercase tracking-wider text-sm">
                                    <Clock size={16} /> Founded
                                </div>
                                <div className="text-muay-bone font-sans">1965 (Originally as Suan Miskwan)</div>
                            </li>

                            <li className="group">
                                <div className="flex items-center gap-3 mb-2 text-muay-red font-bold uppercase tracking-wider text-sm">
                                    <Users size={16} /> Founder
                                </div>
                                <div className="text-muay-bone font-sans">Grand Master Chanai Ponsupha</div>
                            </li>

                            <li className="group">
                                <div className="flex items-center gap-3 mb-2 text-muay-red font-bold uppercase tracking-wider text-sm">
                                    <Shield size={16} /> Current Owner
                                </div>
                                <div className="text-muay-bone font-sans">Thakoon Ponsupha (2nd Generation)</div>
                            </li>

                            <li className="group">
                                <div className="flex items-center gap-3 mb-2 text-muay-red font-bold uppercase tracking-wider text-sm">
                                    <MapPin size={16} /> Location
                                </div>
                                <div className="text-muay-bone font-sans">Bang Kapi, Bangkok</div>
                            </li>

                            <li className="group">
                                <div className="flex items-center gap-3 mb-2 text-muay-red font-bold uppercase tracking-wider text-sm">
                                    <Users size={16} /> Famous Alumni
                                </div>
                                <div className="text-muay-bone font-sans">Malaipet Sasiprapa, Rungravee Sasiprapa, Nongmoon Chomphuthong</div>
                            </li>

                            <li className="group">
                                <div className="flex items-center gap-3 mb-2 text-muay-red font-bold uppercase tracking-wider text-sm">
                                    <Trophy size={16} /> Awards
                                </div>
                                <div className="text-muay-bone font-sans">Official "Gym of the Year" (2007)</div>
                            </li>

                            <li className="group">
                                <div className="flex items-center gap-3 mb-2 text-muay-red font-bold uppercase tracking-wider text-sm">
                                    <Users size={16} /> Signature Style
                                </div>
                                <div className="text-muay-bone font-sans">Known for strong Clinch & Knee techniques and aggressive forward pressure.</div>
                            </li>
                        </ul>
                    </motion.div>
                </aside>

            </div>
        </div>
    );
};

import { Clock } from 'lucide-react';

export default About;
