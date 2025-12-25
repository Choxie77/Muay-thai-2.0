import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, MessageCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const Footer = () => {
    const { t } = useLanguage();
    return (
        <footer className="bg-[#050505] z-10 py-12 border-t border-muay-bone/10 text-center relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <h1 className="font-display font-bold text-[15vw] leading-none text-muay-bone select-none pointer-events-none opacity-10">
                    SASIPRAPA
                </h1>
                <div className="flex flex-col md:flex-row justify-between items-center mt-8 text-muay-dim text-sm font-sans uppercase tracking-widest">
                    <p>&copy; {new Date().getFullYear()} {t('footer.rights')}</p>
                    <div className="flex gap-8 mt-4 md:mt-0">
                        <Link to="/about" className="hover:text-muay-red transition-colors">{t('footer.about')}</Link>
                        <Link to="/living-in-bangkok" className="hover:text-muay-red transition-colors">{t('footer.living')}</Link>
                        <Link to="/book" className="hover:text-muay-red transition-colors">{t('footer.book')}</Link>
                    </div>
                </div>

                {/* Social Links */}
                <div className="flex justify-center gap-6 mt-8 relative z-20">
                    <a href="https://api.whatsapp.com/send?phone=%2B66818566684" target="_blank" rel="noopener noreferrer" className="text-muay-bone hover:text-muay-red transition-colors">
                        <MessageCircle size={24} />
                    </a>
                    <a href="https://www.instagram.com/sasiprapa_gym/?hl=en" target="_blank" rel="noopener noreferrer" className="text-muay-bone hover:text-muay-red transition-colors">
                        <Instagram size={24} />
                    </a>
                    <a href="https://www.facebook.com/sasiprapamuaythai/?locale=th_TH" target="_blank" rel="noopener noreferrer" className="text-muay-bone hover:text-muay-red transition-colors">
                        <Facebook size={24} />
                    </a>
                    <a href="https://www.tiktok.com/@thakoonsasiprapa" target="_blank" rel="noopener noreferrer" className="text-muay-bone hover:text-muay-red transition-colors">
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
        </footer >
    );
};
