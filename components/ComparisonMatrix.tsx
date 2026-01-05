import React from 'react';
import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const ComparisonMatrix = React.memo(() => {
    const { t } = useLanguage();
    const features = [
        { label: t('comparison.label.trainers'), eightStar: t('comparison.sasi.trainers'), generic: t('comparison.gen.trainers') },
        { label: t('comparison.label.focus'), eightStar: t('comparison.sasi.focus'), generic: t('comparison.gen.focus') },
        { label: t('comparison.label.visa'), eightStar: t('comparison.sasi.visa'), generic: t('comparison.gen.visa') },
        { label: t('comparison.label.crowd'), eightStar: t('comparison.sasi.crowd'), generic: t('comparison.gen.crowd') }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -20 },
        show: {
            opacity: 1,
            x: 0,
            transition: { type: "spring" as const, stiffness: 50 }
        }
    };

    const checkVariants = {
        hidden: { scale: 0, opacity: 0 },
        show: {
            scale: 1,
            opacity: 1,
            transition: {
                type: "spring" as const,
                stiffness: 200,
                damping: 15,
                delay: 0.2
            }
        }
    };

    const xVariants = {
        hidden: { opacity: 0, rotate: -45 },
        show: {
            opacity: 0.5,
            rotate: 0,
            transition: { duration: 0.4 }
        },
        hover: {
            x: [0, -2, 2, -2, 2, 0],
            opacity: 1,
            color: "#dc2626", // red-600
            transition: { duration: 0.4 }
        }
    };

    const titleLeftVariants = {
        hidden: { x: -50, opacity: 0 },
        show: { x: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" as const } }
    };

    const titleRightVariants = {
        hidden: { x: 50, opacity: 0 },
        show: { x: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" as const } }
    };

    const titleCenterVariants = {
        hidden: { scale: 0, opacity: 0 },
        show: { scale: 1, opacity: 1, transition: { type: "spring" as const, stiffness: 200, delay: 0.3 } }
    };

    const tagVariants = {
        hidden: { y: -20, opacity: 0 },
        show: { y: 0, opacity: 1, transition: { type: "spring" as const, stiffness: 100, delay: 0.5 } }
    };

    return (
        <section className="py-24 bg-[#1a1a1a] relative overflow-hidden">
            <div className="absolute inset-0 bg-muay-red/5 mix-blend-overlay pointer-events-none" />

            <div className="max-w-5xl mx-auto px-6 relative z-10">
                <div className="text-center mb-16 overflow-hidden">
                    <motion.div
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        className="font-display font-bold text-3xl md:text-5xl text-white uppercase tracking-tight flex flex-col md:flex-row items-center justify-center gap-2 md:gap-4"
                    >
                        <motion.span variants={titleLeftVariants}>
                            {t('comparison.title_1')}
                        </motion.span>
                        <motion.span variants={titleCenterVariants} className="text-muay-red text-4xl md:text-6xl">
                            {t('comparison.title_vs')}
                        </motion.span>
                        <motion.span variants={titleRightVariants}>
                            {t('comparison.title_2')}
                        </motion.span>
                    </motion.div>
                </div>

                <div className="overflow-x-auto pb-8 -mx-6 px-6 md:mx-0 md:px-0 scrollbar-hide">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-0 min-w-[600px] md:min-w-0">
                        {/* 8 STAR MUAYTHAI Column */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="bg-[#0f0f0f] border-2 border-muay-red relative p-8 md:p-12 shadow-[0_0_50px_rgba(220,0,0,0.2)] z-10 md:rounded-l-lg md:rounded-r-none rounded-lg overflow-hidden group/card"
                        >
                            {/* Subtle pulse effect */}
                            <div className="absolute inset-0 bg-muay-red/5 animate-pulse pointer-events-none" />

                            <motion.div
                                variants={tagVariants}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true }}
                                className="absolute top-0 right-0 bg-muay-red text-white text-xs font-bold px-4 py-2 uppercase tracking-widest rounded-bl-lg z-10"
                            >
                                {t('comparison.sasi_tag')}
                            </motion.div>
                            <h3 className="font-display font-bold text-3xl text-white uppercase mb-12 text-center relative z-10">
                                {t('comparison.sasi_title')} <span className="block text-muay-red text-sm tracking-widest mt-2 opacity-80">{t('comparison.sasi_sub')}</span>
                            </h3>

                            <motion.div
                                variants={containerVariants}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true }}
                                className="space-y-8 relative z-10"
                            >
                                {features.map((item, idx) => (
                                    <motion.div
                                        key={idx}
                                        variants={itemVariants}
                                        whileHover={{ scale: 1.02, x: 5 }}
                                        className="flex flex-col items-center text-center border-b border-white/5 pb-6 last:border-0 last:pb-0 transition-colors hover:bg-white/5 rounded-lg p-2 -mx-2"
                                    >
                                        <span className="font-sans text-muay-dim text-xs uppercase tracking-widest mb-2 opacity-60">{item.label}</span>
                                        <div className="flex items-center justify-center gap-3 text-white font-display font-bold text-xl uppercase">
                                            <motion.div
                                                variants={checkVariants}
                                                className="p-1 rounded-full bg-green-500/20 text-green-500 shrink-0"
                                            >
                                                <Check size={20} strokeWidth={3} />
                                            </motion.div>
                                            {item.eightStar}
                                        </div>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </motion.div>

                        {/* Generic Column */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2, duration: 0.6 }}
                            className="bg-muay-charcoal/20 border border-muay-bone/10 p-8 md:p-12 md:rounded-r-lg md:rounded-l-none rounded-lg grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                        >
                            <h3 className="font-display font-bold text-3xl text-muay-dim uppercase mb-12 text-center">
                                {t('comparison.generic_title')} <span className="block text-muay-dim/50 text-sm tracking-widest mt-2">{t('comparison.generic_sub')}</span>
                            </h3>

                            <motion.div
                                variants={containerVariants}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true }}
                                className="space-y-8"
                            >
                                {features.map((item, idx) => (
                                    <motion.div
                                        key={idx}
                                        variants={itemVariants}
                                        whileHover="hover"
                                        className="flex flex-col items-center text-center border-b border-white/5 pb-6 last:border-0 last:pb-0 group/item"
                                    >
                                        <span className="font-sans text-muay-dim/50 text-xs uppercase tracking-widest mb-2 opacity-40">{item.label}</span>
                                        <div className="flex items-center justify-center gap-3 text-muay-dim font-display font-bold text-xl uppercase group-hover/item:text-muay-bone transition-colors">
                                            <motion.div
                                                variants={xVariants}
                                                className="p-1 rounded-full bg-muay-red/10 shrink-0"
                                            >
                                                <X size={20} strokeWidth={3} />
                                            </motion.div>
                                            <span className="line-through decoration-muay-red/50 decoration-2">{item.generic}</span>
                                        </div>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
});
