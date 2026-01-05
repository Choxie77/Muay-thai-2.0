import React from 'react';

export const GlobalAtmosphere = () => {
    return (
        <div
            id="global-atmosphere"
            className="fixed top-0 left-0 w-screen h-screen -z-[1] pointer-events-none"
            style={{
                willChange: 'transform',
                backfaceVisibility: 'hidden',
                transform: 'translateZ(0)'
            }}
        >
            {/* Noise Texture */}
            <div
                className="absolute inset-0 w-full h-full opacity-[0.05]"
                style={{
                    backgroundImage: `url('/images/noise.webp')`,
                    backgroundRepeat: 'repeat',
                }}
            />

            {/* Primary Red Flow */}
            <div
                className="absolute inset-0 w-full h-full"
                style={{
                    background: `radial-gradient(circle at center, rgba(196, 3, 47, 0.3) 0%, rgba(0, 0, 0, 1) 100%)`,
                }}
            />

            {/* Secondary Blue Atmosphere (Bottom Right) */}
            <div
                className="absolute inset-0 w-full h-full pointer-events-none mix-blend-screen"
                style={{
                    background: `radial-gradient(circle at bottom right, #52affc, transparent 70%)`,
                    opacity: 0.08,
                }}
            />
        </div>
    );
};
