import React from 'react';




const partners = [
    '/images/Trusted-partners/fairtex.png',
    '/images/Trusted-partners/one-championship.png',
    '/images/Trusted-partners/rajaddamne-stadium.png',
    '/images/Trusted-partners/singha.png',
    '/images/Trusted-partners/twins-stadium.png',
    '/images/Trusted-partners/lhumpini-stadium.png'
];


export const TrustedPartnersMarquee = () => {
    return (
        <section className="relative z-30 bg-[#050505] h-[80px] overflow-hidden border-y border-muay-bone/10 flex flex-col justify-center">
            {/* Scrolling Banner */}
            <div className="flex whitespace-nowrap animate-marquee items-center h-full">
                {/* Quadruple the partners to ensure seamless loop on wide screens */}
                {[...partners, ...partners, ...partners, ...partners].map((logo, i) => (
                    <img
                        key={i}
                        src={logo}
                        alt="Trusted Partner"
                        className="h-14 w-auto object-contain mx-16 opacity-60 hover:opacity-100 transition-all duration-300 hover:scale-105 cursor-pointer"
                        onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    />
                ))}
            </div>

            <style>{`
                @keyframes marquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-25%); }
                }
                .animate-marquee {
                    animation: marquee 20s linear infinite;
                }
                /* Pause on hover */
                .animate-marquee:hover {
                    animation-play-state: paused;
                }
            `}</style>
        </section>
    );
};
