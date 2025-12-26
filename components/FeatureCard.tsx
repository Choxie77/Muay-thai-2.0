import React from 'react';
import { motion } from 'framer-motion';

interface FeatureCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
    index: number;
}

export const FeatureCard: React.FC<FeatureCardProps> = React.memo(({ icon, title, description, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative p-8 border border-muay-bone/10 bg-muay-charcoal/50 hover:bg-muay-charcoal transition-colors duration-300"
        >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="font-display text-6xl font-bold">0{index + 1}</span>
            </div>

            <div className="mb-6 text-muay-red group-hover:text-white transition-colors duration-300 transform group-hover:-translate-y-1">
                {icon}
            </div>

            <h3 className="font-display font-bold text-2xl text-muay-bone mb-4 uppercase group-hover:text-muay-red transition-colors">
                {title}
            </h3>

            <p className="font-sans text-muay-dim text-sm leading-relaxed group-hover:text-muay-bone/80 transition-colors">
                {description}
            </p>

            {/* Hover decoration */}
            <div className="absolute bottom-0 left-0 w-0 h-1 bg-muay-gradient group-hover:w-full transition-all duration-300 ease-out" />
        </motion.div>
    );
});
