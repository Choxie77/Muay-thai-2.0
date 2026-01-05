import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, Zap } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface BookingModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    price: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, title, price }) => {
    const { t } = useLanguage();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({ name: '', email: '' });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStep(2);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-muay-black/80 backdrop-blur-sm"
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="relative w-full max-w-md bg-muay-charcoal border border-muay-bone/10 p-8 shadow-2xl"
                    >
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 text-muay-dim hover:text-white transition-colors"
                        >
                            <X size={24} />
                        </button>

                        {step === 1 ? (
                            <>
                                <h3 className="font-display font-bold text-3xl text-muay-bone uppercase mb-2">{t('booking_modal.checkout')}</h3>
                                <p className="font-sans text-muay-red font-bold text-sm uppercase tracking-widest mb-6">{title} — {price}</p>

                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="space-y-2">
                                        <label className="font-sans text-muay-dim text-xs uppercase tracking-widest">{t('booking_modal.full_name')}</label>
                                        <input
                                            required
                                            type="text"
                                            placeholder="John Doe"
                                            className="w-full bg-muay-black border border-muay-bone/10 px-4 py-3 text-muay-bone outline-none focus:border-muay-red transition-colors"
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="font-sans text-muay-dim text-xs uppercase tracking-widest">{t('booking_modal.email_address')}</label>
                                        <input
                                            required
                                            type="email"
                                            placeholder="john@example.com"
                                            className="w-full bg-muay-black border border-muay-bone/10 px-4 py-3 text-muay-bone outline-none focus:border-muay-red transition-colors"
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        className="w-full bg-muay-red text-white py-4 font-display font-bold uppercase tracking-widest hover:bg-muay-blue hover:shadow-[0_0_15px_rgba(82,175,252,0.5)] transition-all flex items-center justify-center gap-3"
                                    >
                                        {t('booking_modal.complete_booking')} <Zap size={18} fill="currentColor" />
                                    </button>
                                </form>
                                <p className="mt-6 text-[10px] text-muay-dim text-center uppercase tracking-widest">
                                    {t('booking_modal.instant_confirmation')} • {t('booking_modal.secure_checkout')}
                                </p>
                            </>
                        ) : (
                            <div className="py-8 text-center">
                                <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <CheckCircle size={40} className="text-green-500" />
                                </div>
                                <h3 className="font-display font-bold text-3xl text-muay-bone uppercase mb-4">{t('booking_modal.confirmed')}</h3>
                                <p className="font-sans text-muay-dim mb-8">
                                    {t('booking_modal.success_message').replace('{name}', formData.name.split(' ')[0])}
                                </p>
                                <button
                                    onClick={onClose}
                                    className="w-full border border-muay-bone/20 py-3 font-display font-bold uppercase tracking-widest hover:bg-muay-bone hover:text-muay-black transition-all"
                                >
                                    {t('booking_modal.done')}
                                </button>
                            </div>
                        )}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};
