import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight, Globe } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface NavItemProps {
    label: string;
    href: string;
}

import { useLanguage } from '../contexts/LanguageContext';

export const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
    const location = useLocation();
    const isHome = location.pathname === '/';
    const { language, setLanguage, t } = useLanguage();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { label: t('nav.camp'), to: '/#packages' },
        { label: t('nav.living'), to: '/living-in-bangkok' },
        { label: t('nav.visa'), to: '/visa-assessment' },
        { label: t('nav.history'), to: '/about' },
    ];

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${isScrolled ? 'bg-black border-muay-red/20 py-4' : 'bg-transparent border-transparent py-6'}`}>
            <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
                <Link
                    to="/"
                    className="flex items-center gap-2 group cursor-pointer"
                    onClick={(e) => {
                        if (location.pathname === '/' || location.pathname === '') {
                            e.preventDefault();
                            window.scrollTo({
                                top: 0,
                                behavior: 'smooth'
                            });
                        }
                    }}
                >
                    <img src="/images/logo-icon.webp" alt="Sasiprapa Gym" loading="lazy" decoding="async" className="w-10 h-10 object-contain group-hover:scale-110 transition-transform duration-200" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                    <span className="font-display font-bold text-2xl tracking-tighter text-muay-bone group-hover:text-white transition-colors">
                        SASIPRAPA
                    </span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden lg:flex items-center lg:gap-4 xl:gap-8">
                    {navItems.map((item) => (
                        <Link
                            key={item.label}
                            to={item.to}
                            className="font-sans text-sm font-medium text-muay-bone/70 hover:text-muay-red transition-colors uppercase tracking-widest relative group"
                        >
                            {item.label}
                            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-muay-gradient group-hover:w-full transition-all duration-300" />
                        </Link>
                    ))}
                    {/* Language Selector Desktop */}
                    {/* Language Selector Desktop */}
                    {/* Language Selector Desktop */}
                    <div className="relative ml-4 mr-4">
                        <button
                            className="text-muay-bone hover:text-white transition-colors"
                            onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
                        >
                            <Globe size={20} className={language !== 'EN' ? 'text-muay-red' : ''} />
                        </button>

                        {isLangDropdownOpen && (
                            <>
                                <div
                                    className="fixed inset-0 z-40"
                                    onClick={() => setIsLangDropdownOpen(false)}
                                />
                                <ul className="absolute left-1/2 -translate-x-1/2 mt-4 bg-muay-black border border-muay-red/20 py-2 px-4 rounded shadow-xl whitespace-nowrap z-50">
                                    <li><button onClick={() => { setLanguage('EN'); setIsLangDropdownOpen(false); }} className={`block w-full text-left py-1 hover:text-muay-red ${language === 'EN' ? 'text-muay-red' : 'text-muay-bone'}`}>English</button></li>
                                    <li><button onClick={() => { setLanguage('RU'); setIsLangDropdownOpen(false); }} className={`block w-full text-left py-1 hover:text-muay-red ${language === 'RU' ? 'text-muay-red' : 'text-muay-bone'}`}>Russian</button></li>
                                    <li><button onClick={() => { setLanguage('CN'); setIsLangDropdownOpen(false); }} className={`block w-full text-left py-1 hover:text-muay-red ${language === 'CN' ? 'text-muay-red' : 'text-muay-bone'}`}>Chinese</button></li>
                                    <li><button onClick={() => { setLanguage('JP'); setIsLangDropdownOpen(false); }} className={`block w-full text-left py-1 hover:text-muay-red ${language === 'JP' ? 'text-muay-red' : 'text-muay-bone'}`}>Japanese</button></li>
                                    <li><button onClick={() => { setLanguage('TH'); setIsLangDropdownOpen(false); }} className={`block w-full text-left py-1 hover:text-muay-red ${language === 'TH' ? 'text-muay-red' : 'text-muay-bone'}`}>Thai</button></li>
                                </ul>
                            </>
                        )}
                    </div>
                    <Link to="/book" className="hidden xl:block">
                        <button className="bg-muay-bone text-muay-black px-6 py-2 font-display font-bold text-sm uppercase tracking-wider hover:bg-muay-gradient hover:text-white transition-all duration-300 skew-x-[-10deg]">
                            <span className="skew-x-[10deg] inline-block">{t('nav.book')}</span>
                        </button>
                    </Link>
                    <Link to="/book" className="xl:hidden">
                        <button className="bg-muay-bone text-muay-black px-4 py-2 font-display font-bold text-xs uppercase tracking-wider hover:bg-muay-gradient hover:text-white transition-all duration-300 skew-x-[-10deg]">
                            <span className="skew-x-[10deg] inline-block">{t('nav.book')}</span>
                        </button>
                    </Link>
                </div>

                {/* Mobile Language & Toggle */}
                <div className="flex items-center gap-4 lg:hidden">
                    <div className="relative">
                        <button
                            className="text-muay-bone hover:text-white transition-colors"
                            onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
                        >
                            <Globe size={24} className={language !== 'EN' ? 'text-muay-red' : ''} />
                        </button>

                        {isLangDropdownOpen && (
                            <>
                                <div
                                    className="fixed inset-0 z-40"
                                    onClick={() => setIsLangDropdownOpen(false)}
                                />
                                <ul className="absolute right-0 mt-2 bg-muay-black border border-muay-red/20 py-2 px-4 rounded shadow-xl whitespace-nowrap z-50">
                                    <li><button onClick={() => { setLanguage('EN'); setIsLangDropdownOpen(false); }} className={`block w-full text-left py-1 hover:text-muay-red ${language === 'EN' ? 'text-muay-red' : 'text-muay-bone'}`}>English</button></li>
                                    <li><button onClick={() => { setLanguage('RU'); setIsLangDropdownOpen(false); }} className={`block w-full text-left py-1 hover:text-muay-red ${language === 'RU' ? 'text-muay-red' : 'text-muay-bone'}`}>Russian</button></li>
                                    <li><button onClick={() => { setLanguage('CN'); setIsLangDropdownOpen(false); }} className={`block w-full text-left py-1 hover:text-muay-red ${language === 'CN' ? 'text-muay-red' : 'text-muay-bone'}`}>Chinese</button></li>
                                    <li><button onClick={() => { setLanguage('JP'); setIsLangDropdownOpen(false); }} className={`block w-full text-left py-1 hover:text-muay-red ${language === 'JP' ? 'text-muay-red' : 'text-muay-bone'}`}>Japanese</button></li>
                                    <li><button onClick={() => { setLanguage('TH'); setIsLangDropdownOpen(false); }} className={`block w-full text-left py-1 hover:text-muay-red ${language === 'TH' ? 'text-muay-red' : 'text-muay-bone'}`}>Thai</button></li>
                                </ul>
                            </>
                        )}
                    </div>

                    <button
                        className="text-muay-bone hover:text-muay-red transition-colors"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-full left-0 right-0 bg-muay-black border-b border-muay-red/20 p-6 flex flex-col gap-4 lg:hidden"
                    >
                        {navItems.map((item) => (
                            <Link
                                key={item.label}
                                to={item.to}
                                className="font-display text-2xl font-bold text-muay-bone hover:text-muay-red uppercase"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {item.label}
                            </Link>
                        ))}

                        <Link
                            to="/book"
                            className="font-display text-2xl font-bold text-muay-red hover:text-white uppercase"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            {t('nav.book')}
                        </Link>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};
