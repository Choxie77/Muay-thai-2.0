import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import {
    Trophy,
    MapPin,
    Clock,
    Shield,
    Zap,
    Target,
    ArrowRight,
    Instagram,
    Facebook,
    Youtube,
    Dumbbell,
    Plus,
    Minus,
    ChevronRight,
    Check,
    X,
    Calendar,
    Users
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { TestimonialSlider } from '../components/TestimonialSlider';
import { JourneyTimeline } from '../components/JourneyTimeline';
import { NextIntakeBanner } from '../components/NextIntakeBanner';
import { BookingModal } from '../components/BookingModal';
import { SocialProofSection } from '../components/SocialProofSection';
import { TrustedPartnersMarquee } from '../components/TrustedPartnersMarquee';
import { VideoSelectionModal, ChampionData } from '../components/VideoSelectionModal';
import { useLanguage } from '../contexts/LanguageContext';

// --- Local Components (can be further split if needed) ---

interface FeatureCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
    index: number;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative p-8 border border-muay-bone/10 bg-muay-charcoal/50 hover:bg-muay-charcoal transition-colors duration-300"
        >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="font-display text-6xl font-bold">0{index + 1}</span>
            </div>

            <div className="mb-6 text-muay-red group-hover:text-white transition-colors duration-300 transform group-hover:-translate-y-1">
                {icon}
            </div>

            <h3 className="font-display font-bold text-2xl text-muay-bone mb-4 uppercase group-hover:text-muay-red transition-colors">
                {title}
            </h3>

            <p className="font-sans text-muay-dim text-sm leading-relaxed group-hover:text-muay-bone/80 transition-colors">
                {description}
            </p>

            {/* Hover decoration */}
            <div className="absolute bottom-0 left-0 w-0 h-1 bg-muay-gradient group-hover:w-full transition-all duration-300 ease-out" />
        </motion.div>
    );
};

const SectionHeader = ({ title, subtitle }: { title: string, subtitle: string }) => (
    <div className="mb-16 border-l-4 border-muay-red pl-6">
        <motion.h4
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-muay-red font-sans font-semibold tracking-widest uppercase text-xs mb-2"
        >
            {subtitle}
        </motion.h4>
        <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-4xl md:text-5xl text-muay-bone uppercase"
        >
            {title}
        </motion.h2>
    </div>
);

