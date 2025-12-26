import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Check, ArrowRight } from 'lucide-react';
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
                staggerChildren: 0.1,
                delayChildren: 0.1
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
            transition: { type: "spring", stiffness: 40, damping: 15 }
        },
        exit: { opacity: 0, y: -20 }
    };

    return (
        <section
            id="packages"
            className="py-32 bg-muay-black relative overflow-hidden"
        >
            {/* Dynamic Background */}
            <div className="absolute inset-0 bg-[#0A0A0A]" />
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-30 mix-blend-overlay pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <SectionHeader title={t('packages.title')} subtitle={t('packages.subtitle')} />
                </div>

                {/* Combat UI Toggle Switch */}
                <div className="flex justify-center mb-20">
                    <div className="bg-muay-charcoal border-2 border-white/10 relative flex shadow-2xl p-1">
                        {/* Selected Indicator */}
                        <motion.div
                            className="absolute top-1 bottom-1 bg-muay-red z-0"
                            initial={false}
                            animate={{
                                left: pricingMode === 'daily' ? '4px' : '50%',
                                width: 'calc(50% - 4px)',
                            }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        />

                        <button
                            onClick={() => setPricingMode('daily')}
                            className={`relative z-10 px-10 py-4 font-display font-bold uppercase tracking-widest text-sm transition-colors duration-300 flex items-center gap-3 ${pricingMode === 'daily' ? 'text-white' : 'text-muay-dim hover:text-white'}`}
                        >
                            <Calendar size={18} className={pricingMode === 'daily' ? 'text-white' : 'text-muay-dim'} />
                            {t('packages.toggle_daily')}
                        </button>
                        <button
                            onClick={() => setPricingMode('camp')}
                            className={`relative z-10 px-10 py-4 font-display font-bold uppercase tracking-widest text-sm transition-colors duration-300 flex items-center gap-3 ${pricingMode === 'camp' ? 'text-white' : 'text-muay-dim hover:text-white'}`}
                        >
                            <Calendar size={18} className={pricingMode === 'camp' ? 'text-white' : 'text-muay-dim'} />
                            {t('packages.toggle_camp')}
                        </button>
                    </div>
                </div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    exit="exit"
                    key={pricingMode}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                    <AnimatePresence mode="wait">
                        {currentPackages.map((pkg) => (
                            <motion.div
                                key={pkg.id}
                                variants={cardVariants}
                                exit="exit"
                                className={`relative group p-8 border flex flex-col h-full bg-[#111] transition-all duration-500 hover:scale-[1.02] ${pkg.highlight ? 'border-muay-red shadow-[0_0_50px_rgba(220,0,0,0.15)]' : 'border-white/5 hover:border-white/20'}`}
                            >
                                {pkg.highlight && (
                                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-muay-red text-white text-[10px] font-bold uppercase tracking-[0.2em] px-4 py-1 z-20">
                                        {t('packages.most_popular')}
                                    </div>
                                )}

                                <div className="mb-8">
                                    <h4 className="font-sans text-muay-red text-xs font-bold uppercase tracking-widest mb-2 opacity-80">{pkg.subtitle}</h4>
                                    <h3 className="font-display font-bold text-3xl text-white uppercase italic">{pkg.title}</h3>
                                </div>

                                <div className="mb-8 p-6 bg-white/[0.02] border-y border-white/5">
                                    <div className="flex items-baseline gap-2">
                                        <span className="font-display font-bold text-5xl text-white">{pkg.price}</span>
                                        <span className="font-sans text-xs text-muay-dim uppercase tracking-widest">{pkg.currency}</span>
                                    </div>
                                </div>

                                <ul className="space-y-4 mb-12 flex-1">
                                    {pkg.features.map((feature, fIdx) => (
                                        <li key={fIdx} className="flex items-center gap-3 text-muay-dim group-hover:text-muay-bone transition-colors">
                                            <Check size={16} className="text-muay-red shrink-0" />
                                            <span className="font-sans text-sm">{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                <button
                                    onClick={() => navigate(`/book?package=${pkg.id}`)}
                                    className={`w-full py-4 font-display font-bold uppercase tracking-widest text-sm transition-all duration-300 flex items-center justify-center gap-2 ${pkg.highlight ? 'bg-muay-red text-white shadow-xl shadow-red-900/20' : 'bg-muay-bone text-muay-black hover:bg-muay-gradient hover:text-white'}`}
                                >
                                    {pkg.buttonText} <ArrowRight size={18} />
                                </button>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
});
