import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface NavItemProps {
    label: string;
    href: string;
}

export const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();
    const isHome = location.pathname === '/';
    const searchParams = new URLSearchParams(location.search);
    const activeLang = (searchParams.get('lang')?.toUpperCase() || 'EN');

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems: NavItemProps[] = [
        { label: 'The Camp', href: '/#packages' },
        { label: 'Living in BKK', href: '/living-in-bangkok' },
        { label: 'Fighters', href: '/#fighters' },
        { label: 'History', href: '/#history' },
    ];

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${isScrolled ? 'bg-black border-muay-red/20 py-4' : 'bg-transparent border-transparent py-6'}`}>
            <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
                <Link to="/" className="flex items-center gap-2 group cursor-pointer">
                    <img src="/images/logo-icon.png" alt="Sasiprapa Gym" loading="lazy" decoding="async" className="w-10 h-10 object-contain group-hover:scale-110 transition-transform duration-200" />
                    <span className="font-display font-bold text-2xl tracking-tighter text-muay-bone group-hover:text-white transition-colors">
                        SASIPRAPA
                    </span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {navItems.map((item) => (
                        <a
                            key={item.label}
                            href={item.href}
                            className="font-sans text-sm font-medium text-muay-bone/70 hover:text-muay-red transition-colors uppercase tracking-widest relative group"
                        >
                            {item.label}
                            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-muay-gradient group-hover:w-full transition-all duration-300" />
                        </a>
                    ))}
                    {/* Language Selector Desktop */}
                    <div className="relative group ml-4 mr-4">
                        <span className="text-muay-bone hover:text-white uppercase cursor-pointer font-sans text-sm font-medium tracking-widest">
                            EN | RU | CN | JP
                        </span>
                        <ul className="absolute left-1/2 -translate-x-1/2 mt-4 hidden group-hover:block bg-muay-black border border-muay-red/20 py-2 px-4 rounded shadow-xl whitespace-nowrap z-50">
                            <li><a href="?lang=en" className={`block py-1 hover:text-muay-red ${activeLang === 'EN' ? 'text-muay-red' : 'text-muay-bone'}`}>English</a></li>
                            <li><a href="?lang=ru" className={`block py-1 hover:text-muay-red ${activeLang === 'RU' ? 'text-muay-red' : 'text-muay-bone'}`}>Russian</a></li>
                            <li><a href="?lang=cn" className={`block py-1 hover:text-muay-red ${activeLang === 'CN' ? 'text-muay-red' : 'text-muay-bone'}`}>Chinese</a></li>
                            <li><a href="?lang=jp" className={`block py-1 hover:text-muay-red ${activeLang === 'JP' ? 'text-muay-red' : 'text-muay-bone'}`}>Japanese</a></li>
                        </ul>
                    </div>
                    <Link to="/book">
                        <button className="bg-muay-bone text-muay-black px-6 py-2 font-display font-bold text-sm uppercase tracking-wider hover:bg-muay-gradient hover:text-white transition-all duration-300 skew-x-[-10deg]">
                            <span className="skew-x-[10deg] inline-block">Book Now</span>
                        </button>
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-muay-bone hover:text-muay-red transition-colors"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-full left-0 right-0 bg-muay-black border-b border-muay-red/20 p-6 flex flex-col gap-4 md:hidden"
                    >
                        {navItems.map((item) => (
                            <a
                                key={item.label}
                                href={item.href}
                                className="font-display text-2xl font-bold text-muay-bone hover:text-muay-red uppercase"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {item.label}
                            </a>
                        ))}
                        {/* Language Selector Mobile */}
                        <div className="relative group">
                            <span className="font-display text-2xl font-bold text-muay-bone hover:text-muay-red uppercase cursor-pointer">
                                EN | RU | CN | JP
                            </span>
                            <ul className="mt-2 hidden group-hover:block bg-muay-black/50 border-l-2 border-muay-red p-4 space-y-2">
                                <li><a href="?lang=en" className={`block font-display text-xl ${activeLang === 'EN' ? 'text-muay-red' : 'text-muay-bone'}`}>English</a></li>
                                <li><a href="?lang=ru" className={`block font-display text-xl ${activeLang === 'RU' ? 'text-muay-red' : 'text-muay-bone'}`}>Russian</a></li>
                                <li><a href="?lang=cn" className={`block font-display text-xl ${activeLang === 'CN' ? 'text-muay-red' : 'text-muay-bone'}`}>Chinese</a></li>
                                <li><a href="?lang=jp" className={`block font-display text-xl ${activeLang === 'JP' ? 'text-muay-red' : 'text-muay-bone'}`}>Japanese</a></li>
                            </ul>
                        </div>
                        <Link
                            to="/book"
                            className="font-display text-2xl font-bold text-muay-red hover:text-white uppercase"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Book Now
                        </Link>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};
