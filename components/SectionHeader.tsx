import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
    title: string;
    subtitle: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = React.memo(({ title, subtitle }) => (
    <div className="mb-16 text-center md:text-left md:border-l-4 md:border-muay-red md:pl-6">
        <motion.h4
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-muay-red font-sans font-semibold tracking-widest uppercase text-xs mb-2"
        >
            {subtitle}
        </motion.h4>
        <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-4xl md:text-5xl text-muay-bone uppercase"
        >
            {title}
        </motion.h2>
    </div>
));
