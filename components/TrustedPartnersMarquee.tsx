import React from 'react';
import { partnersLogoBase64 } from './PartnersLogoData';

import { useLanguage } from '../contexts/LanguageContext';

export const TrustedPartnersMarquee = () => {
    const { t } = useLanguage();
    return (
        <section className="relative z-30 bg-[#050505] h-[80px] overflow-hidden border-y border-muay-bone/10 flex flex-col justify-center">
            {/* Header */}
            <div className="absolute top-2 w-full text-center z-10 pointer-events-none">
                <p className="font-display font-medium text-[10px] text-muay-dim tracking-[0.2em] uppercase">
                    {t('trusted_partners.text')}
                </p>
            </div>

            {/* Scrolling Banner */}
            <div className="flex whitespace-nowrap animate-marquee items-center mt-6 h-full">
                {/* Repeat the banner image to create seamless loop */}
                {[...Array(4)].map((_, i) => (
                    <img
                        key={i}
                        src={partnersLogoBase64}
                        alt="Trusted Partners: Lumpinee, Rajadamnern, ONE, Fairtex, Twins, Singha"
                        className="h-12 w-auto object-contain mx-0 px-0 opacity-50 hover:opacity-100 transition-opacity duration-300"
                    />
                ))}
            </div>

            <style>{`
                @keyframes marquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-100%); }
                }
                .animate-marquee {
                    animation: marquee 40s linear infinite;
                }
                /* Pause on hover */
                .animate-marquee:hover {
                    animation-play-state: paused;
                }
            `}</style>
        </section>
    );
};
