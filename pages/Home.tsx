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
    X
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { TestimonialSlider } from '../components/TestimonialSlider';
import { JourneyTimeline } from '../components/JourneyTimeline';
import { NextIntakeBanner } from '../components/NextIntakeBanner';
import { BookingModal } from '../components/BookingModal';
import { SocialProofSection } from '../components/SocialProofSection';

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
                    className="w-full h-full object-cover object-right-top grayscale contrast-125 brightness-75"
                />
            </motion.div>

            {/* Grid Overlay */}
            <div className="absolute inset-0 z-10 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

            {/* Content */}
            <div className="relative z-20 max-w-7xl mx-auto px-6 w-full mt-20">
                {/* Subtitle */}
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="text-muay-red font-sans font-semibold tracking-[0.2em] text-sm md:text-base mb-4 flex items-center gap-2"
                >
                    <span className="w-8 h-[2px] bg-muay-gradient inline-block"></span>
                    BANGKOK, THAILAND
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
                    Forged in <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-muay-red to-red-600">The Ring</span>
                </motion.h1>

                {/* Content Block */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col md:flex-row gap-6 items-start md:items-center"
                >
                    <p className="font-sans text-muay-dim max-w-md text-lg leading-relaxed border-l-2 border-muay-red/50 pl-4">
                        Sasiprapa Gym represents the authentic soul of Muay Thai.
                        Discipline, technique, and the warrior spirit since 1965.
                    </p>

                    <Link to="/book">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="group relative bg-muay-bone text-muay-black px-8 py-4 font-display font-bold text-lg uppercase tracking-wider overflow-hidden"
                        >
                            <div className="absolute inset-0 w-full h-full bg-muay-gradient translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300 ease-out skew-x-[-20deg]" />
                            <span className="relative z-10 group-hover:text-white transition-colors flex items-center gap-2">
                                Start Journey <ArrowRight size={20} />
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
                <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-muay-dim">Scroll</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-muay-red to-transparent" />
            </motion.div>
        </div>
    );
};

const Marquee = () => {
    return (
        <div className="w-full bg-muay-gradient py-4 overflow-hidden border-y border-muay-bone/10 relative z-30">
            <div className="flex whitespace-nowrap animate-marquee">
                {[...Array(10)].map((_, i) => (
                    <div key={i} className="flex items-center gap-8 mx-4">
                        <span className="font-display font-bold text-2xl md:text-4xl text-muay-black uppercase italic">
                            Legacy of Champions
                        </span>
                        <Trophy className="text-muay-black/50" size={24} />
                        <span className="font-display font-bold text-2xl md:text-4xl text-transparent stroke-text uppercase italic">
                            Authentic Muay Thai
                        </span>
                        <Shield className="text-muay-black/50" size={24} />
                    </div>
                ))}
            </div>
            <style>{`
          .stroke-text {
            -webkit-text-stroke: 1px #0a0a0a;
          }
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee {
            animation: marquee 20s linear infinite;
          }
        `}</style>
        </div>
    );
};

const TrainingSection = () => {
    return (
        <section id="training" className="py-24 relative bg-transparent">
            <div className="max-w-7xl mx-auto px-6">
                <SectionHeader title="Discipline & Power" subtitle="Our Programs" />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <FeatureCard
                        index={0}
                        icon={<Target size={32} />}
                        title="Beginner Course"
                        description="Build the foundation. Learn proper stance, movement, and basic strikes in a controlled environment."
                    />
                    <FeatureCard
                        index={1}
                        icon={<Zap size={32} />}
                        title="Advanced Tactics"
                        description="For experienced Nak Muay. Focus on clinching, sparring IQ, and fight-ready conditioning."
                    />
                    <FeatureCard
                        index={2}
                        icon={<Dumbbell size={32} />}
                        title="Strength & Conditioning"
                        description="Traditional Thai-style conditioning mixed with modern sports science to build explosive power."
                    />
                    <FeatureCard
                        index={3}
                        icon={<Trophy size={32} />}
                        title="Fight Camp"
                        description="Full immersion. Live, eat, and train like a professional fighter preparing for the stadium."
                    />
                </div>
            </div>
        </section>
    );
};

