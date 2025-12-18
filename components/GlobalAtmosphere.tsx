import React from 'react';

export const GlobalAtmosphere = () => {
    return (
        <div
            id="global-atmosphere"
            className="fixed top-0 left-0 w-screen h-screen -z-[1] pointer-events-none"
            style={{ willChange: 'transform' }}
        >
            {/* Noise Texture */}
            <div
                className="absolute inset-0 w-full h-full opacity-[0.05]"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.05'/%3E%3C/svg%3E")`,
                    backgroundRepeat: 'repeat',
                }}
            />

            {/* Radial Gradient */}
            <div
                className="absolute inset-0 w-full h-full"
                style={{
                    background: `radial-gradient(circle at center, rgba(50, 0, 0, 0.6) 0%, rgba(0, 0, 0, 1) 100%)`,
                }}
            />
        </div>
    );
};
