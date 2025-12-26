import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { SectionHeader } from './SectionHeader';

export const TheDailyGrind = React.memo(() => {
    const { t } = useLanguage();
    const schedule = [
        { time: "7:00 AM", activity: t('daily.run') },
        { time: "08:00 AM - 10:00 AM", activity: t('daily.morning') },
        { time: "12:00 PM", activity: t('daily.lunch') },
        { time: "15:00 PM - 17:00 PM", activity: t('daily.afternoon') },
        { time: "17:30 PM", activity: t('daily.strength') }
    ];

    return (
        <section id="daily-grind" className="py-24 bg-transparent relative overflow-hidden">
            {/* Background Texture */}
            <div className="absolute inset-0 opacity-5 pointer-events-none">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
            </div>

            <div className="max-w-4xl mx-auto px-6 relative z-10">
                <SectionHeader title={t('daily.title')} subtitle={t('daily.subtitle')} />

                <div className="relative mt-16">
                    {/* Vertical Line */}
                    <div className="absolute left-[8px] md:left-1/2 top-4 bottom-4 w-[1px] bg-muay-red/50 md:-translate-x-1/2"></div>

                    <div className="space-y-12">
                        {schedule.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className={`relative flex flex-col md:flex-row items-start md:items-center gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''
                                    }`}
                            >
                                {/* Time (Desktop: Alternating sides) */}
                                <div className={`w-full md:w-1/2 flex ${index % 2 === 0 ? 'md:justify-start' : 'md:justify-end'} pl-8 md:pl-0`}>
                                    <span className="font-display font-bold text-xl md:text-2xl text-[#D4AF37] uppercase tracking-wider">
                                        {item.time}
                                    </span>
                                </div>

                                {/* Center Dot */}
                                <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-muay-black border-2 border-muay-red rounded-full md:-translate-x-1/2 z-10 mt-1 md:mt-0">
                                    <div className="absolute inset-0 m-1 bg-muay-red rounded-full animate-pulse"></div>
                                </div>

                                {/* Activity Content */}
                                <div className={`w-full md:w-1/2 pl-8 md:pl-0 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'}`}>
                                    <h4 className="font-sans font-medium text-lg md:text-xl text-white/90">
                                        {item.activity}
                                    </h4>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
});
