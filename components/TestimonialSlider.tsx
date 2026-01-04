import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const FlagUK = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 30" width="24" height="12">
        <clipPath id="s">
            <path d="M0,0 v30 h60 v-30 z" />
        </clipPath>
        <clipPath id="t">
            <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
        </clipPath>
        <g clipPath="url(#s)">
            <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
            <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fcf8ed" strokeWidth="6" />
            <path d="M0,0 L60,30 M60,0 L0,30" clipPath="url(#t)" stroke="#C8102E" strokeWidth="4" />
            <path d="M30,0 v30 M0,15 h60" stroke="#fcf8ed" strokeWidth="10" />
            <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
        </g>
    </svg>
);

const FlagUSA = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 741 390" width="24" height="12">
        <rect width="741" height="390" fill="#B22234" />
        <path d="M0,45h741M0,105h741M0,165h741M0,225h741M0,285h741M0,345h741" stroke="#fcf8ed" strokeWidth="30" />
        <rect width="296.4" height="210" fill="#3C3B6E" />
        <g fill="#fcf8ed">
            <g id="s18">
                <g id="s9">
                    <g id="s5">
                        <g id="s4">
                            <path id="s" d="M247,175l16.43,-50.55l52.57,36.55l-63.3,-20.57l63.3,20.57h-65l-16.43,50.55z" transform="scale(0.0616) translate(163,130)" />
                            <use href="#s" x="42" />
                            <use href="#s" x="84" />
                            <use href="#s" x="126" />
                        </g>
                        <use href="#s" x="168" />
                    </g>
                    <use href="#s5" x="21" y="22" />
                    <use href="#s4" y="44" />
                </g>
                <use href="#s9" y="88" />
            </g>
            <use href="#s18" y="176" />
        </g>
    </svg>
);

const FlagJapan = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600" width="24" height="16">
        <rect fill="#fcf8ed" width="900" height="600" />
        <circle fill="#bc002d" cx="450" cy="300" r="180" />
    </svg>
);

const FlagCanada = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 320" width="24" height="12">
        <rect width="640" height="320" fill="#c00" />
        <rect width="320" height="320" x="160" fill="#fcf8ed" />
        <path fill="#c00" d="M320,53.3l26.7,64h45.3l-34.7,29.3L368,208l-48,16l-48-16l10.7-61.3L248,117.3h45.3z" transform="scale(0.8) translate(80, 40)" />
    </svg>
);

const FlagAustralia = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 320" width="24" height="12">
        <rect width="640" height="320" fill="#00008b" />
        <path d="M0,0l640,320M0,320L640,0" stroke="#fcf8ed" strokeWidth="60" />
        <g fill="#fcf8ed">
            <circle cx="160" cy="240" r="20" />
            <circle cx="480" cy="80" r="10" />
        </g>
    </svg>
);

import { useLanguage } from '../contexts/LanguageContext';

