import React from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

export const DualSection = React.memo(() => {
    const ref = React.useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const { t } = useLanguage();

    return (
        <section id="history" className="py-0 relative flex flex-col md:flex-row h-auto md:h-[80vh]">
            {/* Left: Image */}
            <div className="w-full md:w-1/2 relative h-[50vh] md:h-full overflow-hidden group">
                <div className="absolute inset-0 bg-muay-red/30 mix-blend-multiply z-10 group-hover:bg-transparent transition-colors duration-700" />
                <img
                    src="/images/stadium-glory.webp"
                    alt="Vintage Muay Thai"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover grayscale contrast-125 transition-transform duration-700 group-hover:scale-105"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
                <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
                    <h2 className="font-display font-bold text-8xl md:text-[10rem] text-transparent stroke-text-white opacity-20">
                        1965
                    </h2>
                </div>
            </div>

            {/* Right: Content */}
            <div ref={ref} className="w-full md:w-1/2 bg-transparent flex flex-col justify-center p-12 md:p-24 border-l border-muay-bone/10">
                <motion.div
                    style={{
                        transform: isInView ? "none" : "translateX(50px)",
                        opacity: isInView ? 1 : 0,
                        transition: "all 0.8s cubic-bezier(0.17, 0.55, 0.55, 1) 0.2s"
                    }}
                >
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-[1px] bg-muay-gradient" />
                        <span className="font-sans text-muay-red uppercase tracking-widest text-sm font-semibold">{t('history.heritage')}</span>
                    </div>
                    <h2 className="font-display font-bold text-4xl md:text-5xl text-muay-bone mb-8 uppercase leading-tight">
                        {t('history.title_1')} <br /> <span className="text-muay-red">{t('history.title_highlight')}</span>
                    </h2>
                    <p className="font-sans text-muay-dim text-lg leading-relaxed mb-8">
                        {t('history.description')}
                    </p>
                    <Link to="/about">
                        <button className="flex items-center gap-3 text-muay-bone font-display font-bold uppercase tracking-wider hover:text-muay-red transition-colors group">
                            {t('history.cta')} <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </Link>
                </motion.div>
            </div>
            <style>{`
          .stroke-text-white {
            -webkit-text-stroke: 2px rgba(255,255,255,0.5);
          }
        `}</style>
        </section>
    );
});
