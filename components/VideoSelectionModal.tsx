import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, PlayCircle, ArrowLeft, Youtube } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export interface Highlight {
    title: string;
    url: string;
}

export interface ChampionData {
    name: string;
    highlights: Highlight[];
}

interface VideoSelectionModalProps {
    isOpen: boolean;
    onClose: () => void;
    champion: ChampionData | null;
}

export const VideoSelectionModal: React.FC<VideoSelectionModalProps> = ({ isOpen, onClose, champion }) => {
    const { t } = useLanguage();
    const [selectedVideo, setSelectedVideo] = useState<Highlight | null>(null);

    // Reset internal state when modal closes
    React.useEffect(() => {
        if (!isOpen) {
            setSelectedVideo(null);
        }
    }, [isOpen]);

    const getVideoId = (url: string) => {
        if (url.includes('v=')) {
            return url.split('v=')[1]?.split('&')[0];
        } else if (url.includes('youtu.be/')) {
            return url.split('youtu.be/')[1];
        }
        return '';
    };

    if (!champion) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-muay-black/90 backdrop-blur-md"
                    />

                    {/* Modal Content */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="relative w-full max-w-4xl bg-muay-charcoal border border-muay-bone/10 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
                    >
                        {/* Header */}
                        <div className="p-6 border-b border-white/5 flex items-center justify-between bg-muay-black/50">
                            <div>
                                <h3 className="font-display font-bold text-2xl text-muay-bone uppercase">
                                    {champion.name}
                                </h3>
                                <p className="font-sans text-muay-red text-xs uppercase tracking-widest mt-1">
                                    {t('video_modal.official_highlights')}
                                </p>
                            </div>
                            <button
                                onClick={onClose}
                                className="p-2 hover:bg-white/5 rounded-full text-muay-dim hover:text-white transition-colors"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        {/* Body */}
                        <div className="p-0 flex-1 overflow-y-auto min-h-[400px]">
                            <AnimatePresence mode="wait">
                                {!selectedVideo ? (
                                    // LIST VIEW
                                    <motion.div
                                        key="list"
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        className="p-6"
                                    >
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {champion.highlights.map((video, idx) => {
                                                const vidId = getVideoId(video.url);
                                                const thumbUrl = `https://img.youtube.com/vi/${vidId}/mqdefault.jpg`;

                                                return (
                                                    <button
                                                        key={idx}
                                                        onClick={() => setSelectedVideo(video)}
                                                        className="group flex flex-col items-start text-left bg-muay-black border border-white/5 hover:border-muay-red/50 hover:bg-muay-black/80 transition-all duration-300 relative overflow-hidden"
                                                    >
                                                        {/* Thumbnail */}
                                                        <div className="relative w-full aspect-video overflow-hidden">
                                                            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
                                                            <img
                                                                src={thumbUrl}
                                                                alt={video.title}
                                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                                onError={(e) => {
                                                                    e.currentTarget.style.display = 'none';
                                                                    // Fallback could be a placeholder div
                                                                }}
                                                            />
                                                            <div className="absolute inset-0 flex items-center justify-center z-20">
                                                                <div className="p-3 bg-muay-red/80 text-white rounded-full opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100 transition-all duration-300">
                                                                    <PlayCircle size={32} />
                                                                </div>
                                                            </div>
                                                        </div>

                                                        {/* Content */}
                                                        <div className="p-4 w-full">
                                                            <h4 className="font-display font-bold text-lg text-muay-bone group-hover:text-white transition-colors mb-2 line-clamp-2">
                                                                {video.title}
                                                            </h4>
                                                            <div className="flex items-center gap-2 text-muay-dim text-xs uppercase tracking-wider group-hover:text-muay-bone/70">
                                                                <Youtube size={14} /> {t('video_modal.watch_now')}
                                                            </div>
                                                        </div>
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </motion.div>
                                ) : (
                                    // PLAYER VIEW
                                    <motion.div
                                        key="player"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 20 }}
                                        className="h-full flex flex-col"
                                    >
                                        <div className="bg-muay-black/50 p-4 border-b border-white/5">
                                            <button
                                                onClick={() => setSelectedVideo(null)}
                                                className="flex items-center gap-2 text-muay-dim hover:text-white transition-colors font-sans text-sm uppercase tracking-wider font-bold"
                                            >
                                                <ArrowLeft size={16} /> {t('video_modal.back_to_list')}
                                            </button>
                                        </div>
                                        <div className="flex-1 bg-black relative aspect-video w-full">
                                            <iframe
                                                src={`https://www.youtube.com/embed/${getVideoId(selectedVideo.url)}?autoplay=1`}
                                                title={selectedVideo.title}
                                                className="absolute inset-0 w-full h-full"
                                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                                allowFullScreen
                                            />
                                        </div>
                                        <div className="p-6 bg-muay-black">
                                            <h4 className="font-display font-bold text-xl text-white uppercase">{selectedVideo.title}</h4>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};
