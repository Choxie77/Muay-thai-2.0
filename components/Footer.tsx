import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, MessageCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const Footer = () => {
    const { t } = useLanguage();
    return (
        <footer className="bg-[#050505] z-10 py-6 border-t border-muay-bone/10 text-center relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <img
                    src="/images/footer-loigo.png"
                    alt="8 Star Muay Thai"
                    className="h-[22vw] w-auto mx-auto select-none pointer-events-none opacity-[0.08] brightness-0 invert translate-y-4"
                    style={{
                        maskImage: 'linear-gradient(to bottom, black 60%, transparent)'
                    }}
                />
                <div className="flex flex-col md:flex-row justify-between items-center mt-4 text-muay-dim text-sm font-sans uppercase tracking-widest">
                    <p>&copy; 2026 8 STAR MUAYTHAI GYM ALL RIGHTS RESERVED.</p>
                    <div className="flex gap-8 mt-4 md:mt-0">
                        <Link to="/about" className="hover:text-muay-blue transition-colors">{t('footer.about')}</Link>
                        <Link to="/living-in-bangkok" className="hover:text-muay-blue transition-colors">{t('footer.living')}</Link>
                        <Link to="/book" className="hover:text-muay-blue transition-colors">{t('footer.book')}</Link>
                    </div>
                </div>

                {/* Social Links */}
                <div className="flex justify-center gap-6 mt-4 relative z-20">
                    <a href="https://api.whatsapp.com/send?phone=%2B66919629514" target="_blank" rel="noopener noreferrer" className="text-muay-bone hover:text-muay-blue transition-colors">
                        <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                        </svg>
                    </a>
                    <a href="https://www.instagram.com/8star_muaytha" target="_blank" rel="noopener noreferrer" className="text-muay-bone hover:text-muay-blue transition-colors">
                        <Instagram size={24} />
                    </a>
                    <a href="https://www.facebook.com/phranaimuaythai" target="_blank" rel="noopener noreferrer" className="text-muay-bone hover:text-muay-blue transition-colors">
                        <Facebook size={24} />
                    </a>
                    <a href="https://www.tiktok.com/@8starmuaythai" target="_blank" rel="noopener noreferrer" className="text-muay-bone hover:text-muay-blue transition-colors">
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
