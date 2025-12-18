import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

export const NextIntakeBanner = () => {
    // In a real app, this would be dynamic
    const daysLeft = 4;

    return (
        <section className="relative py-24 overflow-hidden">
            {/* Background with aggressive red gradient */}
            <div className="absolute inset-0 bg-muay-red">
                <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(0,0,0,0.3)_25%,transparent_25%,transparent_50%,rgba(0,0,0,0.3)_50%,rgba(0,0,0,0.3)_75%,transparent_75%,transparent)] bg-[size:64px_64px] opacity-20" />
                <div className="absolute inset-0 bg-gradient-to-r from-muay-black via-transparent to-muay-black opacity-40" />
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="inline-flex items-center gap-2 bg-muay-black/30 backdrop-blur-md px-6 py-2 border border-white/20 mb-8"
                >
                    <Clock size={18} className="text-white animate-pulse" />
                    <span className="font-sans font-bold text-white uppercase tracking-widest text-sm">Next Intake Starts in {daysLeft} Days</span>
                </motion.div>

                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="font-display font-bold text-5xl md:text-8xl text-white uppercase leading-[0.85] mb-8"
                >
                    Don't Wait for <br />
                    <span className="text-muay-black">The Right Time</span>
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="font-sans text-white/80 text-xl max-w-2xl mb-12"
                >
                    Only 3 spots remaining for the January Camp. Secure your position in the lineage of champions today.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                >
                    <Link to="/booking">
                        <button className="group bg-muay-black text-white px-12 py-5 font-display font-bold text-2xl uppercase tracking-tighter hover:bg-white hover:text-muay-red transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center gap-4">
                            Apply Now <ArrowRight size={28} className="group-hover:translate-x-2 transition-transform" />
                        </button>
                    </Link>
                </motion.div>
            </div>

            {/* Decorative huge text in background */}
            <div className="absolute -bottom-10 left-0 w-full overflow-hidden pointer-events-none opacity-10">
                <span className="font-display font-bold text-[30vw] leading-none text-white whitespace-nowrap">
                    JANUARY 2026
                </span>
            </div>
        </section>
    );
};
