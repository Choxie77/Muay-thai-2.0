import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { SectionHeader } from './SectionHeader';
import { ProfileModal, ProfileData } from './ProfileModal';

export const FightersGrid = React.memo(() => {
    const { t } = useLanguage();
    const [selectedChampion, setSelectedChampion] = useState<ProfileData | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleOpenModal = (champion: ProfileData) => {
        setSelectedChampion(champion);
        setIsModalOpen(true);
    };

    const fighters: ProfileData[] = [
        {
            name: 'GM CHANAI PONGSUPHA',
            nickname: t('fighters.chanai_title'),
            img: "/images/gm_chanai_pongsupha.png",
            philosophyTitle: 'THE ROOT OF THE SYSTEM',
            philosophyText: 'Founded in 1965, GM Chanai’s philosophy focuses on the traditional roots of Muay Thai—discipline, mental fortitude, and the warrior spirit.',
        },
        {
            name: 'THAKOON PONGSUPHA',
            nickname: 'THE HEAD COACH',
            img: "/images/thakoon_pongsupha.png",
            philosophyTitle: 'ARCHITECT OF PRECISION',
            philosophyText: 'Creator of the 8 STAR Elite System. His philosophy centers on technical efficiency—maximum result with minimum wasted energy.',
        },
        {
            name: 'KRU YOD',
            nickname: 'SENIOR TRAINER',
            img: "/images/kru_yod.png",
            philosophyTitle: 'THE PRIVATE SPECIALIST',
            philosophyText: 'Specializing in 1-on-1 technical refinement. His philosophy is built on high-repetition mastery and situation-based sparring IQ.',
        }
    ];

    // Stats data kept separately or merged if needed for display, but seemingly removed from the prompt requirements. 
    // However, looking at the previous file, 'stats' were displayed. I should probably keep them if they are still needed for the card display.
    // The prompt only asked to "Replace... video pop-up functionality". It didn't explicitly say remove stats.
    // Let me check the previous file content again.
    // Line 121: Info & Stats Section.
    // Wait, the previous code had 'stats' in the fighter object. I should keep them to avoid breaking the UI of the card itself if I'm not supposed to change the card layout.
    // I will add 'stats' back to the object structure locally for rendering, even if not passed to ProfileModal (or add to ProfileData interface if needed, but ProfileData is for the modal).
    // Actually, I can just extend the data object.

    const fightersWithStats = [
        {
            name: 'GM CHANAI PONGSUPHA',
            nickname: 'THE FOUNDER',
            img: "/images/gm_chanai_pongsupha.png",
            stats: [
                { label: 'EST.', value: '1965' },
                { label: 'LINEAGE', value: 'SUAN MISKWAN' },
                { label: 'LEGACY', value: 'THE ROOT' }
            ],
            philosophyTitle: 'THE ROOT OF THE SYSTEM',
            philosophyText: 'Founded in 1965, GM Chanai’s philosophy focuses on the traditional roots of Muay Thai—discipline, mental fortitude, and the warrior spirit.',
        },
        {
            name: 'THAKOON PONGSUPHA',
            nickname: 'THE HEAD COACH',
            img: "/images/thakoon_pongsupha.png",
            stats: [
                { label: 'SYSTEM', value: '8 STAR ELITE' },
                { label: 'FOCUS', value: 'PRECISION' },
                { label: 'ROLE', value: 'THE ARCHITECT' }
            ],
            philosophyTitle: 'ARCHITECT OF PRECISION',
            philosophyText: 'Creator of the 8 STAR Elite System. His philosophy centers on technical efficiency—maximum result with minimum wasted energy.',
        },
        {
            name: 'KRU YOD',
            nickname: 'SENIOR TRAINER',
            img: "/images/kru_yod.png",
            stats: [
                { label: 'EXP.', value: '200+ FIGHTS' },
                { label: 'STYLE', value: 'MUAY KHAO' },
                { label: 'SPIRIT', value: 'THE GRIND' }
            ],
            philosophyTitle: 'THE PRIVATE SPECIALIST',
            philosophyText: 'Specializing in 1-on-1 technical refinement. His philosophy is built on high-repetition mastery and situation-based sparring IQ.',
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
                <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-16">
                    <SectionHeader title={t('fighters.title')} subtitle={t('fighters.subtitle')} />
                    <button className="mb-16 md:mb-0 px-6 py-3 border border-muay-bone/20 text-muay-bone font-display uppercase tracking-widest hover:bg-[#52affc] hover:border-transparent hover:shadow-[0_0_15px_rgba(82,175,252,0.5)] transition-all duration-300">
                        {t('fighters.cta')}
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {fightersWithStats.map((fighter, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.2 }}
                            className="group relative flex flex-col h-full bg-muay-charcoal border border-muay-bone/10 transition-transform duration-500 hover:scale-[1.02] hover:border-[#52affc]"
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
                                        className="flex items-center gap-3 px-6 py-3 bg-muay-red text-white font-display font-bold uppercase tracking-wider transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 border border-transparent hover:bg-[#52affc] hover:text-white hover:shadow-[0_0_15px_rgba(82,175,252,0.5)]"
                                    >
                                        <Zap size={20} className="fill-current" /> {t('fighters.watch')}
                                    </button>
                                </div>
                            </div>

                            {/* Info & Stats Section */}
                            <div className="flex-1 p-8 flex flex-col justify-end bg-muay-charcoal relative z-20">
                                <div className="mb-0">
                                    <h4 className="font-sans text-muay-red font-bold text-sm tracking-widest uppercase mb-1">{fighter.nickname}</h4>
                                    <h3 className="font-display font-bold text-4xl text-white uppercase leading-none">{fighter.name}</h3>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <ProfileModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                fighter={selectedChampion}
            />
        </section>
    );
});
