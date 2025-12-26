import React from 'react';
import Marquee from 'react-fast-marquee';
import { Instagram } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';

const socialImages = [
    '/images/social-selfie.webp',
    '/images/social-training.webp',
    '/images/social-group.webp',
    '/images/social-gym-class.webp',
    '/images/social-selfie.webp',
    '/images/social-training.webp',
    '/images/social-group.webp',
    '/images/social-sparring.webp',
];

export const SocialProofSection = React.memo(() => {
    const { t } = useLanguage();
    return (
        <section
            className="py-24 bg-muay-black relative border-t border-muay-bone/10 overflow-hidden"
            style={{
                background: `radial-gradient(circle at center, rgba(65, 0, 0, 0.6) 0%, rgba(0, 0, 0, 1) 100%)`,
            }}
        >
            <div className="max-w-7xl mx-auto px-6 mb-16">
                <div className="flex items-center gap-4 mb-4">
                    <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: 48 }}
                        transition={{ duration: 0.8 }}
                        className="h-[2px] bg-muay-red"
                    />
                    <motion.span
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="font-sans font-bold text-muay-red uppercase tracking-widest text-sm"
                    >
                        {t('social_proof.subtitle')}
                    </motion.span>
                </div>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="font-display font-bold text-5xl md:text-7xl text-muay-bone uppercase"
                >
                    {t('social_proof.title_1')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-muay-red to-red-600">{t('social_proof.title_2')}</span>
                </motion.h2>
            </div>

            <div className="relative w-full">
                <Marquee gradient={false} speed={30} pauseOnHover={true}>
                    {socialImages.map((img, idx) => (
                        <a
                            key={idx}
                            href="https://www.instagram.com/sasiprapa_gym/?hl=en"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px] mx-1 overflow-hidden group cursor-pointer border border-muay-bone/10 block"
                        >
                            <img
                                src={img}
                                alt={`Social update ${idx + 1}`}
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-500 group-hover:scale-110"
                            />

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-3 backdrop-blur-[2px]">
                                <Instagram className="text-white w-10 h-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]" />
                                <span className="font-display font-bold text-white text-xl tracking-wider drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
                                    @Sasiprapa
                                </span>
                            </div>

                            {/* Corner Accents */}
                            <div className="absolute top-4 right-4 w-2 h-2 bg-muay-red rounded-full opacity-0 group-hover:opacity-100 transition-opacity delay-100" />
                        </a>
                    ))}
                </Marquee>

                {/* Left/Right Fade Gradients */}
                <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-muay-black to-transparent z-10 pointer-events-none" />
                <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-muay-black to-transparent z-10 pointer-events-none" />
            </div>
        </section>
    );
});
