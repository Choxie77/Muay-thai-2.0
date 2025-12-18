import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Coffee, Wifi, Shield, Plane, Landmark, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';

const LivingInBangkok = () => {
    return (
        <div className="min-h-screen bg-muay-black pt-32 pb-24">
            <div className="max-w-7xl mx-auto px-6">
                {/* Hero Header */}
                <div className="mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-xl p-4 mb-4"
                    >
                        <h4 className="text-muay-red font-sans font-semibold tracking-widest uppercase text-sm">
                            Relocation Guide
                        </h4>
                    </motion.div>
                    <h1 className="font-display font-bold text-6xl md:text-8xl text-muay-bone uppercase leading-[0.85] mb-8">
                        Live & Train <br />
                        <span className="text-muay-red">In Bangkok</span>
                    </h1>
                    <p className="font-sans text-muay-dim text-xl max-w-2xl leading-relaxed">
                        Moving to Thailand is more than a training trip; it's a lifestyle upgrade.
                        From DTV visas to co-working spots, here is how to make Bangkok your home base.
                    </p>
                </div>

                {/* Visa Section */}
                <section className="mb-32 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="order-2 lg:order-1">
                        <img
                            src="/images/bangkok_cityscape.png"
                            alt="Bangkok Cityscape"
                            loading="lazy"
                            decoding="async"
                            className="w-full h-[600px] object-cover grayscale border border-muay-bone/10"
                        />
                    </div>
                    <div className="order-1 lg:order-2">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-12 h-[1px] bg-muay-gradient" />
                            <span className="font-sans text-muay-red uppercase tracking-widest text-sm font-semibold">The paperwork</span>
                        </div>
                        <h2 className="font-display font-bold text-4xl md:text-5xl text-muay-bone uppercase mb-8 leading-tight">
                            Visa Certification <br /> & Support
                        </h2>

                        <div className="space-y-8">
                            <div className="bg-muay-charcoal/50 p-6 border border-muay-bone/5">
                                <h3 className="font-display text-2xl text-white uppercase mb-2">DTV (Destination Thailand Visa)</h3>
                                <p className="font-sans text-muay-dim leading-relaxed">
                                    The new 5-year visa for Digital Nomads and Muay Thai athletes.
                                    Stay for 180 days per entry. We provide the certified invitation letter
                                    and training schedule required for the application.
                                </p>
                            </div>
                            <div className="bg-muay-charcoal/50 p-6 border border-muay-bone/5">
                                <h3 className="font-display text-2xl text-white uppercase mb-2">ED (Education) Visa</h3>
                                <p className="font-sans text-muay-dim leading-relaxed">
                                    Stay for 6 to 12 months with a dedicated education visa.
                                    Requires 3+ month booking at Sasiprapa. We handle the Ministry
                                    of Sport documentation for you.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Neighborhood Guide */}
                <section className="mb-32">
                    <div className="text-center mb-16">
                        <h2 className="font-display font-bold text-4xl md:text-5xl text-muay-bone uppercase mb-4">Neighborhood Intel</h2>
                        <p className="font-sans text-muay-dim">Where to work, eat, and sleep near the gym.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="p-8 border border-muay-bone/10 bg-muay-charcoal/30">
                            <Coffee className="text-muay-red mb-6" size={32} />
                            <h3 className="font-display text-2xl text-white uppercase mb-4">Coworking</h3>
                            <p className="font-sans text-muay-dim text-sm leading-relaxed">
                                High-speed WiFi spots like **Hubba** and **The Hive** are within 15 mins. Perfect for remote execs.
                            </p>
                        </div>
                        <div className="p-8 border border-muay-bone/10 bg-muay-charcoal/30">
                            <MapPin className="text-muay-red mb-6" size={32} />
                            <h3 className="font-display text-2xl text-white uppercase mb-4">Living</h3>
                            <p className="font-sans text-muay-dim text-sm leading-relaxed">
                                Bang Kapi is authentic Bangkok. Less touristy, cheaper street food, and closer to the local Nak Muay life.
                            </p>
                        </div>
                        <div className="p-8 border border-muay-bone/10 bg-muay-charcoal/30">
                            <Briefcase className="text-muay-red mb-6" size={32} />
                            <h3 className="font-display text-2xl text-white uppercase mb-4">Logistics</h3>
                            <p className="font-sans text-muay-dim text-sm leading-relaxed">
                                Grab and Bolt work perfectly here. Airport pickups can be arranged 48h in advance.
                            </p>
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <div className="bg-muay-red p-12 text-center">
                    <h2 className="font-display font-bold text-4xl text-white uppercase mb-8">Ready to move?</h2>
                    <Link to="/booking">
                        <button className="relative overflow-hidden px-8 py-4 font-display font-bold uppercase tracking-widest text-white transition-all bg-transparent border-2 border-gradient-to-r from-red-start to-red-end hover:shadow-lg hover:scale-105">
                            <span className="bg-gradient-to-r from-red-start to-red-end bg-clip-text text-transparent">
                                Book Your Camp Now
                            </span>
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default LivingInBangkok;
