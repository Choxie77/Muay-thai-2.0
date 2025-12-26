import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { SectionHeader } from './SectionHeader';

export const VisaSection = React.memo(() => {
    const { t } = useLanguage();
    return (
        <section
            id="visa-support"
            className="py-24 relative border-t border-muay-bone/5 overflow-hidden"
            style={{ backgroundColor: 'rgb(10 10 10 / var(--tw-bg-opacity, 1))' }}
        >
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    {/* Left: Content */}
                    <div>
                        <SectionHeader title={t('visa.title')} subtitle={t('visa.subtitle')} />
                        <h3 className="font-display font-bold text-4xl md:text-5xl text-white uppercase mb-6 leading-tight">
                            {t('visa.headline_1')} <span className="text-muay-red">{t('visa.headline_highlight')}</span>
                        </h3>
                        <p className="font-sans text-muay-dim text-lg leading-relaxed mb-8">
                            {t('visa.desc')}
                        </p>

                        <div className="space-y-6 mb-10">
                            <div className="flex flex-col">
                                <h4 className="font-display font-bold text-2xl text-muay-bone uppercase mb-1">{t('visa.dtv_title')} <span className="text-muay-red text-lg">{t('visa.dtv_sub')}</span></h4>
                                <p className="font-sans text-muay-dim">{t('visa.dtv_desc')}</p>
                            </div>
                            <div className="flex flex-col">
                                <h4 className="font-display font-bold text-2xl text-muay-bone uppercase mb-1">{t('visa.ed_title')} <span className="text-muay-red text-lg">{t('visa.ed_sub')}</span></h4>
                                <p className="font-sans text-muay-dim">{t('visa.ed_desc')}</p>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-4">
                            <Link to="/visa-assessment">
                                <button className="px-8 py-4 bg-muay-red text-white font-display font-bold uppercase tracking-widest hover:brightness-110 transition-all duration-300 flex items-center gap-2">
                                    {t('visa.cta')} <ChevronRight size={20} />
                                </button>
                            </Link>
                            <Link to="/living-in-bankkok">
                                <button className="px-8 py-4 border border-white/10 text-white font-display font-bold uppercase tracking-widest hover:bg-white/5 transition-all duration-300">
                                    {t('living.hero_badge')}
                                </button>
                            </Link>
                        </div>
                    </div>

                    {/* Right: Graphic */}
                    <div className="relative flex justify-center items-center">
                        <img
                            src="/images/visa-passport2.png"
                            alt="Visa Support Verified"
                            loading="lazy"
                            decoding="async"
                            className="w-full max-w-xl object-contain drop-shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
});
