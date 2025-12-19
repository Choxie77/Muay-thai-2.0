import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Trophy, Users, Shield, MapPin, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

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
    const { t } = useLanguage();
    return (
        <div
            className="pt-24 min-h-screen bg-muay-black text-muay-bone overflow-hidden"
            style={{
                background: `radial-gradient(circle at center, rgba(50, 0, 0, 0.6) 0%, rgba(0, 0, 0, 1) 100%)`,
            }}
        >
            {/* Header Section */}
            <section className="relative py-24 px-6 border-b border-muay-bone/10">
                <div className="absolute inset-0 z-0 opacity-20">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
                </div>
                <div className="max-w-7xl mx-auto px-6 mb-8 relative z-20">
                    <Link to="/" className="inline-flex items-center gap-2 text-muay-dim hover:text-muay-red transition-colors uppercase tracking-widest text-sm font-bold group">
                        <ArrowRight className="rotate-180 group-hover:-translate-x-1 transition-transform" size={16} />
                        Back to Home
                    </Link>
                </div>
                <div className="max-w-7xl mx-auto text-center relative z-10">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="font-display font-bold text-5xl md:text-7xl uppercase mb-6"
                    >
                        {t('about.title_1')} <br />
                        <span className="text-muay-red">{t('about.title_2')}</span>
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
                        <SectionHeader title={t('about.history_title')} subtitle={t('about.history_sub')} />
                        <div className="flex flex-col md:flex-row gap-12 items-start">
                            <div className="flex-1">
                                <p className="font-sans text-muay-dim text-lg leading-relaxed mb-6 first-letter:text-6xl first-letter:font-display first-letter:text-muay-red first-letter:mr-2 first-letter:float-left">
                                    {t('about.history_text_1')}
                                </p>
                                <p className="font-sans text-muay-dim text-lg leading-relaxed">
                                    {t('about.history_text_2')}
                                </p>
                            </div>

                            {/* Stacked "Polaroid" Effect */}
                            <div className="w-full md:w-[45%] relative group pt-8 pl-8">
                                <div className="absolute top-0 left-0 w-full h-full border-2 border-muay-bone/10 bg-muay-black z-0 transform -rotate-3 transition-transform duration-500 group-hover:-rotate-6"></div>
                                <div className="absolute top-4 left-4 w-full h-full border border-muay-red/20 bg-muay-charcoal/50 z-10 transform rotate-2 transition-transform duration-500 group-hover:rotate-3"></div>
                                <div className="relative z-20 overflow-hidden sepia-[.5] brightness-90 contrast-125 group-hover:sepia-0 group-hover:brightness-100 transition-all duration-700">
                                    <img
                                        src="/images/vintage-history.png"
                                        alt="Vintage style Muay Thai fighters"
                                        loading="lazy"
                                        decoding="async"
                                        className="w-full h-auto object-cover grayscale"
                                        onError={(e) => { e.currentTarget.style.display = 'none'; }}
                                    />
                                    <div className="absolute inset-0 bg-muay-red/10 mix-blend-multiply pointer-events-none"></div>
                                    {/* Scratch/Grain Overlay simulated with opacity */}
                                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-40 mix-blend-overlay pointer-events-none"></div>
                                </div>
                                <div className="absolute -bottom-6 -right-6 text-muay-red font-handwriting text-2xl -rotate-12 opacity-80">
                                    {t('about.image_tag')}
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
                                        src="/images/ritual-respect.png"
                                        alt="Respect and Tradition"
                                        loading="lazy"
                                        decoding="async"
                                        className="w-full h-full object-cover opacity-80"
                                        onError={(e) => { e.currentTarget.style.display = 'none'; }}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-tr from-muay-black via-transparent to-transparent"></div>
                                </div>
                            </div>

                            <div className="order-1 md:order-2">
                                <SectionHeader title={t('about.philosophy_title')} subtitle={t('about.philosophy_sub')} />
                                <p className="font-sans text-muay-dim text-lg leading-relaxed mb-6">
                                    {t('about.philosophy_text')}
                                </p>
                                <div className="pl-6 border-l border-muay-bone/20 italic text-muay-bone/60">
                                    {t('about.quote')}
                                </div>
                            </div>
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
                            {t('about.facts_title')}
                        </h3>

                        <ul className="space-y-8">
                            <li className="group">
                                <div className="flex items-center gap-3 mb-2 text-muay-red font-bold uppercase tracking-wider text-sm">
                                    <Clock size={16} /> {t('about.fact_founded_label')}
                                </div>
                                <div className="text-muay-bone font-sans">{t('about.fact_founded_val')}</div>
                            </li>

                            <li className="group">
                                <div className="flex items-center gap-3 mb-2 text-muay-red font-bold uppercase tracking-wider text-sm">
                                    <Users size={16} /> {t('about.fact_founder_label')}
                                </div>
                                <div className="text-muay-bone font-sans">{t('about.fact_founder_val')}</div>
                            </li>

                            <li className="group">
                                <div className="flex items-center gap-3 mb-2 text-muay-red font-bold uppercase tracking-wider text-sm">
                                    <Shield size={16} /> {t('about.fact_owner_label')}
                                </div>
                                <div className="text-muay-bone font-sans">{t('about.fact_owner_val')}</div>
                            </li>

                            <li className="group">
                                <div className="flex items-center gap-3 mb-2 text-muay-red font-bold uppercase tracking-wider text-sm">
                                    <MapPin size={16} /> {t('about.fact_location_label')}
                                </div>
                                <div className="text-muay-bone font-sans">{t('about.fact_location_val')}</div>
                            </li>

                            <li className="group">
                                <div className="flex items-center gap-3 mb-2 text-muay-red font-bold uppercase tracking-wider text-sm">
                                    <Users size={16} /> {t('about.fact_alumni_label')}
                                </div>
                                <div className="text-muay-bone font-sans">{t('about.fact_alumni_val')}</div>
                            </li>

                            <li className="group">
                                <div className="flex items-center gap-3 mb-2 text-muay-red font-bold uppercase tracking-wider text-sm">
                                    <Trophy size={16} /> {t('about.fact_awards_label')}
                                </div>
                                <div className="text-muay-bone font-sans">{t('about.fact_awards_val')}</div>
                            </li>

                            <li className="group">
                                <div className="flex items-center gap-3 mb-2 text-muay-red font-bold uppercase tracking-wider text-sm">
                                    <Users size={16} /> {t('about.fact_style_label')}
                                </div>
                                <div className="text-muay-bone font-sans">{t('about.fact_style_val')}</div>
                            </li>
                        </ul>
                    </motion.div>
                </aside>

            </div>

            {/* Standard - Atmospheric - Full Width */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative w-full group min-h-[600px] overflow-hidden"
            >
                {/* Background Image with Gradient */}
                <div className="absolute inset-0 bg-muay-black">
                    <img
                        src="/images/gym-atmosphere.png"
                        alt="Gym Atmosphere"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover opacity-70 group-hover:scale-105 group-hover:opacity-50 transition-all duration-1000 grayscale"
                        onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    />
                    {/* Strong gradient overlay for text readability */}
                    <div className="absolute inset-0 bg-gradient-to-r from-muay-black via-muay-black/90 to-transparent"></div>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-6 h-full flex flex-col justify-center min-h-[600px]">
                    <div className="max-w-2xl">
                        <div className="mb-6 border-l-4 border-muay-red pl-6">
                            <h4 className="text-muay-red font-sans font-semibold tracking-widest uppercase text-xs mb-2">
                                {t('about.standard_sub')}
                            </h4>
                            <h2 className="font-display font-bold text-4xl md:text-6xl text-white uppercase leading-tight">
                                {t('about.toughness_1')} <br />
                                <span className="text-muay-red">{t('about.toughness_2')}</span>
                            </h2>
                        </div>

                        <p className="font-sans text-gray-300 text-lg leading-relaxed mb-10 pl-7">
                            {t('about.standard_text')}
                        </p>

                        <div className="pl-7">
                            <Link to="/booking">
                                <button className="px-10 py-5 bg-muay-red text-white font-display font-bold text-xl uppercase tracking-widest hover:bg-white hover:text-muay-red transition-all shadow-lg hover:translate-x-1">
                                    {t('about.cta')}
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default About;
