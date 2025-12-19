import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Coffee, Wifi, Shield, Plane, Landmark, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';


import { useLanguage } from '../contexts/LanguageContext';

const LivingInBangkok = () => {
    const { t } = useLanguage();
    return (
        <div
            className="min-h-screen bg-muay-black pt-32 pb-24"
            style={{
                background: `radial-gradient(circle at center, rgba(65, 0, 0, 0.6) 0%, rgba(0, 0, 0, 1) 100%)`,
            }}
        >
            <div className="max-w-7xl mx-auto px-6">
                {/* Hero Header */}
                <div className="mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-xl p-4 mb-4"
                    >
                        <h4 className="text-muay-red font-sans font-semibold tracking-widest uppercase text-sm">
                            {t('living.hero_badge')}
                        </h4>
                    </motion.div>
                    <h1 className="font-display font-bold text-6xl md:text-8xl text-muay-bone uppercase leading-[0.85] mb-8">
                        {t('living.hero_title_1')} <br />
                        <span className="text-muay-red">{t('living.hero_title_2')}</span>
                    </h1>
                    <p className="font-sans text-muay-dim text-xl max-w-2xl leading-relaxed">
                        {t('living.hero_desc')}
                    </p>
                </div>

                {/* Visa Section */}
                <section className="mb-32 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <img
                        src="/images/bangkok-cityscape.png"
                        alt="Bangkok Cityscape"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-[600px] object-cover grayscale hover:grayscale-0 transition-all duration-500 border border-muay-bone/10"
                        onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    />
                    <div className="order-1 lg:order-2">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-12 h-[1px] bg-muay-gradient" />
                            <span className="font-sans text-muay-red uppercase tracking-widest text-sm font-semibold">{t('living.visa_badge')}</span>
                        </div>
                        <h2 className="font-display font-bold text-4xl md:text-5xl text-muay-bone uppercase mb-8 leading-tight">
                            <span dangerouslySetInnerHTML={{ __html: t('living.visa_title').replace(/&/g, '&amp;').replace(/ /g, ' <br /> ') }} />
                        </h2>

                        <div className="space-y-8">
                            <div className="bg-muay-charcoal/50 p-6 border border-muay-bone/5">
                                <h3 className="font-display text-2xl text-white uppercase mb-2">{t('living.dtv_title')}</h3>
                                <p className="font-sans text-muay-dim leading-relaxed">
                                    {t('living.dtv_desc')}
                                </p>
                            </div>
                            <div className="bg-muay-charcoal/50 p-6 border border-muay-bone/5">
                                <h3 className="font-display text-2xl text-white uppercase mb-2">{t('living.ed_title')}</h3>
                                <p className="font-sans text-muay-dim leading-relaxed">
                                    {t('living.ed_desc')}
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Neighborhood Guide */}
                <section className="mb-32">
                    <div className="text-center mb-16">
                        <h2 className="font-display font-bold text-4xl md:text-5xl text-muay-bone uppercase mb-4">{t('living.guide_title')}</h2>
                        <p className="font-sans text-muay-dim">{t('living.guide_sub')}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="p-8 border border-muay-bone/10 bg-muay-charcoal/30">
                            <Coffee className="text-muay-red mb-6" size={32} />
                            <h3 className="font-display text-2xl text-white uppercase mb-4">{t('living.coworking_title')}</h3>
                            <p className="font-sans text-muay-dim text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: t('living.coworking_desc').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                        </div>
                        <div className="p-8 border border-muay-bone/10 bg-muay-charcoal/30">
                            <MapPin className="text-muay-red mb-6" size={32} />
                            <h3 className="font-display text-2xl text-white uppercase mb-4">{t('living.living_title')}</h3>
                            <p className="font-sans text-muay-dim text-sm leading-relaxed">
                                {t('living.living_desc')}
                            </p>
                        </div>
                        <div className="p-8 border border-muay-bone/10 bg-muay-charcoal/30">
                            <Briefcase className="text-muay-red mb-6" size={32} />
                            <h3 className="font-display text-2xl text-white uppercase mb-4">{t('living.logistics_title')}</h3>
                            <p className="font-sans text-muay-dim text-sm leading-relaxed">
                                {t('living.logistics_desc')}
                            </p>
                        </div>
                    </div>
                </section>

                {/* CTA - Integrated Section */}
                <div className="relative py-24 border-t border-muay-bone/5 mt-32">
                    {/* Decorative Watermark */}
                    <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center pointer-events-none overflow-hidden select-none">
                        <span className="font-display font-black text-[10rem] md:text-[14rem] text-muay-bone/10 opacity-100 whitespace-nowrap leading-none tracking-tighter">
                            BANGKOK
                        </span>
                    </div>

                    <div className="relative z-10 flex flex-col items-center justify-center text-center space-y-10">
                        <div className="space-y-4">
                            <h2 className="font-display font-light text-4xl md:text-6xl text-white uppercase tracking-tight">
                                {t('living.cta_title')}
                            </h2>
                            <p className="font-sans text-muay-red text-lg uppercase tracking-[0.2em]">
                                Your Journey Starts Here
                            </p>
                        </div>

                        <div className="w-px h-16 bg-gradient-to-b from-muay-red/0 via-muay-red to-muay-red/0"></div>

                        <Link to="/book">
                            <button className="group relative px-12 py-5 bg-transparent overflow-hidden transition-all hover:scale-105">
                                <div className="absolute inset-0 border border-muay-bone/20 group-hover:border-muay-red/50 transition-colors duration-300"></div>
                                <div className="absolute inset-0 bg-muay-red/10 scale-0 group-hover:scale-100 transition-transform duration-300 origin-center"></div>
                                <span className="relative font-display font-bold text-xl text-white uppercase tracking-widest group-hover:text-muay-red transition-colors duration-300">
                                    {t('living.cta_btn')}
                                </span>
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LivingInBangkok;
