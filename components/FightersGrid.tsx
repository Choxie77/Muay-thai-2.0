import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { SectionHeader } from './SectionHeader';
import { VideoSelectionModal, ChampionData } from './VideoSelectionModal';

export const FightersGrid = React.memo(() => {
    const { t } = useLanguage();
    const [selectedChampion, setSelectedChampion] = useState<ChampionData | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleOpenModal = (champion: ChampionData) => {
        setSelectedChampion(champion);
        setIsModalOpen(true);
    };

    const fighters: (ChampionData & { nickname: string, img: string, stats: any })[] = [
        {
            name: t('fighters.saksri_name'),
            nickname: t('fighters.saksri_nick'),
            img: "/images/champion-malaipet.webp",
            stats: { fights: "200+", wins: "150", titles: t('fighters.saksri_title') },
            highlights: [
                {
                    "title": t('fighters.official_highlights'),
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
            name: t('fighters.rungravee_name'),
            nickname: t('fighters.rungravee_nick'),
            img: "/images/champion-rungravee.webp",
            stats: { fights: "180+", wins: "135", titles: t('fighters.rungravee_title') },
            highlights: [
                {
                    "title": t('fighters.official_highlights'),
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
            name: t('fighters.thongchai_name'),
            nickname: t('fighters.thongchai_nick'),
            img: "/images/champion-nakrob.webp",
            stats: { fights: "250+", wins: "190", titles: t('fighters.thongchai_title') },
            highlights: [
                {
                    "title": t('fighters.official_highlights'),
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
                <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-16">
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
});
