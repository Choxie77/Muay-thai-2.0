import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Users, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { SectionHeader } from './SectionHeader';

export const PackagesSection = React.memo(() => {
    const [pricingMode, setPricingMode] = useState<'daily' | 'camp'>('daily');
    const { t } = useLanguage();
    const navigate = useNavigate();

    const dailyPackages = [
        {
            id: 'beginner',
            title: t('packages.dropin_title'),
            subtitle: t('packages.dropin_sub'),
            price: "500",
            currency: "THB",
            features: [t('features.gym_access'), t('features.group_training'), t('features.rental')],
            buttonText: t('packages.book_class'),
            highlight: false
        },
        {
            id: 'pass',
            title: t('packages.pass_title'),
            subtitle: t('packages.pass_sub'),
            price: "4,500",
            currency: "THB",
            features: [t('features.validity'), t('features.shareable'), t('features.all_classes')],
            buttonText: t('packages.buy_pass'),
            highlight: false
        },
        {
            id: 'private',
            title: t('packages.private_title'),
            subtitle: t('packages.private_sub'),
            price: "1,500",
            currency: "THB",
            features: [t('features.personalized'), t('features.pad_work'), t('features.technique')],
            buttonText: t('packages.book_time'),
            highlight: false
        }
    ];

    const campPackages = [
        {
            id: 'fighter',
            title: t('packages.fighter_title'),
            subtitle: t('packages.fighter_sub'),
            price: "15,000",
            currency: "THB / Month",
            features: [t('features.shared_room'), t('features.group_training'), t('features.gym_access')],
            buttonText: t('packages.join_camp'),
            highlight: false
        },
        {
            id: 'camp',
            title: t('packages.standard_title'),
            subtitle: t('packages.standard_sub'),
            price: "35,000",
            currency: "THB / Month",
            features: [t('features.private_room'), t('features.group_training'), t('features.pickup')],
            buttonText: t('packages.book_standard'),
            highlight: true
        },
        {
            id: 'legacy',
            title: t('packages.vip_title'),
            subtitle: t('packages.vip_sub'),
            price: "65,000",
            currency: "THB / Month",
            features: [t('features.suite'), t('features.private_sessions'), t('features.visa_support')],
            buttonText: t('packages.apply_vip'),
            highlight: false
        }
    ];

    const currentPackages = pricingMode === 'daily' ? dailyPackages : campPackages;

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2
            }
        },
        exit: {
            opacity: 0,
            transition: { staggerChildren: 0.05, staggerDirection: -1 }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 30 },
        show: {
            opacity: 1,
            y: 0,
            transition: { type: "spring" as const, stiffness: 50, damping: 15 }
        },
        exit: { opacity: 0, y: -20 }
    };

    return (
        <section
            id="packages"
            className="py-24 relative overflow-hidden"
        >
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <SectionHeader title={t('packages.title')} subtitle={t('packages.subtitle')} />
                </div>

                {/* Combat UI Toggle Switch */}
                <div className="flex justify-center mb-16">
                    <div className="bg-muay-charcoal border-2 border-white/10 relative flex shadow-2xl p-1 rounded-sm">
                        <motion.div
                            className="absolute top-1 bottom-1 bg-muay-red z-0 rounded-sm shadow-[0_0_15px_rgba(220,0,0,0.3)]"
                            initial={false}
                            animate={{
                                left: pricingMode === 'daily' ? '4px' : '50%',
                                width: 'calc(50% - 4px)',
                            }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        />

                        <button
                            onClick={() => setPricingMode('daily')}
                            className={`relative z-10 px-8 py-3 font-display font-bold uppercase tracking-widest text-xs transition-colors duration-300 flex items-center gap-3 ${pricingMode === 'daily' ? 'text-white' : 'text-muay-dim hover:text-white'}`}
                        >
                            <Calendar size={16} className={pricingMode === 'daily' ? 'text-white' : 'text-muay-dim'} />
                            {t('packages.toggle_daily')}
                        </button>
                        <button
                            onClick={() => setPricingMode('camp')}
                            className={`relative z-10 px-8 py-3 font-display font-bold uppercase tracking-widest text-xs transition-colors duration-300 flex items-center gap-3 ${pricingMode === 'camp' ? 'text-white' : 'text-muay-dim hover:text-white'}`}
                        >
                            <Users size={16} className={pricingMode === 'camp' ? 'text-white' : 'text-muay-dim'} />
                            {t('packages.toggle_camp')}
                        </button>
                    </div>
                </div>

                <div className="relative min-h-[600px]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={pricingMode}
                            variants={containerVariants}
                            initial="hidden"
                            animate="show"
                            exit="exit"
                            className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch"
                        >
                            {currentPackages.map((pkg) => (
                                <motion.div
                                    key={pkg.id}
                                    variants={cardVariants}
                                    whileHover={{ y: -5, transition: { duration: 0.2 } }}
                                    style={{ willChange: 'transform' }}
                                    className={`relative p-8 lg:p-10 flex flex-col h-full transition-all duration-300 group rounded-xl ${pkg.highlight ? 'md:-mt-4 md:-mb-4 z-20 bg-muay-charcoal/95 border-2 border-muay-red shadow-[0_0_50px_rgba(220,0,0,0.2)]' : 'bg-muay-charcoal/70 border border-white/10 hover:border-muay-blue'}`}
                                >
                                    <div className="relative z-10 h-full flex flex-col">
                                        <h3 className={`font-display font-bold text-2xl uppercase mb-2 ${pkg.highlight ? 'text-white' : 'text-white/70'}`}>
                                            {pkg.title}
                                        </h3>
                                        <div className="font-sans font-medium text-muay-dim text-sm tracking-widest uppercase mb-8 h-6 flex items-center gap-2">
                                            <div className={`h-[1px] flex-grow ${pkg.highlight ? 'bg-muay-red' : 'bg-white/10'}`} />
                                            {pkg.subtitle}
                                        </div>

                                        <div className="mb-10 flex items-baseline gap-2">
                                            <span className={`font-display font-bold text-5xl lg:text-6xl tracking-tight ${pkg.highlight ? 'text-white' : 'text-white/90'}`}>
                                                {pkg.price}
                                            </span>
                                            <div className="flex flex-col items-start leading-none">
                                                <span className="text-muay-dim text-[0.6rem] uppercase tracking-wider font-bold">THB</span>
                                                {pkg.currency.includes('/') && <span className="text-muay-dim text-[0.6rem] uppercase tracking-wider font-bold">/ Mo</span>}
                                            </div>
                                        </div>

                                        <ul className="space-y-4 mb-10 flex-grow">
                                            {pkg.features.map((feature, i) => (
                                                <li key={i} className="flex items-center gap-4 group/item">
                                                    <div className={`w-1 h-full min-h-[1.5em] ${pkg.highlight ? 'bg-muay-red' : 'bg-white/20 group-hover/item:bg-muay-red transition-colors'}`} />
                                                    <span className={`${pkg.highlight ? 'text-white' : 'text-muay-dim group-hover/item:text-white transition-colors'} font-sans text-sm font-medium uppercase tracking-wide`}>
                                                        {feature}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>

                                        <motion.button
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            onClick={() => navigate(`/book?package=${pkg.id}`)}
                                            className={`w-full py-4 font-display font-bold uppercase tracking-widest text-sm transition-all duration-300 relative overflow-hidden group/btn ${pkg.highlight ? 'bg-muay-red text-white hover:bg-[#a00226] hover:shadow-[0_0_15px_rgba(196,3,47,0.5)]' : 'bg-transparent text-white border border-white/20 hover:bg-muay-red hover:border-muay-red hover:text-white'}`}
                                        >
                                            <span className="relative z-10 flex items-center justify-center gap-2">
                                                {pkg.buttonText} <ArrowRight size={16} className="transition-transform duration-300 group-hover/btn:translate-x-1" />
                                            </span>
                                        </motion.button>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
});
