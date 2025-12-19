import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

export const NotFound = () => {
    const { t } = useLanguage();
    return (
        <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <img
                    src="/images/knockout-bg.png"
                    alt="Muay Thai Knockout"
                    className="w-full h-full object-cover filter grayscale contrast-125 brightness-75"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
                {/* Gritty Overlay */}
                <div className="absolute inset-0 bg-black/60 mix-blend-multiply"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/80 opacity-90"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                <h1 className="font-oswald text-6xl md:text-8xl lg:text-9xl text-white font-bold uppercase tracking-tighter mb-4 drop-shadow-[0_5px_5px_rgba(0,0,0,0.8)] animate-fade-in-up">
                    {t('not_found.title')}
                </h1>

                <p className="font-sans text-xl md:text-2xl text-gray-300 mb-12 max-w-2xl mx-auto drop-shadow-md animate-fade-in-up delay-100">
                    {t('not_found.subtitle')}
                </p>

                <Link
                    to="/"
                    className="inline-block bg-muay-red hover:bg-red-700 text-white font-oswald text-xl uppercase tracking-wider py-4 px-10 rounded-sm transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_20px_rgba(220,38,38,0.6)] animate-fade-in-up delay-200"
                >
                    {t('not_found.btn')}
                </Link>
            </div>

            {/* Aesthetic Grain Overlay (Optional if you have a grain texture, otherwise CSS grain) */}
            <div className="absolute inset-0 pointer-events-none opacity-20 mix-blend-overlay z-20"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opaciity='1'/%3E%3C/svg%3E")`
                }}
            ></div>
        </div>
    );
};
