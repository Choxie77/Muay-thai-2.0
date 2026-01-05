import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { FAQItem } from './FAQItem';

export const FighterFAQ = React.memo(() => {
    const [openIndex, setOpenIndex] = useState<string | null>(null);
    const { t } = useLanguage();

    const toggleQuestion = (id: string) => {
        setOpenIndex(openIndex === id ? null : id);
    };

    const logisticsQuestions = [
        { id: "visa", question: t('faq.q_visa'), answer: t('faq.a_visa') },
        { id: "pickup", question: t('faq.q_pickup'), answer: t('faq.a_pickup') },
        { id: "payment", question: t('faq.q_payment'), answer: t('faq.a_payment') },
        { id: "insurance", question: t('faq.q_insurance'), answer: t('faq.a_insurance') }
    ];

    const trainingQuestions = [
        { id: "gear", question: t('faq.q_gear'), answer: t('faq.a_gear') },
        { id: "exp", question: t('faq.q_exp'), answer: t('faq.a_exp') },
        { id: "scooter", question: t('faq.q_scooter'), answer: t('faq.a_scooter') },
        { id: "room", question: t('faq.q_room'), answer: t('faq.a_room') }
    ];

    return (
        <section
            id="faq"
            className="py-24 bg-transparent relative overflow-hidden"
            style={{ contentVisibility: 'auto', containIntrinsicSize: '1000px' }}
        >
            {/* Background Texture */}
            <div className="absolute inset-0 opacity-5 pointer-events-none">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] mix-blend-overlay"></div>
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="flex flex-col items-center mb-16 text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="font-display font-bold text-6xl md:text-8xl text-muay-bone uppercase leading-none tracking-tight mb-4"
                    >
                        {t('faq.title').split(' ')[0]} <span className="text-muay-red">{t('faq.title').split(' ').slice(1).join(' ')}</span>
                    </motion.h2>
                    <p className="font-sans text-muay-dim text-lg max-w-2xl">
                        {t('faq.subtitle')}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                    {/* Left Column: Logistics */}
                    <div className="space-y-4">
                        <h3 className="font-display font-bold text-2xl text-muay-bone uppercase mb-6 flex items-center gap-3">
                            <span className="w-8 h-1 bg-muay-red"></span> {t('faq.logistics')}
                        </h3>
                        {logisticsQuestions.map((item) => (
                            <FAQItem
                                key={item.id}
                                question={item.question}
                                answer={item.answer}
                                isOpen={openIndex === item.id}
                                onClick={() => toggleQuestion(item.id)}
                            />
                        ))}
                    </div>

                    {/* Right Column: Training */}
                    <div className="space-y-4">
                        <h3 className="font-display font-bold text-2xl text-muay-bone uppercase mb-6 flex items-center gap-3 md:justify-end">
                            {t('faq.training')} <span className="w-8 h-1 bg-muay-red"></span>
                        </h3>
                        {trainingQuestions.map((item) => (
                            <FAQItem
                                key={item.id}
                                question={item.question}
                                answer={item.answer}
                                isOpen={openIndex === item.id}
                                onClick={() => toggleQuestion(item.id)}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
});
