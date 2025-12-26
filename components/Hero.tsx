import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

export const Hero = React.memo(() => {
    const { scrollY } = useScroll();
    const { t } = useLanguage();
    const y = useTransform(scrollY, [0, 500], [0, 150]);
    const opacity = useTransform(scrollY, [0, 300], [1, 0]);
    const scale = useTransform(scrollY, [0, 500], [1, 1.1]);

    return (
        <div className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-black">
            {/* Background Image with Parallax */}
            <motion.div
                style={{ y, scale, opacity, willChange: 'transform, opacity' }}
                className="absolute inset-0 z-0"
            >
                <div className="absolute inset-0 bg-gradient-to-t from-muay-black via-muay-black/50 to-transparent z-10" />
                <div className="absolute inset-0 bg-muay-red/20 mix-blend-overlay z-10" />
                <img
                    src="/images/hero-image.webp"
                    alt="Muay Thai Fighter executing flying knee"
                    loading="eager"
                    fetchPriority="high"
                    className="w-full h-full object-cover object-center md:object-right-top grayscale contrast-125 brightness-75 transition-[filter] duration-500"
                    decoding="async"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
            </motion.div>

            {/* Grid Overlay */}
            <div className="absolute inset-0 z-10 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none will-change-[transform]" />

            {/* Content */}
            <div className="relative z-20 max-w-7xl mx-auto px-6 w-full mt-20">
                {/* Subtitle */}
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="text-muay-red font-sans font-semibold tracking-[0.2em] text-sm md:text-base mb-4 flex items-center gap-2"
                >
                    <span className="hidden md:inline-block w-8 h-[2px] bg-muay-gradient"></span>
                    {t('hero.subtitle')}
                </motion.h2>

                {/* Headline with Slam Animation */}
                <motion.h1
                    initial={{ opacity: 0, scale: 1.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                        duration: 0.3,
                        ease: [0.175, 0.885, 0.32, 1.275] // Custom impact easing
                    }}
                    className="font-display font-bold text-6xl md:text-9xl text-muay-bone uppercase leading-[0.85] tracking-tight mb-8"
                >
                    {t('hero.headline_1')} <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-muay-red to-red-600">{t('hero.headline_highlight')}</span>
                </motion.h1>

                {/* Content Block */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col md:flex-row gap-6 items-start md:items-center"
                >
                    <p className="font-sans text-muay-dim max-w-md text-lg leading-relaxed border-l-2 border-muay-red/50 pl-4">
                        {t('hero.description')}
                    </p>

                    <Link to="/book">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="group relative bg-muay-bone text-muay-black px-8 py-4 font-display font-bold text-lg uppercase tracking-wider overflow-hidden"
                        >
                            <div className="absolute inset-0 w-full h-full bg-muay-gradient translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300 ease-out skew-x-[-20deg]" />
                            <span className="relative z-10 group-hover:text-white transition-colors flex items-center gap-2">
                                {t('hero.cta')} <ArrowRight size={20} />
                            </span>
                        </motion.button>
                    </Link>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
            >
                <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-muay-dim">{t('hero.scroll')}</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-muay-red to-transparent" />
            </motion.div>
        </div>
    );
});
