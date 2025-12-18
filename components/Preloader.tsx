import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const Preloader = () => {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const handleLoad = () => {
            // Small delay to ensure everything is painted
            setTimeout(() => {
                setIsLoading(false);
            }, 800);
        };

        if (document.readyState === 'complete') {
            handleLoad();
        } else {
            window.addEventListener('load', handleLoad);

            // Safety: Force disable loader after 3s max in case load event hangs
            const safetyTimer = setTimeout(() => {
                setIsLoading(false);
            }, 3000);

            return () => {
                window.removeEventListener('load', handleLoad);
                clearTimeout(safetyTimer);
            };
        }
    }, []);

    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className="fixed inset-0 z-[9999] bg-black flex items-center justify-center flex-col gap-4"
                >
                    <div className="w-16 h-16 border-t-2 border-muay-red rounded-full animate-spin"></div>
                    <div className="text-muay-red font-display tracking-widest uppercase text-sm animate-pulse">
                        Loading System...
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
