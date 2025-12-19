import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shield, CheckCircle, MapPin } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const VisaAssessment = () => {
    const { t } = useLanguage();
    const [activeInput, setActiveInput] = useState<string | null>(null);

    return (
        <div className="bg-transparent min-h-screen text-muay-bone font-sans overflow-x-hidden pt-24 pb-20">
            {/* Background with Radar Animation */}
            <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none opacity-20">
                <img
                    src="/images/bangkok_visa_map.png"
                    alt="Bangkok Map"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover grayscale brightness-50"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-transparent to-[#0a0a0a]" />

                {/* Radar Sweep Animation */}
                <motion.div
                    initial={{ rotate: 0 }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    className="absolute top-1/2 left-1/2 w-[200vw] h-[200vw] -translate-x-1/2 -translate-y-1/2 origin-center"
                    style={{
                        background: 'conic-gradient(from 0deg, transparent 0deg, rgba(220, 0, 0, 0.1) 60deg, transparent 60deg)'
                    }}
                />
            </div>

            <div className="relative z-10 max-w-[800px] mx-auto px-6">
                {/* Hero Section */}
                <header className="mb-16 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="font-display text-5xl md:text-6xl font-bold uppercase tracking-tighter mb-4 text-white"
                    >
                        {t('visa_assessment.title')}
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-muay-dim text-lg md:text-xl max-w-2xl mx-auto mb-8"
                    >
                        {t('visa_assessment.subtitle')}
                    </motion.p>

                    {/* Official Badges */}
                    <div className="flex flex-wrap justify-center gap-6">
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            className="flex items-center gap-3 bg-white/5 border border-white/10 px-6 py-3 rounded-full backdrop-blur-sm shadow-[0_0_15px_rgba(255,255,255,0.05)]"
                        >
                            <div className="w-8 h-8 rounded-full bg-muay-red/20 flex items-center justify-center text-muay-red">
                                <Shield size={18} />
                            </div>
                            <span className="text-sm font-display font-medium uppercase tracking-wider text-white">{t('visa_assessment.badge_moe')}</span>
                        </motion.div>

                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="flex items-center gap-3 bg-white/5 border border-white/10 px-6 py-3 rounded-full backdrop-blur-sm shadow-[0_0_15px_rgba(255,255,255,0.05)]"
                        >
                            <div className="w-8 h-8 rounded-full bg-muay-red/20 flex items-center justify-center text-muay-red">
                                <Shield size={18} />
                            </div>
                            <span className="text-sm font-display font-medium uppercase tracking-wider text-white">{t('visa_assessment.badge_sat')}</span>
                        </motion.div>
                    </div>
                </header>

                {/* Assessment Interface */}
                <div className="bg-[#121212]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-8 md:p-12 shadow-2xl">
                    <div className="flex items-center justify-between mb-10 border-b border-white/10 pb-6">
                        <div className="flex items-center gap-4">
                            <div className="w-3 h-3 rounded-full bg-muay-red animate-pulse" />
                            <span className="font-mono text-sm uppercase tracking-[0.2em] text-muay-red font-bold">{t('visa_assessment.active_protocol')}</span>
                        </div>
                        <span className="font-mono text-xs text-muay-dim uppercase hidden md:block">Ref: TH-VISA-DTV-BK-2024</span>
                    </div>

                    <form className="space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-2">
                                <label className="font-mono text-xs uppercase tracking-widest text-muay-dim">{t('visa_assessment.label_name')}</label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        onFocus={() => setActiveInput('name')}
                                        onBlur={() => setActiveInput(null)}
                                        className="w-full bg-[#1a1a1a] border-none font-mono text-muay-bone p-4 focus:ring-0 outline-none placeholder:text-muay-dim/30"
                                        placeholder={t('visa_assessment.placeholder_name')}
                                    />
                                    {activeInput === 'name' && (
                                        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-muay-red/50 shadow-[0_0_10px_#DC0000]" />
                                    )}
                                    <span className={`absolute right-4 top-1/2 -translate-y-1/2 w-2 h-5 bg-muay-red ${activeInput === 'name' ? 'animate-pulse' : 'opacity-0'}`} />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="font-mono text-xs uppercase tracking-widest text-muay-dim">{t('visa_assessment.label_location')}</label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        onFocus={() => setActiveInput('location')}
                                        onBlur={() => setActiveInput(null)}
                                        className="w-full bg-[#1a1a1a] border-none font-mono text-muay-bone p-4 focus:ring-0 outline-none placeholder:text-muay-dim/30"
                                        placeholder={t('visa_assessment.placeholder_location')}
                                    />
                                    {activeInput === 'location' && (
                                        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-muay-red/50 shadow-[0_0_10px_#DC0000]" />
                                    )}
                                    <span className={`absolute right-4 top-1/2 -translate-y-1/2 w-2 h-5 bg-muay-red ${activeInput === 'location' ? 'animate-pulse' : 'opacity-0'}`} />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="font-mono text-xs uppercase tracking-widest text-muay-dim">{t('visa_assessment.label_purpose')}</label>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {[
                                    t('visa_assessment.purpose_remote'),
                                    t('visa_assessment.purpose_career'),
                                    t('visa_assessment.purpose_fitness')
                                ].map((tag) => (
                                    <button
                                        key={tag}
                                        type="button"
                                        className="bg-[#1a1a1a] p-4 font-mono text-xs uppercase tracking-widest text-muay-bone border border-transparent hover:border-muay-red/50 hover:bg-muay-red/5 transition-all text-left group flex justify-between items-center"
                                    >
                                        <span>{tag}</span>
                                        <div className="w-1.5 h-1.5 rounded-full bg-muay-dim group-hover:bg-muay-red transition-colors" />
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="pt-8 flex flex-col items-center">
                            <button
                                type="submit"
                                className="group relative px-12 py-5 bg-muay-red text-white flex items-center justify-center gap-4 overflow-hidden"
                            >
                                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite]" />
                                <span className="font-display text-xl font-bold uppercase tracking-wider relative z-10">{t('visa_assessment.btn_submit')}</span>
                                <CheckCircle size={20} className="relative z-10" />
                            </button>
                            <p className="mt-4 font-mono text-[10px] text-muay-dim uppercase tracking-widest">
                                {t('visa_assessment.footer_security')}
                            </p>
                        </div>
                    </form>
                </div>
            </div>

            <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
        </div>
    );
};