const Hero = () => {
    const { scrollY } = useScroll();
    const { t } = useLanguage();
    const y = useTransform(scrollY, [0, 500], [0, 150]);
    const opacity = useTransform(scrollY, [0, 300], [1, 0]);
    const scale = useTransform(scrollY, [0, 500], [1, 1.1]);

    return (
        <div className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-black">
            {/* Background Image with Parallax */}
            <motion.div
                style={{ y, scale, opacity }}
                className="absolute inset-0 z-0"
            >
                <div className="absolute inset-0 bg-gradient-to-t from-muay-black via-muay-black/50 to-transparent z-10" />
                <div className="absolute inset-0 bg-muay-red/20 mix-blend-overlay z-10" />
                <img
                    src="/images/hero-image.png"
                    alt="Muay Thai Fighter executing flying knee"
                    loading="eager"
                    className="w-full h-full object-cover object-center md:object-right-top grayscale contrast-125 brightness-75 transition-all duration-500"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
            </motion.div>

            {/* Grid Overlay */}
            <div className="absolute inset-0 z-10 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

            {/* Content */}
            <div className="relative z-20 max-w-7xl mx-auto px-6 w-full mt-20">
                {/* Subtitle */}
                {/* Subtitle */}
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="text-muay-red font-sans font-semibold tracking-[0.2em] text-sm md:text-base mb-4 flex items-center gap-2"
                >
                    <span className="w-8 h-[2px] bg-muay-gradient inline-block"></span>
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
};



const TrainingSection = () => {
    const { t } = useLanguage();
    return (
        <section id="training" className="py-24 relative bg-transparent">
            <div className="max-w-7xl mx-auto px-6">
                <SectionHeader title={t('training.title')} subtitle={t('training.subtitle')} />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <FeatureCard
                        index={0}
                        icon={<Target size={32} />}
                        title={t('training.beginner_title')}
                        description={t('training.beginner_desc')}
                    />
                    <FeatureCard
                        index={1}
                        icon={<Zap size={32} />}
                        title={t('training.advanced_title')}
                        description={t('training.advanced_desc')}
                    />
                    <FeatureCard
                        index={2}
                        icon={<Dumbbell size={32} />}
                        title={t('training.strength_title')}
                        description={t('training.strength_desc')}
                    />
                    <FeatureCard
                        index={3}
                        icon={<Trophy size={32} />}
                        title={t('training.camp_title')}
                        description={t('training.camp_desc')}
                    />
                </div>
            </div>
        </section>
    );
};

const TheDailyGrind = () => {
    const { t } = useLanguage();
    const schedule = [
        { time: "7:00 AM", activity: t('daily.run') },
        { time: "08:00 AM - 10:00 AM", activity: t('daily.morning') },
        { time: "12:00 PM", activity: t('daily.lunch') },
        { time: "15:00 PM - 17:00 PM", activity: t('daily.afternoon') },
        { time: "17:30 PM", activity: t('daily.strength') }
    ];

    return (
        <section id="daily-grind" className="py-24 bg-transparent relative overflow-hidden">
            {/* Background Texture */}
            <div className="absolute inset-0 opacity-5 pointer-events-none">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
            </div>

            <div className="max-w-4xl mx-auto px-6 relative z-10">
                <SectionHeader title={t('daily.title')} subtitle={t('daily.subtitle')} />

                <div className="relative mt-16">
                    {/* Vertical Line */}
                    <div className="absolute left-[8px] md:left-1/2 top-4 bottom-4 w-[1px] bg-muay-red/50 md:-translate-x-1/2"></div>

                    <div className="space-y-12">
                        {schedule.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className={`relative flex flex-col md:flex-row items-start md:items-center gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''
                                    }`}
                            >
                                {/* Time (Desktop: Alternating sides) */}
                                <div className={`w-full md:w-1/2 flex ${index % 2 === 0 ? 'md:justify-start' : 'md:justify-end'} pl-8 md:pl-0`}>
                                    <span className="font-display font-bold text-xl md:text-2xl text-[#D4AF37] uppercase tracking-wider">
                                        {item.time}
                                    </span>
                                </div>

                                {/* Center Dot */}
                                <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-muay-black border-2 border-muay-red rounded-full md:-translate-x-1/2 z-10 mt-1 md:mt-0">
                                    <div className="absolute inset-0 m-1 bg-muay-red rounded-full animate-pulse"></div>
                                </div>

                                {/* Activity Content */}
                                <div className={`w-full md:w-1/2 pl-8 md:pl-0 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'}`}>
                                    <h4 className="font-sans font-medium text-lg md:text-xl text-white/90">
                                        {item.activity}
                                    </h4>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

const DualSection = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const { t } = useLanguage();

    return (
        <section id="history" className="py-0 relative flex flex-col md:flex-row h-auto md:h-[80vh]">
            {/* Left: Image */}
            <div className="w-full md:w-1/2 relative h-[50vh] md:h-full overflow-hidden group">
                <div className="absolute inset-0 bg-muay-red/30 mix-blend-multiply z-10 group-hover:bg-transparent transition-colors duration-700" />
                <img
                    src="/images/stadium-glory.png"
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
};

const FightersGrid = () => {
    const { t } = useLanguage();
    const [selectedChampion, setSelectedChampion] = useState<ChampionData | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleOpenModal = (champion: ChampionData) => {
        setSelectedChampion(champion);
        setIsModalOpen(true);
    };

    const fighters: (ChampionData & { nickname: string, img: string, stats: any })[] = [
        {
            name: "Malaipet 'The Diamond' Sasiprapa",
            nickname: t('fighters.saksri_nick'), // Keeping translation key for nickname or using fallback? User prompt implies specific names. Let's use the prompt's name structure but keep nickname field if needed for UI.
            img: "/images/champion-malaipet.png",
            stats: { fights: "200+", wins: "150", titles: t('fighters.saksri_title') },
            highlights: [
                {
                    "title": "The Diamond - Career Highlights",
                    "url": "https://www.youtube.com/watch?v=qAsFH0lDB0s"
                },
                {
                    "title": "vs. Sean Kearney (World Stand Off)",
                    "url": "https://www.youtube.com/watch?v=9tZ2DH-R6vw"
                },
                {
                    "title": "Lion Fight 23 Main Event",
                    "url": "https://www.youtube.com/watch?v=TxnnaWBzCJg"
                }
            ]
        },
        {
            name: "Rungravee Sasiprapa",
            nickname: t('fighters.rungravee_nick'),
            img: "/images/champion-rungravee.png",
            stats: { fights: "180+", wins: "135", titles: t('fighters.rungravee_title') },
            highlights: [
                {
                    "title": "Aggressive Style Highlights",
                    "url": "https://www.youtube.com/watch?v=GR2DseUgQ8A"
                },
                {
                    "title": "UK Classic vs. Damien Trainor",
                    "url": "https://www.youtube.com/watch?v=r8k5NIozGIs"
                },
                {
                    "title": "Training Session with Saenchai",
                    "url": "https://www.youtube.com/watch?v=02-Ievphgj8"
                }
            ]
        },
        {
            name: "Nakrob Fairtex", // formerly Kaensuan Sasiprapa
            nickname: t('fighters.thongchai_nick'),
            img: "/images/champion-nakrob.png",
            stats: { fights: "250+", wins: "190", titles: t('fighters.thongchai_title') },
            highlights: [
                {
                    "title": "Modern Era Highlights",
                    "url": "https://www.youtube.com/watch?v=VRcWDwgAToU"
                },
                {
                    "title": "ONE Friday Fights KO",
                    "url": "https://www.youtube.com/watch?v=tyTZsGidsRE"
                },
                {
                    "title": "Wild Battle vs. Jaosuayai",
                    "url": "https://www.youtube.com/watch?v=ikaHXWU3xAM"
                }
            ]
        }
    ];

    return (
        <section id="fighters" className="py-24 bg-transparent relative overflow-hidden">
            {/* Decorative Background */}
            <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] mix-blend-overlay"></div>
            </div>
            {/* Decorative Lines */}
            <div className="absolute top-0 left-1/4 w-[1px] h-full bg-white/5" />
            <div className="absolute top-0 right-1/4 w-[1px] h-full bg-white/5" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16">
                    <SectionHeader title={t('fighters.title')} subtitle={t('fighters.subtitle')} />
                    <button className="mb-16 md:mb-0 px-6 py-3 border border-muay-bone/20 text-muay-bone font-display uppercase tracking-widest hover:bg-muay-gradient hover:border-transparent transition-all duration-300">
                        {t('fighters.cta')}
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {fighters.map((fighter, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.2 }}
                            className="group relative flex flex-col h-full bg-muay-charcoal border border-muay-bone/10 transition-transform duration-500 hover:scale-[1.02] hover:border-muay-red/50"
                        >
                            {/* Image Section */}
                            <div className="relative h-[450px] overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-t from-muay-black via-transparent to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
                                <img
                                    src={fighter.img}
                                    alt={fighter.name}
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-cover transition-transform duration-700 ease-out grayscale group-hover:grayscale-0 group-hover:scale-110"
                                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                                />

                                {/* Hover Overlay Button */}
                                <div className="absolute inset-0 flex items-center justify-center z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-[2px]">
                                    <button
                                        onClick={() => handleOpenModal(fighter)}
                                        className="flex items-center gap-3 px-6 py-3 bg-muay-red text-white font-display font-bold uppercase tracking-wider transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 border border-transparent hover:bg-white hover:text-muay-red"
                                    >
                                        <Zap size={20} className="fill-current" /> {t('fighters.watch')}
                                    </button>
                                </div>
                            </div>

                            {/* Info & Stats Section */}
                            <div className="flex-1 p-8 flex flex-col justify-end bg-muay-charcoal relative z-20">
                                <div className="mb-6 border-b border-white/10 pb-6">
                                    <h4 className="font-sans text-muay-red font-bold text-sm tracking-widest uppercase mb-1">{fighter.nickname}</h4>
                                    <h3 className="font-display font-bold text-4xl text-white uppercase leading-none">{fighter.name}</h3>
                                </div>

                                <div className="grid grid-cols-3 gap-4">
                                    <div className="text-center md:text-left">
                                        <span className="block font-sans text-muay-dim text-xs uppercase tracking-wider mb-1">{t('fighters.fights')}</span>
                                        <span className="font-display font-bold text-xl text-muay-bone">{fighter.stats.fights}</span>
                                    </div>
                                    <div className="text-center md:text-left">
                                        <span className="block font-sans text-muay-dim text-xs uppercase tracking-wider mb-1">{t('fighters.wins')}</span>
                                        <span className="font-display font-bold text-xl text-muay-bone">{fighter.stats.wins}</span>
                                    </div>
                                    <div className="text-center md:text-left">
                                        <span className="block font-sans text-muay-dim text-xs uppercase tracking-wider mb-1">{t('fighters.titles')}</span>
                                        <span className="font-display font-bold text-xl text-muay-red leading-tight text-sm">{fighter.stats.titles}</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <VideoSelectionModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                champion={selectedChampion}
            />
        </section>
    );
};


const FAQItem = ({ question, answer, isOpen, onClick }: { question: string, answer: string, isOpen: boolean, onClick: () => void, key?: string }) => {
    return (
        <motion.div
            initial={false}
            className={`bg-[#1a1a1a] border border-[#333] border-l-4 ${isOpen ? 'border-l-muay-red' : 'border-l-[#333] hover:border-l-muay-red'} p-6 transition-all duration-300 cursor-pointer group`}
            onClick={onClick}
        >
            <div className="flex items-center justify-between">
                <h3 className="font-display font-bold text-lg text-white uppercase tracking-wider group-hover:text-muay-red transition-colors">
                    {question}
                </h3>
                <ChevronRight
                    className={`text-muay-red transition-transform duration-300 ${isOpen ? 'rotate-90' : ''}`}
                    size={20}
                />
            </div>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0, marginTop: 0 }}
                        animate={{ height: "auto", opacity: 1, marginTop: 16 }}
                        exit={{ height: 0, opacity: 0, marginTop: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                    >
                        <p className="font-sans text-stone-400 text-sm leading-relaxed border-t border-[#333] pt-4">
                            {answer}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

const FighterFAQ = () => {
    const [openIndex, setOpenIndex] = useState<string | null>(null);
    const { t } = useLanguage();

    const toggleQuestion = (id: string) => {
        setOpenIndex(openIndex === id ? null : id);
    };

    const logisticsQuestions = [
        { id: "visa", q: t('faq.q_visa'), a: t('faq.a_visa') },
        { id: "pickup", q: t('faq.q_pickup'), a: t('faq.a_pickup') },
        { id: "payment", q: t('faq.q_payment'), a: t('faq.a_payment') },
        { id: "insurance", q: t('faq.q_insurance'), a: t('faq.a_insurance') }
    ];

    const trainingQuestions = [
        { id: "gear", q: t('faq.q_gear'), a: t('faq.a_gear') },
        { id: "exp", q: t('faq.q_exp'), a: t('faq.a_exp') },
        { id: "scooter", q: t('faq.q_scooter'), a: t('faq.a_scooter') },
        { id: "room", q: t('faq.q_room'), a: t('faq.a_room') }
    ];

    return (
        <section id="faq" className="py-24 bg-transparent relative overflow-hidden">
            {/* Background Texture */}
            <div className="absolute inset-0 opacity-5 pointer-events-none">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] mix-blend-overlay"></div>
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="flex flex-col items-center mb-16 text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="font-display font-bold text-6xl md:text-8xl text-muay-bone uppercase leading-none tracking-tight mb-4"
                    >
                        {t('faq.title').split(' ')[0]} <span className="text-muay-red">{t('faq.title').split(' ').slice(1).join(' ')}</span>
                    </motion.h2>
                    <p className="font-sans text-muay-dim text-lg max-w-2xl">
                        {t('faq.subtitle')}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                    {/* Left Column: Logistics */}
                    <div className="space-y-4">
                        <h3 className="font-display font-bold text-2xl text-muay-bone uppercase mb-6 flex items-center gap-3">
                            <span className="w-8 h-1 bg-muay-red"></span> {t('faq.logistics')}
                        </h3>
                        {logisticsQuestions.map((item) => (
                            <FAQItem
                                key={item.id}
                                question={item.question || item.q}
                                answer={item.answer || item.a}
                                isOpen={openIndex === item.id}
                                onClick={() => toggleQuestion(item.id)}
                            />
                        ))}
                    </div>

                    {/* Right Column: Training */}
                    <div className="space-y-4">
                        <h3 className="font-display font-bold text-2xl text-muay-bone uppercase mb-6 flex items-center gap-3 md:justify-end">
                            {t('faq.training')} <span className="w-8 h-1 bg-muay-red"></span>
                        </h3>
                        {trainingQuestions.map((item) => (
                            <FAQItem
                                key={item.id}
                                question={item.question || item.q}
                                answer={item.answer || item.a}
                                isOpen={openIndex === item.id}
                                onClick={() => toggleQuestion(item.id)}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

const ContactSection = () => {
    const { t } = useLanguage();
    const containerRef = useRef(null);
    const isInView = useInView(containerRef, { once: true, margin: "200px" });
    const [isMapLoaded, setIsMapLoaded] = useState(false);

    return (
        <section id="contact" className="bg-transparent relative border-t border-muay-bone/10">
            <div className="grid grid-cols-1 lg:grid-cols-2">
                {/* Map Area */}
                <div ref={containerRef} className="h-[400px] lg:h-full bg-muay-black relative group overflow-hidden flex items-center justify-center">
                    {/* Placeholder / Loading State */}
                    <div className={`absolute inset-0 z-0 flex items-center justify-center bg-muay-black transition-opacity duration-500 ${isMapLoaded ? 'opacity-0' : 'opacity-100'}`}>
                        <img
                            src="/images/map-placeholder.png"
                            alt="Map Placeholder"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {isInView && (
                        <iframe
                            width="100%"
                            height="100%"
                            className={`absolute inset-0 w-full h-full grayscale invert brightness-90 contrast-125 opacity-70 hover:opacity-100 hover:invert-0 hover:grayscale-0 transition-all duration-500 ${isMapLoaded ? 'visible' : 'invisible'}`}
                            frameBorder="0"
                            title="Sasiprapa Gym Location"
                            marginHeight={0}
                            marginWidth={0}
                            scrolling="no"
                            src="https://maps.google.com/maps?q=401+Lat+Phrao+130,+Khlong+Chan,+Bang+Kapi,+Bangkok+10240&t=&z=15&ie=UTF8&iwloc=&output=embed"
                            loading="lazy"
                            onLoad={() => setIsMapLoaded(true)}
                        >
                        </iframe>
                    )}
                </div>

                {/* Info Area */}
                <div className="p-12 lg:p-24 flex flex-col justify-between">
                    <div>
                        <h2 className="font-display font-bold text-5xl text-muay-bone uppercase mb-12">
                            {t('contact.join')} <span className="text-muay-red">{t('contact.family')}</span>
                        </h2>

                        <div className="space-y-8">
                            <div className="flex items-start gap-6 group">
                                <div className="p-3 bg-muay-black border border-muay-bone/20 group-hover:border-muay-red transition-colors">
                                    <MapPin className="text-muay-bone group-hover:text-muay-red" />
                                </div>
                                <div>
                                    <h4 className="font-display font-bold text-xl text-muay-bone uppercase mb-2">{t('contact.location_title')}</h4>
                                    <p className="font-sans text-muay-dim">
                                        401 Lat Phrao 130, Khlong Chan,<br />Bang Kapi, Bangkok 10240
                                    </p>
                                    <a
                                        href="https://www.google.com/maps/dir/?api=1&destination=401+Lat+Phrao+130,+Khlong+Chan,+Bang+Kapi,+Bangkok+10240"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 mt-3 text-sm font-display font-bold text-muay-red hover:text-white transition-colors uppercase tracking-wider"
                                    >
                                        {t('contact.directions')} <ArrowRight size={16} />
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-6 group">
                                <div className="p-3 bg-muay-black border border-muay-bone/20 group-hover:border-muay-red transition-colors">
                                    <Clock className="text-muay-bone group-hover:text-muay-red" />
                                </div>
                                <div>
                                    <h4 className="font-display font-bold text-xl text-muay-bone uppercase mb-2">{t('contact.hours_title')}</h4>
                                    <p className="font-sans text-muay-dim">
                                        {t('contact.hours_days')}<br />
                                        {t('contact.hours_closed')}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6 group">
                                <div className="p-3 bg-muay-black border border-muay-bone/20 group-hover:border-muay-red transition-colors">
                                    <Zap className="text-muay-bone group-hover:text-muay-red" />
                                </div>
                                <div>
                                    <h4 className="font-display font-bold text-xl text-muay-bone uppercase mb-2">{t('contact.contact_title')}</h4>
                                    <p className="font-sans text-muay-dim">
                                        +66 2 123 4567<br />
                                        info@sasiprapagym.com
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-16 pt-8 border-t border-muay-bone/10 flex gap-6">
                        <a href="https://www.instagram.com/sasiprapa_gym/?hl=en" target="_blank" rel="noopener noreferrer" className="p-2 bg-muay-black hover:bg-muay-gradient text-muay-bone hover:text-white transition-all"><Instagram /></a>
                        <a href="https://www.facebook.com/sasiprapamuaythai/?locale=th_TH" target="_blank" rel="noopener noreferrer" className="p-2 bg-muay-black hover:bg-muay-gradient text-muay-bone hover:text-white transition-all"><Facebook /></a>
                        <a href="https://www.tiktok.com/@thakoonsasiprapa" target="_blank" rel="noopener noreferrer" className="p-2 bg-muay-black hover:bg-muay-gradient text-muay-bone hover:text-white transition-all">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="lucide lucide-tiktok"
                            >
                                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path>
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

const FacilitiesSection = () => {
    const { t } = useLanguage();
    // Staggered animation variants
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 30 },
        show: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: [0.16, 1, 0.3, 1]
            }
        }
    };

    return (
        <section id="facilities" className="py-24 bg-transparent relative">
            <div className="max-w-7xl mx-auto px-6">
                <SectionHeader title={t('facilities.title')} subtitle={t('facilities.subtitle')} />

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4 h-auto md:h-[600px] auto-rows-fr"
                >
                    {/* Block 1 (Large - Left) */}
                    <motion.div
                        variants={item}
                        className="md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-sm border border-muay-bone/10"
                    >
                        <div className="absolute inset-0 bg-gradient-to-t from-muay-black via-transparent to-transparent z-10 opacity-80" />
                        <img
                            src="/images/camp-room-authentic.jpg"
                            alt="Luxury Private AC Accommodation at Muay Thai Camp Bangkok"
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            onError={(e) => { e.currentTarget.style.display = 'none'; }}
                        />
                        <div className="absolute bottom-0 left-0 p-8 z-20">
                            <h3 className="font-display font-bold text-3xl md:text-4xl text-white uppercase mb-2">{t('facilities.room_title')}</h3>
                            <p className="font-sans text-muay-dim text-lg">{t('facilities.room_desc')}</p>
                        </div>
                    </motion.div>

                    {/* Block 2 (Medium - Top Right) */}
                    <motion.div
                        variants={item}
                        className="md:col-span-1 md:row-span-1 relative group overflow-hidden rounded-sm border border-muay-bone/10"
                    >
                        <div className="absolute inset-0 bg-gradient-to-t from-muay-black via-transparent to-transparent z-10 opacity-80" />
                        <img
                            src="/images/camp-food-authentic.jpg"
                            alt="Healthy Thai Food"
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            onError={(e) => { e.currentTarget.style.display = 'none'; }}
                        />
                        <div className="absolute bottom-0 left-0 p-6 z-20">
                            <h3 className="font-display font-bold text-2xl text-white uppercase mb-1">{t('facilities.fuel_title')}</h3>
                            <p className="font-sans text-muay-dim">{t('facilities.fuel_desc')}</p>
                        </div>
                    </motion.div>

                    {/* Block 3 (Medium - Bottom Right) */}
                    <motion.div
                        variants={item}
                        className="md:col-span-1 md:row-span-1 relative group overflow-hidden rounded-sm border border-muay-bone/10"
                    >
                        <div className="absolute inset-0 bg-gradient-to-t from-muay-black via-transparent to-transparent z-10 opacity-80" />
                        <img
                            src="/images/camp-visa-support-realistic.png"
                            alt="Visa Support"
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            onError={(e) => { e.currentTarget.style.display = 'none'; }}
                        />
                        <div className="absolute bottom-0 left-0 p-6 z-20">
                            <h3 className="font-display font-bold text-2xl text-white uppercase mb-1">{t('facilities.visa_title')}</h3>
                            <p className="font-sans text-muay-dim">{t('facilities.visa_desc')}</p>
                        </div>
                    </motion.div>

                </motion.div>
            </div>
        </section>
    );
};

const PackagesSection = ({ onDropIn }: { onDropIn: (title: string, price: string) => void }) => {
    const [pricingMode, setPricingMode] = useState<'daily' | 'camp'>('daily');
    const { t } = useLanguage();

    const dailyPackages = [
        {
            title: t('packages.dropin_title'),
            subtitle: t('packages.dropin_sub'),
            price: "500",
            currency: "THB",
            features: [t('features.gym_access'), t('features.group_training'), t('features.rental')],
            buttonText: t('packages.book_class'),
            highlight: false
        },
        {
            title: t('packages.pass_title'),
            subtitle: t('packages.pass_sub'),
            price: "4,500",
            currency: "THB",
            features: [t('features.validity'), t('features.shareable'), t('features.all_classes')],
            buttonText: t('packages.buy_pass'),
            highlight: false
        },
        {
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
            title: t('packages.fighter_title'),
            subtitle: t('packages.fighter_sub'),
            price: "15,000",
            currency: "THB / Month",
            features: [t('features.shared_room'), t('features.group_training'), t('features.gym_access')],
            buttonText: t('packages.join_camp'),
            highlight: false
        },
        {
            title: t('packages.standard_title'),
            subtitle: t('packages.standard_sub'),
            price: "35,000",
            currency: "THB / Month",
            features: [t('features.private_room'), t('features.group_training'), t('features.pickup')],
            buttonText: t('packages.book_standard'),
            highlight: true
        },
        {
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
        hidden: { opacity: 0, y: 30, scale: 0.95 },
        show: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: { type: "spring", stiffness: 40, damping: 15 }
        },
        exit: { opacity: 0, y: -20, scale: 0.95 }
    };

    return (
        <section
            id="packages"
            className="py-32 bg-muay-black relative overflow-hidden"
        >
            {/* Dynamic Background */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-muay-red/10 via-muay-black to-muay-black pointer-events-none" />
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 mix-blend-overlay pointer-events-none" />

            {/* Glowing Orbs for atmosphere */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-muay-red/20 rounded-full blur-[100px] pointer-events-none animate-pulse" style={{ animationDuration: '4s' }} />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-900/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <SectionHeader title={t('packages.title')} subtitle={t('packages.subtitle')} />
                </div>

                {/* Styled Toggle Switch */}
                <div className="flex justify-center mb-20">
                    <div className="bg-black/40 backdrop-blur-md p-1.5 rounded-full border border-white/10 relative flex shadow-2xl">
                        {/* Sliding Background */}
                        <motion.div
                            className="absolute top-1.5 bottom-1.5 bg-muay-red rounded-full z-0 shadow-[0_0_20px_rgba(220,38,38,0.5)]"
                            initial={false}
                            animate={{
                                left: pricingMode === 'daily' ? '6px' : '50%',
                                width: 'calc(50% - 6px)',
                                x: pricingMode === 'daily' ? 0 : 0
                            }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        />

                        <button
                            onClick={() => setPricingMode('daily')}
                            className={`relative z-10 px-10 py-4 rounded-full font-display font-bold uppercase tracking-widest text-sm transition-colors duration-300 flex items-center gap-3 ${pricingMode === 'daily' ? 'text-white' : 'text-muay-dim hover:text-white'}`}
                        >
                            <Calendar size={18} className={pricingMode === 'daily' ? 'text-white' : 'text-muay-dim'} />
                            {t('packages.toggle_daily')}
                        </button>
                        <button
                            onClick={() => setPricingMode('camp')}
                            className={`relative z-10 px-10 py-4 rounded-full font-display font-bold uppercase tracking-widest text-sm transition-colors duration-300 flex items-center gap-3 ${pricingMode === 'camp' ? 'text-white' : 'text-muay-dim hover:text-white'}`}
                        >
                            <Users size={18} className={pricingMode === 'camp' ? 'text-white' : 'text-muay-dim'} />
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
                            className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10 items-stretch"
                        >
                            {currentPackages.map((pkg, idx) => (
                                <motion.div
                                    key={pkg.title}
                                    variants={cardVariants}
                                    whileHover={{ y: -10, transition: { duration: 0.3 } }}
                                    className={`relative p-8 lg:p-10 flex flex-col h-full transition-all duration-300 group overflow-hidden
                                        ${pkg.highlight
                                            ? 'md:-mt-8 md:-mb-8 z-20 bg-muay-charcoal/80 border-muay-red/50 shadow-[0_0_50px_rgba(220,38,38,0.15)] rounded-2xl'
                                            : 'bg-muay-charcoal/30 border-white/5 hover:border-white/10 hover:bg-muay-charcoal/50 rounded-xl'
                                        } border backdrop-blur-xl`}
                                >
                                    {/* Highlihght Badge */}
                                    {pkg.highlight && (
                                        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-muay-red to-transparent opacity-80" />
                                    )}

                                    {/* Background Noise for Cards */}
                                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 pointer-events-none" />

                                    <div className="relative z-10">
                                        <h3 className={`font-display font-bold text-2xl uppercase mb-2 ${pkg.highlight ? 'text-muay-red' : 'text-white/70'}`}>
                                            {pkg.title}
                                        </h3>
                                        <div className="font-sans font-medium text-muay-dim text-sm tracking-widest uppercase mb-8 h-6">
                                            {pkg.subtitle}
                                        </div>

                                        <div className="mb-10 flex items-baseline gap-2">
                                            <span className={`font-display font-bold text-5xl lg:text-6xl tracking-tight ${pkg.highlight ? 'text-white' : 'text-white/90'}`}>
                                                {pkg.price}
                                            </span>
                                            <div className="flex flex-col items-start leading-none">
                                                <span className="text-muay-dim text-[0.6rem] uppercase tracking-wider font-bold">THB</span>
                                                {pkg.currency.includes('/') && <span className="text-muay-dim text-[0.6rem] uppercase tracking-wider font-bold">/ Month</span>}
                                            </div>
                                        </div>

                                        {/* Divider */}
                                        <div className={`h-px w-full mb-8 ${pkg.highlight ? 'bg-gradient-to-r from-muay-red/50 to-transparent' : 'bg-white/10'}`} />

                                        <ul className="space-y-5 mb-10 flex-grow">
                                            {pkg.features.map((feature, i) => (
                                                <li key={i} className="flex items-center gap-4 group/item">
                                                    <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${pkg.highlight ? 'bg-muay-red text-white' : 'bg-white/10 text-muay-dim group-hover/item:text-white transition-colors'}`}>
                                                        <Check size={14} strokeWidth={3} />
                                                    </div>
                                                    <span className={`${pkg.highlight ? 'text-white' : 'text-muay-dim group-hover/item:text-white/80 transition-colors'} font-sans text-sm md:text-base`}>
                                                        {feature}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>

                                        <motion.button
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            onClick={() => {
                                                if (pricingMode === 'daily') {
                                                    onDropIn(pkg.title, `${pkg.price} ${pkg.currency}`);
                                                } else {
                                                    window.location.href = '/book';
                                                }
                                            }}
                                            className={`w-full py-4 font-display font-bold uppercase tracking-widest text-sm transition-all duration-300 relative overflow-hidden group/btn
                                                ${pkg.highlight
                                                    ? 'bg-muay-red text-white shadow-[0_10px_30px_rgba(220,38,38,0.3)] hover:shadow-[0_10px_40px_rgba(220,38,38,0.5)]'
                                                    : 'bg-white/5 text-white hover:bg-white hover:text-muay-black border border-white/10 hover:border-white'
                                                } rounded-lg`}
                                        >
                                            <span className="relative z-10 flex items-center justify-center gap-2">
                                                {pkg.buttonText} <ArrowRight size={16} className={`transition-transform duration-300 group-hover/btn:translate-x-1 ${pkg.highlight ? '' : 'text-muay-red group-hover/btn:text-muay-black'}`} />
                                            </span>

                                            {/* Shine Effect */}
                                            {pkg.highlight && (
                                                <div className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12" />
                                            )}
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
};

const VisaSection = () => {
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
                            <Link to="/living-in-bangkok">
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
                            className="w-full max-w-xl object-contain drop-shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

const ComparisonMatrix = () => {
    const { t } = useLanguage();
    const features = [
        { label: t('comparison.label.trainers'), sasiprapa: t('comparison.sasi.trainers'), generic: t('comparison.gen.trainers') },
        { label: t('comparison.label.focus'), sasiprapa: t('comparison.sasi.focus'), generic: t('comparison.gen.focus') },
        { label: t('comparison.label.visa'), sasiprapa: t('comparison.sasi.visa'), generic: t('comparison.gen.visa') },
        { label: t('comparison.label.crowd'), sasiprapa: t('comparison.sasi.crowd'), generic: t('comparison.gen.crowd') }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -20 },
        show: {
            opacity: 1,
            x: 0,
            transition: { type: "spring", stiffness: 50 }
        }
    };

    const checkVariants = {
        hidden: { scale: 0, opacity: 0 },
        show: {
            scale: 1,
            opacity: 1,
            transition: {
                type: "spring",
                stiffness: 200,
                damping: 15,
                delay: 0.2
            }
        }
    };

    const xVariants = {
        hidden: { opacity: 0, rotate: -45 },
        show: {
            opacity: 0.5,
            rotate: 0,
            transition: { duration: 0.4 }
        },
        hover: {
            x: [0, -2, 2, -2, 2, 0],
            opacity: 1,
            color: "#dc2626", // red-600
            transition: { duration: 0.4 }
        }
    };

    const titleLeftVariants = {
        hidden: { x: -50, opacity: 0 },
        show: { x: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } }
    };

    const titleRightVariants = {
        hidden: { x: 50, opacity: 0 },
        show: { x: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } }
    };

    const titleCenterVariants = {
        hidden: { scale: 0, opacity: 0 },
        show: { scale: 1, opacity: 1, transition: { type: "spring", stiffness: 200, delay: 0.3 } }
    };

    const tagVariants = {
        hidden: { y: -20, opacity: 0 },
        show: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100, delay: 0.5 } }
    };

    return (
        <section className="py-24 bg-[#1a1a1a] relative overflow-hidden">
            <div className="absolute inset-0 bg-muay-red/5 mix-blend-overlay pointer-events-none" />

            <div className="max-w-5xl mx-auto px-6 relative z-10">
                <div className="text-center mb-16 overflow-hidden">
                    <motion.div
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        className="font-display font-bold text-3xl md:text-5xl text-white uppercase tracking-tight flex flex-col md:flex-row items-center justify-center gap-2 md:gap-4"
                    >
                        <motion.span variants={titleLeftVariants}>
                            {t('comparison.title_1')}
                        </motion.span>
                        <motion.span variants={titleCenterVariants} className="text-muay-red text-4xl md:text-6xl">
                            {t('comparison.title_vs')}
                        </motion.span>
                        <motion.span variants={titleRightVariants}>
                            {t('comparison.title_2')}
                        </motion.span>
                    </motion.div>
                </div>

                <div className="overflow-x-auto pb-8 -mx-6 px-6 md:mx-0 md:px-0 scrollbar-hide">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-0 min-w-[600px] md:min-w-0">
                        {/* Sasiprapa Column */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="bg-[#0f0f0f] border-2 border-muay-red relative p-8 md:p-12 shadow-[0_0_50px_rgba(220,0,0,0.2)] z-10 md:rounded-l-lg md:rounded-r-none rounded-lg overflow-hidden group/card"
                        >
                            {/* Subtle pulse effect */}
                            <div className="absolute inset-0 bg-muay-red/5 animate-pulse pointer-events-none" />

                            <motion.div
                                variants={tagVariants}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true }}
                                className="absolute top-0 right-0 bg-muay-red text-white text-xs font-bold px-4 py-2 uppercase tracking-widest rounded-bl-lg z-10"
                            >
                                {t('comparison.sasi_tag')}
                            </motion.div>
                            <h3 className="font-display font-bold text-3xl text-white uppercase mb-12 text-center relative z-10">
                                {t('comparison.sasi_title')} <span className="block text-muay-red text-sm tracking-widest mt-2 opacity-80">{t('comparison.sasi_sub')}</span>
                            </h3>

                            <motion.div
                                variants={containerVariants}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true }}
                                className="space-y-8 relative z-10"
                            >
                                {features.map((item, idx) => (
                                    <motion.div
                                        key={idx}
                                        variants={itemVariants}
                                        whileHover={{ scale: 1.02, x: 5 }}
                                        className="flex flex-col items-center text-center border-b border-white/5 pb-6 last:border-0 last:pb-0 transition-colors hover:bg-white/5 rounded-lg p-2 -mx-2"
                                    >
                                        <span className="font-sans text-muay-dim text-xs uppercase tracking-widest mb-2 opacity-60">{item.label}</span>
                                        <div className="flex items-center justify-center gap-3 text-white font-display font-bold text-xl uppercase">
                                            <motion.div
                                                variants={checkVariants}
                                                className="p-1 rounded-full bg-green-500/20 text-green-500 shrink-0"
                                            >
                                                <Check size={20} strokeWidth={3} />
                                            </motion.div>
                                            {item.sasiprapa}
                                        </div>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </motion.div>

                        {/* Generic Column */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2, duration: 0.6 }}
                            className="bg-muay-charcoal/20 border border-muay-bone/10 p-8 md:p-12 md:rounded-r-lg md:rounded-l-none rounded-lg grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                        >
                            <h3 className="font-display font-bold text-3xl text-muay-dim uppercase mb-12 text-center">
                                {t('comparison.generic_title')} <span className="block text-muay-dim/50 text-sm tracking-widest mt-2">{t('comparison.generic_sub')}</span>
                            </h3>

                            <motion.div
                                variants={containerVariants}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true }}
                                className="space-y-8"
                            >
                                {features.map((item, idx) => (
                                    <motion.div
                                        key={idx}
                                        variants={itemVariants}
                                        whileHover="hover"
                                        className="flex flex-col items-center text-center border-b border-white/5 pb-6 last:border-0 last:pb-0 group/item"
                                    >
                                        <span className="font-sans text-muay-dim/50 text-xs uppercase tracking-widest mb-2 opacity-40">{item.label}</span>
                                        <div className="flex items-center justify-center gap-3 text-muay-dim font-display font-bold text-xl uppercase group-hover/item:text-muay-bone transition-colors">
                                            <motion.div
                                                variants={xVariants}
                                                className="p-1 rounded-full bg-muay-red/10 shrink-0"
                                            >
                                                <X size={20} strokeWidth={3} />
                                            </motion.div>
                                            <span className="line-through decoration-muay-red/50 decoration-2">{item.generic}</span>
                                        </div>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export const Home = () => {
    const [bookingModal, setBookingModal] = useState<{ open: boolean; title: string; price: string }>({
        open: false,
        title: '',
        price: ''
    });

    const openDropIn = (title: string, price: string) => {
        setBookingModal({ open: true, title, price });
    };

    return (
        <>
            <Hero />
            <TrustedPartnersMarquee />

            <DualSection />
            <FightersGrid />
            <FacilitiesSection />
            <JourneyTimeline />
            {/* Comparison Section - Temporarily Removed */}
            {/* <ComparisonMatrix /> */}
            <PackagesSection onDropIn={openDropIn} />
            <VisaSection />
            <FighterFAQ />
            <TestimonialSlider />
            <SocialProofSection />
            <NextIntakeBanner />
            <ContactSection />

            <BookingModal
                isOpen={bookingModal.open}
                onClose={() => setBookingModal({ ...bookingModal, open: false })}
                title={bookingModal.title}
                price={bookingModal.price}
            />
        </>
    );
};
