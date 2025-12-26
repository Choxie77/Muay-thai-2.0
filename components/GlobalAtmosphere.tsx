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
                    backgroundImage: `url('/images/noise.webp')`,
                    backgroundRepeat: 'repeat',
                }}
            />

            {/* Radial Gradient */}
            <div
                className="absolute inset-0 w-full h-full"
                style={{
                    background: `radial-gradient(circle at center, rgba(65, 0, 0, 0.6) 0%, rgba(0, 0, 0, 1) 100%)`,
                }}
            />
        </div>
    );
};
