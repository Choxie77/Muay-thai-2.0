import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

export const StickyActionBar = () => {
    const { t } = useLanguage();
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(true);
        }, 2000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "100%" }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="fixed bottom-0 left-0 right-0 z-[999] md:hidden h-[calc(4rem+safe-area-inset-bottom)] pb-[safe-area-inset-bottom] flex shadow-[0_-4px_20px_rgba(0,0,0,0.4)]"
                >
                    <div className="absolute inset-0 backdrop-blur-[10px] -z-10" />

                    {/* Left Button: WhatsApp */}
                    <a
                        href="https://api.whatsapp.com/send?phone=%2B66818566684"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 bg-muay-charcoal/90 text-muay-bone font-sans font-medium text-sm hover:bg-muay-charcoal transition-colors active:bg-muay-black"
                    >
                        <MessageCircle className="w-5 h-5 text-[#25D366] fill-[#25D366]/20" />
                        <span>{t('sticky.chat')}</span>
                    </a>

                    {/* Right Button: Book Now */}
                    <Link
                        to="/book"
                        className="flex-1 flex items-center justify-center bg-muay-red/90 text-white font-display font-bold text-lg uppercase tracking-wider hover:bg-muay-red transition-colors active:bg-red-700"
                    >
                        {t('sticky.book')}
                    </Link>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
