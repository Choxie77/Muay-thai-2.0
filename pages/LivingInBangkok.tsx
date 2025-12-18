import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Coffee, Wifi, Shield, Plane, Landmark, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';


import { useLanguage } from '../contexts/LanguageContext';

const LivingInBangkok = () => {
    const { t } = useLanguage();
    return (
        <div className="min-h-screen bg-transparent pt-32 pb-24">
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

                {/* CTA */}
                <div className="bg-muay-red p-12 text-center">
                    <h2 className="font-display font-bold text-4xl text-white uppercase mb-8">{t('living.cta_title')}</h2>
                    <Link to="/booking">
                        <button className="relative overflow-hidden px-8 py-4 font-display font-bold uppercase tracking-widest text-white transition-all bg-transparent border-2 border-gradient-to-r from-red-start to-red-end hover:shadow-lg hover:scale-105">
                            <span className="bg-gradient-to-r from-red-start to-red-end bg-clip-text text-transparent">
                                {t('living.cta_btn')}
                            </span>
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default LivingInBangkok;
