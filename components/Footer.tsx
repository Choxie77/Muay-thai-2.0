import React from 'react';
import { Link } from 'react-router-dom';

export const Footer = () => {
    return (
        <footer className="bg-[#050505] z-10 py-12 border-t border-muay-bone/10 text-center relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <h1 className="font-display font-bold text-[15vw] leading-none text-muay-charcoal select-none pointer-events-none opacity-50">
                    SASIPRAPA
                </h1>
                <div className="flex flex-col md:flex-row justify-between items-center mt-8 text-muay-dim text-sm font-sans uppercase tracking-widest">
                    <p>&copy; {new Date().getFullYear()} Sasiprapa Gym. All Rights Reserved.</p>
                    <div className="flex gap-8 mt-4 md:mt-0">
                        <Link to="/about" className="hover:text-muay-red transition-colors">About Us</Link>
                        <Link to="/living-in-bangkok" className="hover:text-muay-red transition-colors">Living in BKK</Link>
                        <Link to="/book" className="hover:text-muay-red transition-colors">Book Now</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};