export const TestimonialSlider = React.memo(() => {
    const { t } = useLanguage();

    const testimonials = [
        {
            text: t('testimonials.review_1'),
            author: "James W.",
            country: "UK",
            flag: <FlagUK />,
        },
        {
            text: t('testimonials.review_2'),
            author: "Sarah L.",
            country: "USA",
            flag: <FlagUSA />,
        },
        {
            text: t('testimonials.review_3'),
            author: "Maria G.",
            country: "USA",
            flag: <FlagUSA />,
        },
        {
            text: t('testimonials.review_4'),
            author: "David R.",
            country: "Canada",
            flag: <FlagCanada />,
        },
        {
            text: t('testimonials.review_5'),
            author: "Kenji Y.",
            country: "Japan",
            flag: <FlagJapan />,
        }
    ];
    const containerRef = useRef<HTMLElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);
    const [isPaused, setIsPaused] = useState(false);
    const [activeDirection, setActiveDirection] = useState<'left' | 'right' | null>(null);
    const isInView = useInView(containerRef, { margin: "-20% 0px -20% 0px" });

    const scroll = (direction: 'left' | 'right') => {
        setActiveDirection(direction);
        setTimeout(() => setActiveDirection(null), 200);

        if (scrollRef.current) {
            const { current } = scrollRef;
            const scrollAmount = 400;
            if (direction === 'left') {
                current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
            } else {
                current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
            }
        }
    };

    useEffect(() => {
        let animationFrameId: number;

        const animateScroll = () => {
            if (scrollRef.current && !isPaused && isInView) {
                const { current } = scrollRef;
                // Slower speed for better readability
                current.scrollLeft += 0.5;

                // Check reset
                if (current.scrollLeft >= current.scrollWidth - current.clientWidth - 1) {
                    current.scrollLeft = 0;
                }
            }
            animationFrameId = requestAnimationFrame(animateScroll);
        };

        animationFrameId = requestAnimationFrame(animateScroll);

        return () => cancelAnimationFrame(animationFrameId);
    }, [isPaused, isInView]);

    return (
        <section
            ref={containerRef}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="py-24 bg-muay-black relative overflow-hidden border-t border-muay-bone/10"
        >
            <div className="max-w-7xl mx-auto px-6 mb-12 flex items-end justify-between">
                <div>
                    <h2 className="font-display font-bold text-3xl md:text-4xl text-muay-bone uppercase mb-2">
                        {t('testimonials.title')}
                    </h2>
                    <div className="w-16 h-1 bg-muay-red mb-6" />
                </div>

                <div className="flex gap-4 mb-4">
                    <button
                        onClick={() => scroll('left')}
                        className={`p-3 rounded-full border transition-all z-10 ${activeDirection === 'left'
                                ? 'bg-[#52affc] border-[#52affc] text-white scale-95'
                                : 'border-muay-red/20 text-muay-red hover:bg-muay-red hover:text-white active:scale-95'
                            }`}
                        aria-label="Scroll left"
                    >
                        <ChevronLeft size={24} />
                    </button>
                    <button
                        onClick={() => scroll('right')}
                        className={`p-3 rounded-full transition-all shadow-lg shadow-red-900/20 z-10 ${activeDirection === 'right'
                                ? 'bg-[#52affc] text-white scale-95'
                                : 'bg-muay-red text-white hover:bg-red-700 active:scale-95'
                            }`}
                        aria-label="Scroll right"
                    >
                        <ChevronRight size={24} />
                    </button>
                </div>
            </div>

            <div
                ref={scrollRef}
                className="flex overflow-x-auto gap-6 px-6 pb-12 snap-x snap-mandatory scrollbar-hide no-scrollbar"
                style={{ scrollBehavior: 'auto' }} // Set to auto to avoid fighting the JS scroll loop, buttons use scrollBy with smooth
            >
                {testimonials.map((t, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1, duration: 0.5 }}
                        className="flex-shrink-0 w-[350px] md:w-[400px] bg-[#202124] rounded-xl p-8 shadow-lg snap-center border border-white/5 hover:border-white/10 transition-colors"
                    >
                        <div className="flex gap-1 mb-4">
                            {[...Array(5)].map((_, idx) => (
                                <Star key={idx} size={16} className="fill-[#FBC02D] text-[#FBC02D]" />
                            ))}
                        </div>

                        <p className="font-sans text-[#e8eaed] text-base leading-relaxed mb-8 line-clamp-4 h-[6rem]">
                            "{t.text}"
                        </p>

                        <div className="flex items-center gap-4 mt-auto">
                            <div className="w-10 h-10 rounded-full bg-muay-dim/20 flex items-center justify-center font-bold text-muay-bone">
                                {t.author.charAt(0)}
                            </div>
                            <div>
                                <h4 className="font-display font-bold text-muay-bone text-sm">{t.author}</h4>
                                <div className="flex items-center gap-2 text-xs text-muay-dim">
                                    {t.flag} <span>{t.country}</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
                {/* Spacer for right padding */}
                <div className="w-6 flex-shrink-0" />
            </div>

            {/* Scrollbar hide utility */}
            <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
        </section>
    );
});
