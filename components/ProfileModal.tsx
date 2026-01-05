import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export interface ProfileData {
    name: string;
    nickname: string;
    img: string; // Used for potential thumbnail if needed, or just kept for type consistency
    philosophyTitle: string;
    philosophyText: string;
}

interface ProfileModalProps {
    isOpen: boolean;
    onClose: () => void;
    fighter: ProfileData | null;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({ isOpen, onClose, fighter }) => {
    const { t } = useLanguage();
    // Prevent body scroll when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!fighter) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/90 backdrop-blur-sm"
                    />

                    {/* Modal Content */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ duration: 0.3 }}
                        className="relative w-full max-w-2xl bg-muay-black border border-[#fcf8ed] p-8 md:p-12 overflow-hidden shadow-2xl"
                        style={{ backgroundColor: '#000000' }} // Deep Black enforcement
                    >
                        {/* Close Button */}
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 p-2 bg-[#c4032f] text-white hover:bg-red-700 transition-colors duration-300 z-50 rounded-sm"
                        >
                            <X size={24} />
                        </button>

                        <div className="relative z-10 flex flex-col items-center text-center">

                            {/* Header Decor (Optional - adds to the 'Technical/Blueprint' feel) */}
                            <div className="w-16 h-1 bg-[#c4032f] mb-6" />

                            <h3 className="font-display text-lg tracking-widest text-[#52affc] mb-2 uppercase">
                                {t('profile_modal.technical_profile')}
                            </h3>

                            <h2 className="font-display text-3xl md:text-5xl text-[#fcf8ed] uppercase mb-8 leading-tight">
                                {fighter.philosophyTitle}
                            </h2>

                            <div className="w-full h-[1px] bg-white/10 mb-8" />

                            <p className="font-sans text-lg md:text-xl text-white/90 leading-relaxed max-w-xl">
                                {fighter.philosophyText}
                            </p>

                            {/* Bottom Decor */}
                            <div className="mt-8 flex gap-2 justify-center opacity-30">
                                <div className="w-2 h-2 rounded-full bg-[#52affc]" />
                                <div className="w-2 h-2 rounded-full bg-[#fcf8ed]" />
                                <div className="w-2 h-2 rounded-full bg-[#c4032f]" />
                            </div>

                        </div>

                        {/* Background subtle texture/gradient if desired, keeping it clean black for now as requested */}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};
