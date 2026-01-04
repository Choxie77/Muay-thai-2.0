import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUp, ChevronDown, CheckCircle, Calendar, Clock, CreditCard } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface BookingSummaryProps {
    packageName: string;
    duration: string;
    startDate: string;
    endDate?: string;
    totalPrice: number;
    currency: string;
}

const BookingSummary = ({
    packageName = 'Select a Package',
    duration = '-',
    startDate = '-',
    endDate = '',
    totalPrice = 0,
    currency = 'THB',
    // today = new Date(), // Unused but part of signature if needed
}: BookingSummaryProps) => {
    const { t } = useLanguage();
    const [isExpanded, setIsExpanded] = useState(false);

    const toggleExpand = () => setIsExpanded(!isExpanded);

    // Format date display
    const dateDisplay = endDate && startDate !== '-' ? `${startDate} - ${endDate}` : startDate;

    return (
        <>
            {/* Desktop Sidebar (Hidden on Mobile) */}
            <div className="hidden lg:block w-full">
                <div className="bg-muay-charcoal/80 backdrop-blur-xl border border-muay-bone/10 p-8 sticky top-32">
                    <h3 className="font-display font-bold text-2xl text-muay-bone uppercase mb-6 border-b border-muay-bone/10 pb-4">
                        {t('booking.title_main')}
                    </h3>

                    <div className="space-y-6">
                        <div>
                            <p className="text-muay-dim font-sans text-xs uppercase tracking-widest mb-1">{t('booking.selected_package')}</p>
                            <p className="text-muay-red font-display font-bold text-xl uppercase">{packageName}</p>
                        </div>

                        <div className="flex gap-4">
                            <div className="flex-1">
                                <p className="text-muay-dim font-sans text-xs uppercase tracking-widest mb-1">{t('booking.duration')}</p>
                                <div className="flex items-center gap-2 text-muay-bone">
                                    <Clock size={16} className="text-muay-red" />
                                    <span className="font-sans font-bold">{duration}</span>
                                </div>
                            </div>
                        </div>

                        <div>
                            <p className="text-muay-dim font-sans text-xs uppercase tracking-widest mb-1">{t('booking.dates')}</p>
                            <div className="flex items-center gap-2 text-muay-bone">
                                <Calendar size={16} className="text-muay-red" />
                                <span className="font-sans font-bold text-sm">{dateDisplay}</span>
                            </div>
                        </div>

                        <div className="pt-6 border-t border-muay-bone/10">
                            <p className="text-muay-dim font-sans text-xs uppercase tracking-widest mb-1">{t('booking.total_price')}</p>
                            <p className="text-muay-blue font-display font-bold text-3xl">{totalPrice.toLocaleString()} {currency}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Sticky Bottom Bar (Visible only on Mobile/Tablet) */}
            <motion.div
                className="fixed bottom-0 left-0 right-0 z-50 lg:hidden"
                initial={false}
                animate={isExpanded ? "expanded" : "collapsed"}
            >
                {/* Backdrop for expanded state */}
                <AnimatePresence>
                    {isExpanded && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsExpanded(false)}
                            className="fixed inset-0 bg-black/60 backdrop-blur-sm -z-10"
                        />
                    )}
                </AnimatePresence>

                <motion.div
                    className="bg-muay-charcoal border-t border-muay-red/30 shadow-[0_-4px_20px_rgba(0,0,0,0.5)]"
                    variants={{
                        collapsed: { height: 'auto' },
                        expanded: { height: 'auto' }
                    }}
                >
                    {/* Handle Bar & Condensed View */}
                    <div
                        onClick={toggleExpand}
                        className="px-6 py-4 flex items-center justify-between cursor-pointer bg-muay-charcoal"
                    >
                        <div className="flex flex-col">
                            <span className="text-xs text-muay-red font-sans uppercase tracking-widest">{t('booking.total_price')}</span>
                            <span className="text-xl font-display font-bold text-muay-blue">{totalPrice.toLocaleString()} {currency}</span>
                        </div>

                        <div className="flex items-center gap-3">
                            <span className="text-sm font-sans text-muay-dim uppercase hidden sm:inline-block">
                                {isExpanded ? t('booking.hide_details') : t('booking.view_details')}
                            </span>
                            <div className="w-8 h-8 rounded-full bg-muay-black/50 flex items-center justify-center border border-muay-bone/10">
                                {isExpanded ? <ChevronDown size={16} className="text-muay-bone" /> : <ChevronUp size={16} className="text-muay-bone" />}
                            </div>
                        </div>
                    </div>

                    {/* Expanded Details */}
                    <AnimatePresence>
                        {isExpanded && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden"
                            >
                                <div className="px-6 pb-8 pt-2 space-y-4 border-t border-muay-bone/5">
                                    <div className="flex justify-between items-center py-2 border-b border-muay-bone/5">
                                        <span className="text-muay-dim font-sans text-sm uppercase">{t('booking.selected_package')}</span>
                                        <span className="text-muay-red font-display font-bold uppercase">{packageName}</span>
                                    </div>
                                    <div className="flex justify-between items-center py-2 border-b border-muay-bone/5">
                                        <span className="text-muay-dim font-sans text-sm uppercase">{t('booking.duration')}</span>
                                        <span className="text-muay-bone font-sans font-bold">{duration}</span>
                                    </div>
                                    <div className="flex justify-between items-center py-2">
                                        <span className="text-muay-dim font-sans text-sm uppercase">{t('booking.dates')}</span>
                                        <span className="text-muay-bone font-sans font-bold text-sm">{dateDisplay}</span>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            </motion.div>
        </>
    );
};

export default BookingSummary;
