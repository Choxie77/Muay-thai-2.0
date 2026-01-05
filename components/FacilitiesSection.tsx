import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { SectionHeader } from './SectionHeader';

export const FacilitiesSection = React.memo(() => {
    const { t } = useLanguage();
    // Staggered animation variants
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 30 },
        show: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: [0.16, 1, 0.3, 1] as const
            }
        }
    };

    return (
        <section id="facilities" className="py-24 bg-transparent relative">
            <div className="max-w-7xl mx-auto px-6">
                <SectionHeader title={t('facilities.title')} subtitle={t('facilities.subtitle')} />

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4 h-auto md:h-[600px] auto-rows-fr"
                >
                    {/* Block 1 (Large - Left) */}
                    <motion.div
                        variants={item}
                        className="md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-sm border border-muay-bone/10"
                    >
                        <div className="absolute inset-0 bg-gradient-to-t from-muay-black via-transparent to-transparent z-10 opacity-80" />
                        <img
                            src="/images/camp-room-authentic.jpg"
                            alt="Luxury Private AC Accommodation at Muay Thai Camp Bangkok"
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            onError={(e) => { e.currentTarget.style.display = 'none'; }}
                        />
                        <div className="absolute bottom-0 left-0 p-8 z-20">
                            <h3 className="font-display font-bold text-3xl md:text-4xl text-gray-100 uppercase mb-2 drop-shadow-md">{t('facilities.room_title')}</h3>
                            <p className="font-sans text-gray-300 text-lg drop-shadow-md">{t('facilities.room_desc')}</p>
                        </div>
                    </motion.div>

                    {/* Block 2 (Medium - Top Right) */}
                    <motion.div
                        variants={item}
                        className="md:col-span-1 md:row-span-1 relative group overflow-hidden rounded-sm border border-muay-bone/10"
                    >
                        <div className="absolute inset-0 bg-gradient-to-t from-muay-black via-transparent to-transparent z-10 opacity-80" />
                        <img
                            src="/images/camp-food-authentic.jpg"
                            alt="Healthy Thai Food"
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            onError={(e) => { e.currentTarget.style.display = 'none'; }}
                        />
                        <div className="absolute bottom-0 left-0 p-6 z-20">
                            <h3 className="font-display font-bold text-2xl text-gray-100 uppercase mb-1 drop-shadow-md">{t('facilities.fuel_title')}</h3>
                            <p className="font-sans text-gray-300 drop-shadow-md">{t('facilities.fuel_desc')}</p>
                        </div>
                    </motion.div>

                    {/* Block 3 (Medium - Bottom Right) */}
                    <motion.div
                        variants={item}
                        className="md:col-span-1 md:row-span-1 relative group overflow-hidden rounded-sm border border-muay-bone/10"
                    >
                        <div className="absolute inset-0 bg-gradient-to-t from-muay-black via-transparent to-transparent z-10 opacity-80" />
                        <img
                            src="/images/camp-visa-support-realistic.png"
                            alt="Visa Support"
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            onError={(e) => { e.currentTarget.style.display = 'none'; }}
                        />
                        <div className="absolute bottom-0 left-0 p-6 z-20">
                            <h3 className="font-display font-bold text-2xl text-gray-100 uppercase mb-1 drop-shadow-md">{t('facilities.visa_title')}</h3>
                            <p className="font-sans text-gray-300 drop-shadow-md">{t('facilities.visa_desc')}</p>
                        </div>
                    </motion.div>

                </motion.div>
            </div>
        </section>
    );
});
