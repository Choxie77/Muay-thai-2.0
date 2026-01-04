import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

interface FAQItemProps {
    question: string;
    answer: string;
    isOpen: boolean;
    onClick: () => void;
}

export const FAQItem: React.FC<FAQItemProps> = React.memo(({ question, answer, isOpen, onClick }) => {
    return (
        <motion.div
            initial={false}
            className={`bg-muay-charcoal/90 border border-[#333] border-l-4 ${isOpen ? 'border-l-[#52affc]' : 'border-l-[#333] hover:border-l-muay-red'} p-6 transition-all duration-300 cursor-pointer group`}
            onClick={onClick}
        >
            <div className="flex items-center justify-between">
                <h3 className={`font-display font-bold text-lg uppercase tracking-wider transition-colors ${isOpen ? 'text-[#52affc]' : 'text-white group-hover:text-muay-red'}`}>
                    {question}
                </h3>
                <ChevronRight
                    className={`transition-transform duration-300 ${isOpen ? 'text-[#52affc] rotate-90' : 'text-muay-red'}`}
                    size={20}
                />
            </div>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0, marginTop: 0 }}
                        animate={{ height: "auto", opacity: 1, marginTop: 16 }}
                        exit={{ height: 0, opacity: 0, marginTop: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                    >
                        <p className="font-sans text-stone-400 text-sm leading-relaxed border-t border-[#333] pt-4">
                            {answer}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
});