const TheDailyGrind = () => {
    const schedule = [
        { time: "7:00 AM", activity: "Morning Run (Stadium/Park)." },
        { time: "08:00 AM - 10:00 AM", activity: "Morning Session (Clinch Focus, Technique)." },
        { time: "12:00 PM", activity: "Lunch & Recovery" },
        { time: "15:00 PM - 17:00 PM", activity: "The Grind (Heavy Bag, Pads, Sparring)." },
        { time: "17:30 PM", activity: "Strength & Conditioning (Optional)." }
    ];

    return (
        <section id="daily-grind" className="py-24 bg-transparent relative overflow-hidden">
            {/* Background Texture */}
            <div className="absolute inset-0 opacity-5 pointer-events-none">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
            </div>

            <div className="max-w-4xl mx-auto px-6 relative z-10">
                <SectionHeader title="The Daily Grind" subtitle="Routine of Champions" />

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

    return (
        <section id="history" className="py-0 relative flex flex-col md:flex-row h-auto md:h-[80vh]">
            {/* Left: Image */}
            <div className="w-full md:w-1/2 relative h-[50vh] md:h-full overflow-hidden group">
                <div className="absolute inset-0 bg-muay-red/30 mix-blend-multiply z-10 group-hover:bg-transparent transition-colors duration-700" />
                <img
                    src="https://images.unsplash.com/photo-1589187151645-7f6c2c5c5e1e?q=80&w=2000&auto=format&fit=crop"
                    alt="Vintage Muay Thai"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover grayscale contrast-125 transition-transform duration-700 group-hover:scale-105"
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
                        <span className="font-sans text-muay-red uppercase tracking-widest text-sm font-semibold">The Heritage</span>
                    </div>
                    <h2 className="font-display font-bold text-4xl md:text-5xl text-muay-bone mb-8 uppercase leading-tight">
                        Half a Century of <br /> <span className="text-muay-red">Stadium Glory</span>
                    </h2>
                    <p className="font-sans text-muay-dim text-lg leading-relaxed mb-8">
                        Sasiprapa is not just a gym; it is an institution. Founded by the legendary Chanai Pongsupha, we have produced champions across Rajadamnern and Lumpinee stadiums for decades.
                        Here, you don't just hit pads—you inherit a legacy.
                    </p>
                    <Link to="/about">
                        <button className="flex items-center gap-3 text-muay-bone font-display font-bold uppercase tracking-wider hover:text-muay-red transition-colors group">
                            Explore History <ArrowRight className="group-hover:translate-x-1 transition-transform" />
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
                    <SectionHeader title="Our Champions" subtitle="Hall of Fame" />
                    <button className="mb-16 md:mb-0 px-6 py-3 border border-muay-bone/20 text-muay-bone font-display uppercase tracking-widest hover:bg-muay-gradient hover:border-transparent transition-all duration-300">
                        View All Fighters
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        {
                            name: "Saksri Sasiprapa",
                            nickname: "The Jade Tiger",
                            img: "/images/champion1.png",
                            stats: { fights: "200+", wins: "150", titles: "Lumpinee Champion" }
                        },
                        {
                            name: "Rungravee",
                            nickname: "Diamond Elbow",
                            img: "/images/champion2.png",
                            stats: { fights: "180+", wins: "135", titles: "Rajadamnern Champion" }
                        },
                        {
                            name: "Thongchai",
                            nickname: "Iron Leg",
                            img: "/images/champion3.png",
                            stats: { fights: "250+", wins: "190", titles: "World Champion" }
                        }
                    ].map((fighter, idx) => (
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
                                />

                                {/* Hover Overlay Button */}
                                <div className="absolute inset-0 flex items-center justify-center z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-[2px]">
                                    <button className="flex items-center gap-3 px-6 py-3 bg-muay-red text-white font-display font-bold uppercase tracking-wider transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 border border-transparent hover:bg-white hover:text-muay-red">
                                        <Zap size={20} className="fill-current" /> Watch Highlights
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
                                        <span className="block font-sans text-muay-dim text-xs uppercase tracking-wider mb-1">Fights</span>
                                        <span className="font-display font-bold text-xl text-muay-bone">{fighter.stats.fights}</span>
                                    </div>
                                    <div className="text-center md:text-left">
                                        <span className="block font-sans text-muay-dim text-xs uppercase tracking-wider mb-1">Wins</span>
                                        <span className="font-display font-bold text-xl text-muay-bone">{fighter.stats.wins}</span>
                                    </div>
                                    <div className="text-center md:text-left">
                                        <span className="block font-sans text-muay-dim text-xs uppercase tracking-wider mb-1">Title</span>
                                        <span className="font-display font-bold text-xl text-muay-red leading-tight text-sm">{fighter.stats.titles}</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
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

    const toggleQuestion = (id: string) => {
        setOpenIndex(openIndex === id ? null : id);
    };

    const logisticsQuestions = [
        { id: "visa", q: "Do you provide Visa letters?", a: "Yes, for 3+ month bookings. We provide all necessary documentation for your Non-Immigrant ED Visa application." },
        { id: "pickup", q: "Is there airport pickup?", a: "Yes, available upon request. We can arrange a private driver to pick you up from BKK or DMK airports for 800 THB." },
        { id: "payment", q: "What payment methods do you accept?", a: "We accept Thai Baht (THB) cash, credit cards (3% surcharge), and Wise transfers. ATMs are available a short walk away." },
        { id: "insurance", q: "Do I need travel insurance?", a: "Yes, we highly recommend obtaining comprehensive travel insurance that covers contact sports before your trip." }
    ];

    const trainingQuestions = [
        { id: "gear", q: "Do I need my own gear?", a: "We have a fully stocked shop on-site. You can also rent basic gear for free, but we recommend bringing your own mouthguard and groin guard." },
        { id: "exp", q: "Do I need experience to join?", a: "No, we welcome all levels from absolute beginners to professional fighters. Our trainers will adjust the intensity to your skill level." },
        { id: "scooter", q: "Can I rent a scooter nearby?", a: "Yes, there are several rental shops within walking distance. We can help you arrange a rental upon arrival, usually 3000-4000 THB/month." },
        { id: "room", q: "What amenities are in the rooms?", a: "Our rooms come with AC, private bathroom, hot water, fridge, and high-speed WiFi. Cleaning service is provided twice a week." }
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
                        Plan Your <span className="text-muay-red">Trip</span>
                    </motion.h2>
                    <p className="font-sans text-muay-dim text-lg max-w-2xl">
                        Logistics, training, and living. Everything you need to know.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                    {/* Left Column: Logistics */}
                    <div className="space-y-4">
                        <h3 className="font-display font-bold text-2xl text-muay-bone uppercase mb-6 flex items-center gap-3">
                            <span className="w-8 h-1 bg-muay-red"></span> Logistics
                        </h3>
                        {logisticsQuestions.map((item) => (
                            <FAQItem
                                key={item.id}
                                question={item.q}
                                answer={item.a}
                                isOpen={openIndex === item.id}
                                onClick={() => toggleQuestion(item.id)}
                            />
                        ))}
                    </div>

                    {/* Right Column: Training */}
                    <div className="space-y-4">
                        <h3 className="font-display font-bold text-2xl text-muay-bone uppercase mb-6 flex items-center gap-3 md:justify-end">
                            Training <span className="w-8 h-1 bg-muay-red"></span>
                        </h3>
                        {trainingQuestions.map((item) => (
                            <FAQItem
                                key={item.id}
                                question={item.q}
                                answer={item.a}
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
    return (
        <section id="contact" className="bg-transparent relative border-t border-muay-bone/10">
            <div className="grid grid-cols-1 lg:grid-cols-2">
                {/* Map Area */}
                <div className="h-[400px] lg:h-full bg-muay-black relative group overflow-hidden">
                    <iframe
                        width="100%"
                        height="100%"
                        className="absolute inset-0 w-full h-full grayscale invert brightness-90 contrast-125 opacity-70 hover:opacity-100 hover:invert-0 hover:grayscale-0 transition-all duration-500"
                        frameBorder="0"
                        title="Sasiprapa Gym Location"
                        marginHeight={0}
                        marginWidth={0}
                        scrolling="no"
                        src="https://maps.google.com/maps?q=401+Lat+Phrao+130,+Khlong+Chan,+Bang+Kapi,+Bangkok+10240&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    >
                    </iframe>
                </div>

                {/* Info Area */}
                <div className="p-12 lg:p-24 flex flex-col justify-between">
                    <div>
                        <h2 className="font-display font-bold text-5xl text-muay-bone uppercase mb-12">
                            Join The <span className="text-muay-red">Family</span>
                        </h2>

                        <div className="space-y-8">
                            <div className="flex items-start gap-6 group">
                                <div className="p-3 bg-muay-black border border-muay-bone/20 group-hover:border-muay-red transition-colors">
                                    <MapPin className="text-muay-bone group-hover:text-muay-red" />
                                </div>
                                <div>
                                    <h4 className="font-display font-bold text-xl text-muay-bone uppercase mb-2">Location</h4>
                                    <p className="font-sans text-muay-dim">
                                        401 Lat Phrao 130, Khlong Chan,<br />Bang Kapi, Bangkok 10240
                                    </p>
                                    <a
                                        href="https://www.google.com/maps/dir/?api=1&destination=401+Lat+Phrao+130,+Khlong+Chan,+Bang+Kapi,+Bangkok+10240"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 mt-3 text-sm font-display font-bold text-muay-red hover:text-white transition-colors uppercase tracking-wider"
                                    >
                                        Get Directions <ArrowRight size={16} />
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-6 group">
                                <div className="p-3 bg-muay-black border border-muay-bone/20 group-hover:border-muay-red transition-colors">
                                    <Clock className="text-muay-bone group-hover:text-muay-red" />
                                </div>
                                <div>
                                    <h4 className="font-display font-bold text-xl text-muay-bone uppercase mb-2">Hours</h4>
                                    <p className="font-sans text-muay-dim">
                                        Mon - Sat: 07:00 - 19:00<br />
                                        Sunday: Closed
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6 group">
                                <div className="p-3 bg-muay-black border border-muay-bone/20 group-hover:border-muay-red transition-colors">
                                    <Zap className="text-muay-bone group-hover:text-muay-red" />
                                </div>
                                <div>
                                    <h4 className="font-display font-bold text-xl text-muay-bone uppercase mb-2">Contact</h4>
                                    <p className="font-sans text-muay-dim">
                                        +66 2 123 4567<br />
                                        info@sasiprapagym.com
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-16 pt-8 border-t border-muay-bone/10 flex gap-6">
                        <a href="#" className="p-2 bg-muay-black hover:bg-muay-gradient text-muay-bone hover:text-white transition-all"><Instagram /></a>
                        <a href="#" className="p-2 bg-muay-black hover:bg-muay-gradient text-muay-bone hover:text-white transition-all"><Facebook /></a>
                        <a href="#" className="p-2 bg-muay-black hover:bg-muay-gradient text-muay-bone hover:text-white transition-all"><Youtube /></a>
                    </div>
                </div>
            </div>
        </section>
    );
};

const FacilitiesSection = () => {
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
                <SectionHeader title="Camp Facilities & Living" subtitle="Sanctuary" />

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4 h-auto md:h-[600px]"
                >
                    {/* Block 1 (Large - Left) */}
                    <motion.div
                        variants={item}
                        className="md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-sm border border-muay-bone/10"
                    >
                        <div className="absolute inset-0 bg-gradient-to-t from-muay-black via-transparent to-transparent z-10 opacity-80" />
                        <img
                            src="/images/camp_room.png"
                            alt="Luxury Private AC Accommodation at Muay Thai Camp Bangkok"
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute bottom-0 left-0 p-8 z-20">
                            <h3 className="font-display font-bold text-3xl md:text-4xl text-white uppercase mb-2">Rest & Recover</h3>
                            <p className="font-sans text-muay-dim text-lg">Queen size bed, En-suite bathroom, High-speed WiFi.</p>
                        </div>
                    </motion.div>

                    {/* Block 2 (Medium - Top Right) */}
                    <motion.div
                        variants={item}
                        className="md:col-span-1 md:row-span-1 relative group overflow-hidden rounded-sm border border-muay-bone/10"
                    >
                        <div className="absolute inset-0 bg-gradient-to-t from-muay-black via-transparent to-transparent z-10 opacity-80" />
                        <img
                            src="/images/camp_canteen.png"
                            alt="Healthy Thai Food"
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute bottom-0 left-0 p-6 z-20">
                            <h3 className="font-display font-bold text-2xl text-white uppercase mb-1">Fuel</h3>
                            <p className="font-sans text-muay-dim">2 Clean Meals included daily.</p>
                        </div>
                    </motion.div>

                    {/* Block 3 (Medium - Bottom Right) */}
                    <motion.div
                        variants={item}
                        className="md:col-span-1 md:row-span-1 relative group overflow-hidden rounded-sm border border-muay-bone/10"
                    >
                        <div className="absolute inset-0 bg-gradient-to-t from-muay-black via-transparent to-transparent z-10 opacity-80" />
                        <img
                            src="/images/camp_visa.png"
                            alt="Visa Support"
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute bottom-0 left-0 p-6 z-20">
                            <h3 className="font-display font-bold text-2xl text-white uppercase mb-1">Stay Longer</h3>
                            <p className="font-sans text-muay-dim">DTV & ED Visa Certified Gym</p>
                        </div>
                    </motion.div>

                </motion.div>
            </div>
        </section>
    );
};

const PackagesSection = ({ onDropIn }: { onDropIn: (title: string, price: string) => void }) => {
    const [pricingMode, setPricingMode] = useState<'daily' | 'camp'>('daily');

    const dailyPackages = [
        {
            title: "Drop-In",
            subtitle: "One Day",
            price: "500",
            currency: "THB",
            features: ["Full Gym Access", "2x Group Training", "Equipment Rental Inc."],
            buttonText: "Book Class",
            highlight: false
        },
        {
            title: "10-Class Pass",
            subtitle: "Flexible",
            price: "4,500",
            currency: "THB",
            features: ["Valid for 3 Months", "Shareable", "All Classes Included"],
            buttonText: "Buy Pass",
            highlight: false
        },
        {
            title: "Private Session",
            subtitle: "1-on-1",
            price: "1,500",
            currency: "THB",
            features: ["Personalized Training", "Pad Work focus", "Technique Correction"],
            buttonText: "Book Time",
            highlight: false
        }
    ];

    const campPackages = [
        {
            title: "The Fighter",
            subtitle: "Economy",
            price: "15,000",
            currency: "THB / Month", // Assuming THB for consistency, though prompt said ENB for some, will stick to THB for real world logic unless ENB is a crypto in this lore? Prompt said '4500 ENB' for pass but '500 THB' drop in. I'll normalize to THB or ENB based on context. Let's use THB for real money feel, or ENB if it's the specific lore. The previous code used ENB. I will use THB for consistency with the new prompt requirements (Drop In 500 THB).
            features: ["Shared AC Room", "2x Training Daily", "Gym Access"],
            buttonText: "Join Camp",
            highlight: false
        },
        {
            title: "The Standard",
            subtitle: "Most Popular",
            price: "35,000",
            currency: "THB / Month",
            features: ["Private AC Room", "2x Training Daily", "Airport Pickup"],
            buttonText: "Book Standard",
            highlight: true
        },
        {
            title: "The VIP",
            subtitle: "Legacy",
            price: "65,000",
            currency: "THB / Month",
            features: ["Suite Accommodation", "3x 1-on-1 Sessions/Wk", "DTV Visa Support"],
            buttonText: "Apply for VIP",
            highlight: false
        }
    ];

    const currentPackages = pricingMode === 'daily' ? dailyPackages : campPackages;

    return (
        <section id="packages" className="py-24 bg-muay-black relative overflow-hidden">
            {/* Background Texture/Gradient for subtle depth */}
            <div className="absolute inset-0 bg-muay-red/5 mix-blend-overlay pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <SectionHeader title="Choose Your Path" subtitle="Join The Camp" />

                {/* Toggle Switch */}
                <div className="flex justify-center mb-16">
                    <div className="bg-muay-charcoal p-1 rounded-full border border-muay-bone/10 relative flex">
                        {/* Sliding Background */}
                        <motion.div
                            className="absolute top-1 bottom-1 bg-muay-red rounded-full z-0"
                            initial={false}
                            animate={{
                                left: pricingMode === 'daily' ? '4px' : '50%',
                                width: 'calc(50% - 4px)',
                                x: pricingMode === 'daily' ? 0 : 0
                            }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        />

                        <button
                            onClick={() => setPricingMode('daily')}
                            className={`relative z-10 px-8 py-3 rounded-full font-display font-bold uppercase tracking-wider text-sm transition-colors duration-300 ${pricingMode === 'daily' ? 'text-white' : 'text-muay-dim hover:text-white'}`}
                        >
                            Daily Training
                        </button>
                        <button
                            onClick={() => setPricingMode('camp')}
                            className={`relative z-10 px-8 py-3 rounded-full font-display font-bold uppercase tracking-wider text-sm transition-colors duration-300 ${pricingMode === 'camp' ? 'text-white' : 'text-muay-dim hover:text-white'}`}
                        >
                            Full Camp Packages
                        </button>
                    </div>
                </div>

                <div className="relative min-h-[600px]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={pricingMode}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center"
                        >
                            {currentPackages.map((pkg, idx) => (
                                <motion.div
                                    key={pkg.title}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    className={`relative p-8 border backdrop-blur-md flex flex-col h-full rounded-sm group transition-all duration-300
                                        ${pkg.highlight
                                            ? 'border-2 border-muay-red bg-muay-charcoal/80 shadow-[0_0_40px_rgba(220,0,0,0.2)] md:scale-110 z-20'
                                            : 'border-muay-bone/10 bg-muay-charcoal/30 hover:bg-muay-charcoal/50'
                                        }`}
                                >
                                    {pkg.highlight && (
                                        <div className="absolute top-0 right-0 bg-muay-red text-white text-xs font-bold px-4 py-1.5 uppercase tracking-widest translate-x-[1px] -translate-y-[1px] shadow-md z-30">
                                            Most Popular
                                        </div>
                                    )}

                                    <h3 className="font-display font-bold text-3xl text-muay-bone uppercase mb-2">{pkg.title}</h3>
                                    <div className={`font-sans font-bold text-xl mb-6 uppercase tracking-wider ${pkg.highlight ? 'text-muay-red' : 'text-muay-dim'}`}>
                                        {pkg.subtitle}
                                    </div>
                                    <div className="mb-8">
                                        <span className="text-4xl font-display font-bold text-white">{pkg.price}</span>
                                        <span className="text-muay-dim ml-2 text-sm uppercase tracking-wide">{pkg.currency}</span>
                                    </div>

                                    <ul className="space-y-4 mb-8 flex-grow">
                                        {pkg.features.map((feature, i) => (
                                            <li key={i} className={`flex items-center gap-3 ${pkg.highlight ? 'text-white' : 'text-muay-dim'}`}>
                                                <span className="w-1.5 h-1.5 bg-muay-red rounded-full" /> {feature}
                                            </li>
                                        ))}
                                    </ul>

                                    <div className="w-full">
                                        <button
                                            onClick={() => {
                                                if (pricingMode === 'daily') {
                                                    onDropIn(pkg.title, `${pkg.price} ${pkg.currency}`);
                                                } else {
                                                    window.location.href = '/book';
                                                }
                                            }}
                                            className={`w-full py-3 font-display uppercase tracking-widest transition-all duration-300 border
                                                ${pkg.highlight
                                                    ? 'bg-muay-red text-white border-transparent hover:bg-red-700 shadow-lg shadow-muay-red/20'
                                                    : 'border-white text-white hover:bg-white hover:text-muay-black bg-transparent'
                                                }`}
                                        >
                                            {pkg.buttonText}
                                        </button>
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
    return (
        <section id="visa-support" className="py-24 bg-muay-charcoal relative border-t border-muay-bone/5 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    {/* Left: Content */}
                    <div>
                        <SectionHeader title="Visa Support" subtitle="Live in Bangkok" />
                        <h3 className="font-display font-bold text-4xl md:text-5xl text-white uppercase mb-6 leading-tight">
                            Train for 6 to 12 Months <span className="text-muay-red">Legally.</span>
                        </h3>
                        <p className="font-sans text-muay-dim text-lg leading-relaxed mb-8">
                            Don't rely on tourist visas. As a registered academy, we provide the official documents for:
                        </p>

                        <div className="space-y-6 mb-10">
                            <div className="flex flex-col">
                                <h4 className="font-display font-bold text-2xl text-muay-bone uppercase mb-1">DTV Visa <span className="text-muay-red text-lg">(Destination Thailand Visa)</span></h4>
                                <p className="font-sans text-muay-dim">180 Days + Extensions. Ideal for Digital Nomads.</p>
                            </div>
                            <div className="flex flex-col">
                                <h4 className="font-display font-bold text-2xl text-muay-bone uppercase mb-1">ED Visa <span className="text-muay-red text-lg">(Education)</span></h4>
                                <p className="font-sans text-muay-dim">6 - 12 Months. Ideal for students.</p>
                            </div>
                        </div>

                        <Link to="/living-in-bangkok">
                            <button className="px-8 py-3 border border-muay-red text-muay-red font-display uppercase tracking-widest hover:bg-muay-red hover:text-white transition-all duration-300">
                                Check Eligibility
                            </button>
                        </Link>
                    </div>

                    {/* Right: Graphic */}
                    <div className="relative flex justify-center items-center">
                        <img
                            src="/images/visa_passport.png"
                            alt="Visa Support Verified"
                            className="w-full max-w-md object-contain drop-shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

const ComparisonMatrix = () => {
    const features = [
        { label: "Trainers", sasiprapa: "Stadium Champions (200+ Fights)", generic: "Certificate Holders" },
        { label: "Focus", sasiprapa: "Fight IQ & Clinch", generic: "Cardio Kickboxing" },
        { label: "Visa", sasiprapa: "Direct Ministry Support", generic: "3rd Party Agency" },
        { label: "Crowd", sasiprapa: "Fighters & Digital Nomads", generic: "Tour Groups" }
    ];

    return (
        <section className="py-24 bg-[#1a1a1a] relative overflow-hidden">
            <div className="absolute inset-0 bg-muay-red/5 mix-blend-overlay pointer-events-none" />

            <div className="max-w-5xl mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="font-display font-bold text-3xl md:text-5xl text-white uppercase tracking-tight">
                        Authenticity <span className="text-muay-red">VS.</span> Tourism
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-0">
                    {/* Sasiprapa Column */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-[#0f0f0f] border-2 border-muay-red relative p-8 md:p-12 shadow-[0_0_50px_rgba(220,0,0,0.2)] z-10 md:rounded-l-lg md:rounded-r-none rounded-lg"
                    >
                        <div className="absolute top-0 right-0 bg-muay-red text-white text-xs font-bold px-4 py-2 uppercase tracking-widest rounded-bl-lg">
                            The Real Deal
                        </div>
                        <h3 className="font-display font-bold text-3xl text-white uppercase mb-12 text-center">
                            Sasiprapa <span className="block text-muay-red text-sm tracking-widest mt-2 opacity-80">(Stadium Legacy)</span>
                        </h3>

                        <div className="space-y-8">
                            {features.map((item, idx) => (
                                <div key={idx} className="flex flex-col items-center text-center border-b border-white/5 pb-6 last:border-0 last:pb-0">
                                    <span className="font-sans text-muay-dim text-xs uppercase tracking-widest mb-2 opacity-60">{item.label}</span>
                                    <div className="flex items-center justify-center gap-3 text-white font-display font-bold text-xl uppercase">
                                        <div className="p-1 rounded-full bg-green-500/20 text-green-500 shrink-0">
                                            <Check size={20} strokeWidth={3} />
                                        </div>
                                        {item.sasiprapa}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Generic Column */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="bg-muay-charcoal/20 border border-muay-bone/10 p-8 md:p-12 md:rounded-r-lg md:rounded-l-none rounded-lg grayscale opacity-80"
                    >
                        <h3 className="font-display font-bold text-3xl text-muay-dim uppercase mb-12 text-center">
                            Generic Gyms <span className="block text-muay-dim/50 text-sm tracking-widest mt-2">(Fitness)</span>
                        </h3>

                        <div className="space-y-8">
                            {features.map((item, idx) => (
                                <div key={idx} className="flex flex-col items-center text-center border-b border-white/5 pb-6 last:border-0 last:pb-0">
                                    <span className="font-sans text-muay-dim/50 text-xs uppercase tracking-widest mb-2 opacity-40">{item.label}</span>
                                    <div className="flex items-center justify-center gap-3 text-muay-dim font-display font-bold text-xl uppercase">
                                        <div className="p-1 rounded-full bg-muay-red/10 text-muay-red shrink-0">
                                            <X size={20} strokeWidth={3} />
                                        </div>
                                        <span className="line-through decoration-muay-red/50 decoration-2">{item.generic}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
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
            <Marquee />
            <DualSection />
            <FightersGrid />
            <FacilitiesSection />
            <JourneyTimeline />
            <ComparisonMatrix />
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
