import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import BookingSummary from '../components/BookingSummary';
import { Calendar, User, CheckCircle, ArrowRight, ArrowLeft, Dumbbell, Home, Trophy, Sparkles, Crown, Zap, Swords, DollarSign, ChevronDown } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';

import { useLanguage } from '../contexts/LanguageContext';

const CurrencyDropdown = ({ current, rates, onChange }: { current: string, rates: any, onChange: (c: string) => void }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 bg-muay-black/80 backdrop-blur-md border border-muay-bone/10 px-4 py-2 rounded-full text-muay-bone hover:border-muay-red transition-all shadow-[0_4px_20px_rgba(0,0,0,0.3)] group"
            >
                <DollarSign size={16} className="text-muay-red group-hover:scale-110 transition-transform" />
                <span className="font-display font-bold tracking-wider">{current}</span>
                <ChevronDown size={14} className={`text-muay-dim transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute right-0 mt-2 w-48 bg-muay-charcoal border border-muay-bone/10 rounded-xl shadow-2xl overflow-hidden z-50 py-1"
                    >
                        <div className="max-h-60 overflow-y-auto custom-scrollbar">
                            {Object.keys(rates).map((code) => (
                                <button
                                    key={code}
                                    onClick={() => {
                                        onChange(code);
                                        setIsOpen(false);
                                    }}
                                    className={`w-full text-left px-4 py-3 text-sm font-sans font-bold flex items-center justify-between hover:bg-white/5 transition-colors ${current === code ? 'text-muay-blue bg-muay-blue/5' : 'text-muay-bone'}`}
                                >
                                    <span>{code}</span>
                                    {current === code && <CheckCircle size={14} />}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const BookingPage = () => {
    const { t, language } = useLanguage();
    const [searchParams] = useSearchParams();

    // --- Currency Logic ---
    const exchangeRates: { [key: string]: number } = {
        'THB': 1,
        'USD': 0.028,
        'EUR': 0.026,
        'GBP': 0.022,
        'AUD': 0.042,
        'SGD': 0.038,
        'CNY': 0.2,
        'RUB': 2.5,
        'JPY': 4.2,
    };

    const currencyMap: { [key: string]: string } = {
        'EN': 'THB', // Default to THB even for English as per user request
        'TH': 'THB',
        'CN': 'CNY',
        'RU': 'RUB',
        'JP': 'JPY',
    };

    // Initialize currency based on language immediately if possible
    const [currency, setCurrency] = useState(() => {
        if (language && currencyMap[language]) {
            return currencyMap[language];
        }
        return 'THB';
    });

    // Validates currency sync if language changes later
    useEffect(() => {
        if (language && currencyMap[language]) {
            setCurrency(currencyMap[language]);
        }
    }, [language]);

    const convertPrice = (priceInTHB: number) => {
        const rate = exchangeRates[currency] || 1;
        // Round to nice numbers
        const converted = priceInTHB * rate;

        if (currency === 'THB') return Math.round(converted).toLocaleString();

        // For other currencies, round to integers
        return converted.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 });
    };

    // --- Data Definitions (moved up for initialization) ---
    const dailyOptions = [
        { id: 'beginner', title: t('booking.daily.beginner_title'), price: `${convertPrice(500)} ${currency}`, description: t('booking.daily.beginner_desc'), priceVal: 500, icon: <Dumbbell size={32} /> },
        { id: 'pass', title: t('packages.pass_title'), price: `${convertPrice(4500)} ${currency}`, description: t('packages.pass_sub'), priceVal: 4500, icon: <Trophy size={32} /> },
        { id: 'advanced', title: t('booking.daily.advanced_title'), price: `${convertPrice(700)} ${currency}`, description: t('booking.daily.advanced_desc'), priceVal: 700, icon: <Zap size={32} /> },
        { id: 'private', title: t('booking.daily.private_title'), price: `${convertPrice(1500)} ${currency}`, description: t('booking.daily.private_desc'), priceVal: 1500, icon: <User size={32} /> },
    ];

    const campPackages = [
        {
            id: 'fighter',
            title: t('booking.camp.fighter_title'),
            price: `${convertPrice(15000)} ${currency}`,
            description: t('booking.camp.fighter_desc'),
            monthlyPrice: 15000,
            icon: <Swords size={32} />
        },
        {
            id: 'camp',
            title: t('booking.camp.camp_title'),
            titleShort: 'The Camp',
            price: `${convertPrice(35000)} ${currency}`,
            description: t('booking.camp.camp_desc'),
            popular: true,
            monthlyPrice: 35000,
            icon: <Home size={32} />
        },
        {
            id: 'legacy',
            title: t('booking.camp.legacy_title'),
            titleShort: 'The Legacy',
            price: `${convertPrice(65000)} ${currency}`,
            description: t('booking.camp.legacy_desc'),
            monthlyPrice: 65000,
            icon: <Crown size={32} />
        },
    ];

    // --- State Initialization Logic ---
    const getInitialState = () => {
        const packageId = searchParams.get('package');

        const defaultData = {
            category: '',
            classType: '',
            date: '',
            endDate: '',
            time: '',
            duration: '1 Month',
            addOns: [] as string[],
            totalPrice: 0,
            name: '',
            email: '',
            phone: ''
        };

        if (packageId) {
            const campPkg = campPackages.find(p => p.id === packageId);
            if (campPkg) {
                // It IS a camp package.
                const days = 30; // Default days for camp selection
                const monthlyPrice = (campPkg as any).monthlyPrice || 20000;
                const dailyRate = monthlyPrice / 30;
                let basePrice = days * dailyRate;
                const total = Math.round(basePrice); // No addons yet

                return {
                    step: 3,
                    data: {
                        ...defaultData,
                        category: 'camp',
                        classType: packageId,
                        totalPrice: total,
                        duration: '1 Month'
                    }
                };
            }

            const dailyPkg = dailyOptions.find(p => p.id === packageId);
            if (dailyPkg) {
                return {
                    step: 3,
                    data: {
                        ...defaultData,
                        category: 'daily',
                        classType: packageId,
                        totalPrice: dailyPkg.priceVal,
                        duration: '1 Session'
                    }
                };
            }
        }

        return { step: 1, data: defaultData };
    };

    const initialState = getInitialState();

    const [step, setStep] = useState(initialState.step);
    const [bookingData, setBookingData] = useState(initialState.data);

    // Date Logic
    const today = new Date();
    const minDate = new Date(today);
    minDate.setDate(today.getDate() + 2); // Enforce 48h notice
    const minDateString = minDate.toISOString().split('T')[0];

    // const [bookingData, setBookingData] = useState ... (REMOVED, using above)
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    // Validation State
    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [touched, setTouched] = useState<{ [key: string]: boolean }>({});

    // Validation Logic
    const validateField = (name: string, value: string) => {
        let error = '';
        switch (name) {
            case 'name':
                if (!/^[a-zA-Z\s]+$/.test(value)) {
                    error = t('booking.error_name_legal');
                } else if (value.trim().split(/\s+/).length < 2) {
                    error = t('booking.error_name_full');
                }
                break;
            case 'phone':
                if (!value.startsWith('+')) {
                    error = t('booking.error_phone_code');
                } else if (!/^\+[\d\s-]+$/.test(value) || value.length < 10) {
                    error = t('booking.error_phone_valid');
                }
                break;
            case 'email':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) {
                    error = t('booking.error_email_valid');
                } else if (value.includes('@test.com') || value.includes('@123.com') || value.includes('example.com')) {
                    error = t('booking.error_email_fake');
                }
                break;
        }
        return error;
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setBookingData(prev => ({ ...prev, [name]: value }));

        const error = validateField(name, value);
        setErrors(prev => ({
            ...prev,
            [name]: error
        }));
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
        const { name } = e.target;
        setTouched(prev => ({ ...prev, [name]: true }));
        const error = validateField(name, bookingData[name as keyof typeof bookingData] as string);
        setErrors(prev => ({ ...prev, [name]: error }));
    };

    const isFormValid = !errors.name && !errors.email && !errors.phone &&
        bookingData.name && bookingData.email && bookingData.phone;

    const handleNext = () => setStep(prev => prev + 1);

    const handleBack = () => {
        if (step === 1 && bookingData.category) {
            setBookingData(prev => ({ ...prev, category: '', classType: '' }));
        } else {
            setStep(prev => prev - 1);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSuccess(true);
        }, 2000);
    };

    // Quick Select Buttons
    const quickDurations = [
        { label: '1 Week', days: 7 },
        { label: '2 Weeks', days: 14 },
        { label: '1 Month', days: 30 },
        { label: '3 Months', days: 90, visa: 'visa-recommended' },
        { label: '6 Months', days: 180, visa: 'visa-required' },
        { label: '1 Year', days: 365, visa: 'visa-required' },
    ];

    const addOnOptions = [
        { id: 'airport', label: t('booking.addon_airport'), price: 1500, priceDisplay: `${convertPrice(1500)} ${currency}` },
        { id: 'gear', label: t('booking.addon_gear'), price: 2000, priceDisplay: `${convertPrice(2000)} ${currency}` },
        { id: 'visa', label: t('booking.addon_visa'), price: 0, priceDisplay: 'Free' },
    ];

    const timeSlots = ['08:00', '10:00', '14:00', '16:00', '18:00'];

    const getPackageTitle = (id: string) => {
        const camp = campPackages.find(p => p.id === id);
        if (camp) return camp.title;
        const daily = dailyOptions.find(o => o.id === id);
        if (daily) return daily.title;
        return '';
    };

    // --- Date & Price Logic ---

    // Calculate number of days between two dates
    const calculateDays = (start: string, end: string) => {
        if (!start || !end) return 0;
        const startDate = new Date(start);
        const endDate = new Date(end);
        const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays; // inclusive? usually hotel logic is nights, assuming nights here.
    };

    // Calculate Total Price based on Days + Package + Addons
    const calculateTotal = (days: number, currentAddOns: string[], classType: string, category: string) => {
        if (category === 'daily') {
            const option = dailyOptions.find(o => o.id === classType);
            return option ? option.priceVal : 0;
        }

        // CAMP LOGIC
        const pkg = campPackages.find(p => p.id === classType);
        if (!pkg) return 0;

        const monthlyPrice = (pkg as any).monthlyPrice || 20000;
        const dailyRate = monthlyPrice / 30;

        // Base Price = days * dailyRate
        let basePrice = days * dailyRate;

        // Add-ons
        const addOnsPrice = currentAddOns.reduce((total, id) => {
            const addOn = addOnOptions.find(opt => opt.id === id);
            return total + (addOn ? addOn.price : 0);
        }, 0);

        return Math.round(basePrice + addOnsPrice);
    };

    const handleCampDateChange = (field: 'date' | 'endDate', value: string) => {
        const newData = { ...bookingData, [field]: value };

        // Ensure endDate is after startDate
        if (newData.date && newData.endDate) {
            if (new Date(newData.endDate) <= new Date(newData.date)) {
                // Auto-push endDate
                const newEnd = new Date(newData.date);
                newEnd.setDate(newEnd.getDate() + 1);
                newData.endDate = newEnd.toISOString().split('T')[0];
            }
        }

        const days = calculateDays(newData.date, newData.endDate);
        const newTotal = calculateTotal(days, newData.addOns, newData.classType, 'camp');

        let durationLabel = `${days} Days`;
        if (days >= 365) durationLabel = '1 Year';
        else if (days >= 180) durationLabel = '6 Months';
        else if (days >= 90) durationLabel = '3 Months';
        else if (days >= 30) durationLabel = '1 Month';

        setBookingData({
            ...newData,
            duration: durationLabel,
            totalPrice: newTotal
        });
    };

    const handleQuickDuration = (days: number) => {
        if (!bookingData.date) {
            // If no start date, set today + 2
            const start = new Date(minDate);
            const end = new Date(start);
            end.setDate(start.getDate() + days);

            handleCampDateChange('date', start.toISOString().split('T')[0]);
            setTimeout(() => handleCampDateChange('endDate', end.toISOString().split('T')[0]), 0);

            // Better: set both at once
            const sStr = start.toISOString().split('T')[0];
            const eStr = end.toISOString().split('T')[0];
            const total = calculateTotal(days, bookingData.addOns, bookingData.classType, 'camp');

            let durationLabel = `${days} Days`;
            if (days >= 30) durationLabel = '1 Month'; // Simplified label logic

            setBookingData(prev => ({
                ...prev,
                date: sStr,
                endDate: eStr,
                duration: durationLabel,
                totalPrice: total
            }));
            return;
        }

        // Use existing start date
        const start = new Date(bookingData.date);
        const end = new Date(start);
        end.setDate(start.getDate() + days);
        const eStr = end.toISOString().split('T')[0];

        const total = calculateTotal(days, bookingData.addOns, bookingData.classType, 'camp');
        setBookingData(prev => ({
            ...prev,
            endDate: eStr,
            duration: `${days} Days`,
            totalPrice: total
        }));
    };

    const toggleAddOn = (id: string) => {
        const newAddOns = bookingData.addOns.includes(id)
            ? bookingData.addOns.filter(a => a !== id)
            : [...bookingData.addOns, id];

        // Recalc
        const days = calculateDays(bookingData.date, bookingData.endDate);
        const newTotal = calculateTotal(days, newAddOns, bookingData.classType, bookingData.category);

        setBookingData(prev => ({ ...prev, addOns: newAddOns, totalPrice: newTotal }));
    };

    // Initialize price when selecting option
    const selectOption = (id: string, category: string) => {
        if (category === 'camp') {
            const days = (bookingData.date && bookingData.endDate) ? calculateDays(bookingData.date, bookingData.endDate) : 30;
            const total = calculateTotal(days, bookingData.addOns, id, 'camp');
            setBookingData(prev => ({ ...prev, classType: id, totalPrice: total, duration: '1 Month', category: 'camp' }));
        } else {
            const option = dailyOptions.find(o => o.id === id);
            const price = option ? option.priceVal : 0;
            setBookingData(prev => ({ ...prev, classType: id, totalPrice: price, duration: '1 Session', category: 'daily' }));
        }
        handleNext();
    };

    // --- Visa Logic ---
    const getVisaStatus = () => {
        const days = calculateDays(bookingData.date, bookingData.endDate);
        if (days > 90) return { status: 'warning', text: t('booking.visa_warning') };
        if (days > 60) return { status: 'info', text: t('booking.visa_info') };
        if (days > 0) return { status: 'success', text: t('booking.visa_success') };
        return null;
    };
    const visaInfo = getVisaStatus();

    // REMOVED useEffect for search params

    return (
        <div
            className="min-h-screen bg-transparent pt-32 pb-24 px-6 relative overflow-hidden"
        >
            {/* Background Gradients */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-t from-muay-black via-muay-black/50 to-transparent z-10" />
                <div className="absolute inset-0 bg-muay-red/10 mix-blend-overlay z-10" />
                <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-muay-red/20 rounded-full blur-[120px] mix-blend-screen opacity-50" />
            </div>



            <motion.div transition={{ type: "spring", stiffness: 300, damping: 30 }} className={`w-full max-w-7xl mx-auto px-4 md:px-6 py-12 grid grid-cols-1 ${step < 3 ? 'lg:grid-cols-1 place-items-center' : 'lg:grid-cols-3'} gap-12 relative z-10`}>
                {/* Currency Switcher - Grid Aligned */}
                <div className="hidden lg:block absolute top-0 right-6 z-30">
                    <CurrencyDropdown
                        current={currency}
                        rates={exchangeRates}
                        onChange={setCurrency}
                    />
                </div>
                <motion.div layout className={`${step === 1 ? 'w-full max-w-4xl' : step === 2 ? 'w-full max-w-6xl' : 'lg:col-span-2'} space-y-8`}>

                    {/* Main Content Render Logic */}
                    {/* ... (Keep Progress Bar & Success State) ... */}

                    <AnimatePresence mode="wait">
                        {step === 1 && (
                            <motion.div
                                key="step1"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="grid grid-cols-1 md:grid-cols-2 gap-8"
                            >
                                <div
                                    onClick={() => {
                                        setBookingData(prev => ({ ...prev, category: 'daily', classType: '', totalPrice: 0 }));
                                        handleNext();
                                    }}
                                    className="group relative h-[300px] border border-muay-bone/10 bg-muay-black/50 p-8 flex flex-col justify-end overflow-hidden cursor-pointer hover:border-muay-blue hover:shadow-[0_0_20px_rgba(82,175,252,0.3)] transition-all"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent z-0" />
                                    <Dumbbell className="text-muay-red mb-4 relative z-10 group-hover:text-muay-blue transition-colors duration-300" size={40} />
                                    <h3 className="text-3xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-t from-white to-white/50 uppercase italic z-10 group-hover:scale-105 transition-transform origin-bottom-left">{t('booking.step_1_daily_title')}</h3>
                                    <p className="relative z-10 text-muay-dim mt-2 font-sans text-sm">{t('booking.step_1_daily_desc')}</p>
                                </div>

                                <div
                                    onClick={() => {
                                        setBookingData(prev => ({ ...prev, category: 'camp', classType: '', totalPrice: 0 }));
                                        handleNext();
                                    }}
                                    className="group relative h-[300px] border border-muay-bone/10 bg-muay-black/50 p-8 flex flex-col justify-end overflow-hidden cursor-pointer hover:border-muay-blue hover:shadow-[0_0_20px_rgba(82,175,252,0.3)] transition-all"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent z-0" />
                                    <Home className="text-muay-red mb-4 relative z-10 group-hover:text-muay-blue transition-colors duration-300" size={40} />
                                    <h3 className="text-3xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-t from-white to-white/50 uppercase italic z-10 group-hover:scale-105 transition-transform origin-bottom-left">{t('booking.step_1_camp_title')}</h3>
                                    <p className="relative z-10 text-muay-dim mt-2 font-sans text-sm">{t('booking.step_1_camp_desc')}</p>
                                </div>
                            </motion.div>
                        )}


                        {step === 2 && (
                            <motion.div
                                key="step2"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="grid grid-cols-1 md:grid-cols-3 gap-6"
                            >
                                {bookingData.category === 'camp' ? (
                                    <>
                                        {campPackages.map((pkg) => (
                                            <div
                                                key={pkg.id}
                                                onClick={() => selectOption(pkg.id, 'camp')}
                                                className={`group relative border bg-muay-black/50 p-8 flex flex-col justify-between overflow-hidden cursor-pointer transition-all h-[400px]
                                            ${bookingData.classType === pkg.id ? 'border-muay-red bg-muay-red/5 ring-1 ring-muay-red shadow-[0_0_30px_rgba(220,0,0,0.1)]' : 'border-muay-bone/10 hover:border-muay-blue/50 hover:bg-muay-blue/5 hover:shadow-[0_0_20px_rgba(82,175,252,0.1)]'}`}
                                            >
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent z-0" />

                                                {/* Content */}
                                                <div className="relative z-10 flex flex-col h-full">
                                                    <div>
                                                        <div className="flex justify-between items-start mb-4">
                                                            <div className={`mb-4 transition-colors ${bookingData.classType === pkg.id ? 'text-muay-red' : 'text-muay-dim group-hover:text-muay-blue'}`}>
                                                                {pkg.icon}
                                                            </div>
                                                            {bookingData.classType === pkg.id && <CheckCircle className="text-muay-red" size={24} />}
                                                        </div>

                                                        <h3 className="text-2xl font-display font-bold text-white uppercase italic mb-2">{pkg.title}</h3>
                                                        <p className="text-muay-dim font-sans text-sm leading-relaxed mb-6">{pkg.description}</p>
                                                    </div>

                                                    <div className="mt-auto pt-6 border-t border-white/10">
                                                        <p className="font-display font-bold text-xl text-white">{pkg.price}</p>
                                                        {pkg.id === 'legacy' && (
                                                            <div className="mt-2 text-[10px] uppercase tracking-widest text-green-500 font-bold border border-green-500/30 px-2 py-1 inline-block rounded">
                                                                DTV Visa Support
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </>
                                ) : (
                                    <>
                                        {dailyOptions.map((opt) => (
                                            <div
                                                key={opt.id}
                                                onClick={() => selectOption(opt.id, 'daily')}
                                                className={`group relative border bg-muay-black/50 p-8 flex flex-col justify-between overflow-hidden cursor-pointer transition-all h-[300px]
                                            ${bookingData.classType === opt.id ? 'border-muay-red bg-muay-red/5 ring-1 ring-muay-red' : 'border-muay-bone/10 hover:border-muay-blue/50 hover:bg-muay-blue/5 hover:shadow-[0_0_20px_rgba(82,175,252,0.1)]'}`}
                                            >
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent z-0" />
                                                <div className="relative z-10">
                                                    <div className={`mb-4 transition-colors ${bookingData.classType === opt.id ? 'text-muay-red' : 'text-muay-dim group-hover:text-muay-blue'}`}>
                                                        {opt.icon}
                                                    </div>
                                                    <h3 className="text-2xl font-display font-bold text-white uppercase italic mb-2">{opt.title}</h3>
                                                    <p className="text-muay-dim font-sans text-sm">{opt.description}</p>
                                                </div>
                                                <div className="relative z-10 pt-6 border-t border-white/10 mt-auto">
                                                    <p className="font-display font-bold text-xl text-white">{opt.price}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </>
                                )}
                            </motion.div>
                        )}


                        {step === 3 && (
                            <motion.div
                                key="step3"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                            >
                                <h3 className="font-display font-bold text-2xl text-muay-bone uppercase mb-8 flex items-center gap-3">
                                    <span className="w-8 h-8 rounded-full bg-muay-gradient text-white flex items-center justify-center text-sm">3</span>
                                    {bookingData.category === 'camp' ? t('booking.step_3_title_camp') : t('booking.step_3_title_daily')}
                                </h3>

                                {bookingData.category === 'camp' ? (
                                    <>
                                        {/* Date Selection */}
                                        <div className="grid grid-cols-1 gap-6">
                                            <div className="flex justify-between items-end">
                                                <label className="font-sans text-muay-dim text-sm uppercase tracking-widest">{t('booking.select_dates')}</label>
                                                {bookingData.date && bookingData.endDate && (
                                                    <span className="text-muay-red font-bold font-sans">
                                                        {calculateDays(bookingData.date, bookingData.endDate)} Days
                                                    </span>
                                                )}
                                            </div>

                                            {/* Quick Select */}
                                            <div className="flex flex-wrap gap-2">
                                                {quickDurations.map(q => (
                                                    <button
                                                        key={q.label}
                                                        type="button"
                                                        onClick={() => handleQuickDuration(q.days)}
                                                        className="px-4 py-2 border border-muay-bone/10 bg-muay-black/30 text-xs font-sans uppercase tracking-wider text-muay-bone hover:border-muay-blue hover:text-muay-blue transition-all"
                                                    >
                                                        {q.label}
                                                    </button>
                                                ))}
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div>
                                                    <label className="text-xs text-muay-dim mb-2 block">{t('booking.check_in')}</label>
                                                    <div className="relative">
                                                        <Calendar className={`absolute left-4 top-1/2 -translate-y-1/2 ${bookingData.date ? 'text-muay-red' : 'text-muay-dim'}`} size={20} />
                                                        <input
                                                            type="date"
                                                            required
                                                            min={minDateString}
                                                            value={bookingData.date}
                                                            onChange={(e) => handleCampDateChange('date', e.target.value)}
                                                            onClick={(e) => e.currentTarget.showPicker()}
                                                            className="w-full bg-muay-black/50 border border-muay-bone/10 py-4 pl-12 pr-4 text-muay-bone focus:border-muay-blue outline-none transition-colors appearance-none cursor-pointer"
                                                            style={{ colorScheme: 'dark' }}
                                                        />
                                                    </div>
                                                </div>
                                                <div>
                                                    <label className="text-xs text-muay-dim mb-2 block">{t('booking.check_out')}</label>
                                                    <div className="relative">
                                                        <Calendar className={`absolute left-4 top-1/2 -translate-y-1/2 ${bookingData.endDate ? 'text-muay-red' : 'text-muay-dim'}`} size={20} />
                                                        <input
                                                            type="date"
                                                            required
                                                            min={bookingData.date || minDateString}
                                                            value={bookingData.endDate}
                                                            onChange={(e) => handleCampDateChange('endDate', e.target.value)}
                                                            onClick={(e) => e.currentTarget.showPicker()}
                                                            className="w-full bg-muay-black/50 border border-muay-bone/10 py-4 pl-12 pr-4 text-muay-bone focus:border-muay-blue outline-none transition-colors appearance-none cursor-pointer"
                                                            style={{ colorScheme: 'dark' }}
                                                        />
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Visa Guide */}
                                            {visaInfo && bookingData.endDate && (
                                                <motion.div
                                                    initial={{ opacity: 0, y: 10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    className={`p-4 border-l-4 ${visaInfo.status === 'warning' ? 'border-yellow-500 bg-yellow-500/10' : visaInfo.status === 'success' ? 'border-green-500 bg-green-500/10' : 'border-blue-500 bg-blue-500/10'}`}
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <Sparkles size={18} className={visaInfo.status === 'warning' ? 'text-yellow-500' : visaInfo.status === 'success' ? 'text-green-500' : 'text-blue-500'} />
                                                        <p className="font-sans text-sm text-muay-bone">
                                                            <span className="font-bold uppercase mr-2">{t('booking.visa_guide')}</span>
                                                            {visaInfo.text}
                                                        </p>
                                                    </div>
                                                </motion.div>
                                            )}
                                        </div>

                                        {/* Add-Ons */}
                                        <div className="mt-8">
                                            <label className="block font-sans text-muay-dim text-sm uppercase tracking-widest mb-4">{t('booking.addons_label')}</label>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                                {addOnOptions.map(option => (
                                                    <div
                                                        key={option.id}
                                                        onClick={() => toggleAddOn(option.id)}
                                                        className={`cursor-pointer p-4 border flex items-center gap-3 transition-all ${bookingData.addOns.includes(option.id) ? 'border-muay-red bg-muay-red/10' : 'border-muay-bone/10 hover:border-muay-blue/50 hover:bg-muay-blue/5'}`}
                                                    >
                                                        <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${bookingData.addOns.includes(option.id) ? 'bg-muay-red border-muay-red text-white' : 'border-muay-bone/30'}`}>
                                                            {bookingData.addOns.includes(option.id) && <CheckCircle size={14} />}
                                                        </div>
                                                        <div>
                                                            <p className="font-bold text-muay-bone text-sm">{option.label}</p>
                                                            <p className="text-xs text-muay-red">{option.price === 0 ? 'Free' : `+${option.priceDisplay || option.price}`}</p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </>
                                ) : (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div>
                                            <label className="block font-sans text-muay-dim text-sm uppercase tracking-widest mb-3">{t('booking.date_label')}</label>
                                            <div className="relative">
                                                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-muay-red" size={20} />
                                                <input
                                                    type="date"
                                                    required
                                                    value={bookingData.date}
                                                    onClick={(e) => e.currentTarget.showPicker()}
                                                    style={{ colorScheme: 'dark' }}
                                                    onChange={(e) => setBookingData({ ...bookingData, date: e.target.value })}
                                                    className="w-full bg-muay-black/50 border border-muay-bone/10 py-4 pl-12 pr-4 text-muay-bone focus:border-muay-blue outline-none transition-colors appearance-none cursor-pointer"
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block font-sans text-muay-dim text-sm uppercase tracking-widest mb-3">{t('booking.time_label')}</label>
                                            <div className="grid grid-cols-2 gap-3">
                                                {timeSlots.map(time => (
                                                    <button
                                                        key={time}
                                                        type="button"
                                                        onClick={() => setBookingData({ ...bookingData, time })}
                                                        className={`py-3 border text-sm font-sans transition-all ${bookingData.time === time ? 'bg-muay-gradient text-white border-transparent' : 'border-muay-bone/10 text-muay-bone hover:border-muay-bone/30'}`}
                                                    >
                                                        {time}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </motion.div>
                        )}

                        {step === 4 && (
                            <motion.div
                                key="step4"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                            >
                                <h3 className="font-display font-bold text-2xl text-muay-bone uppercase mb-8 flex items-center gap-3">
                                    <span className="w-8 h-8 rounded-full bg-muay-gradient text-white flex items-center justify-center text-sm">4</span>
                                    {t('booking.step_4_title')}
                                </h3>
                                <div className="space-y-6">
                                    <div>
                                        <label className="block font-sans text-muay-dim text-sm uppercase tracking-widest mb-2">{t('booking.label_name')}</label>
                                        <div className="relative">
                                            <User className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${!errors.name && bookingData.name ? 'text-green-500' : 'text-muay-red'}`} size={20} />
                                            <input
                                                type="text"
                                                name="name"
                                                placeholder={t('booking.placeholder_name')}
                                                required
                                                value={bookingData.name}
                                                onChange={handleInputChange}
                                                onBlur={handleBlur}
                                                className={`w-full bg-muay-black/50 border py-4 pl-12 pr-12 text-muay-bone outline-none transition-colors ${errors.name && touched.name
                                                    ? 'border-red-500 focus:border-red-500'
                                                    : !errors.name && bookingData.name
                                                        ? 'border-green-500/50 focus:border-green-500'
                                                        : 'border-muay-bone/10 focus:border-muay-blue'
                                                    }`}
                                            />
                                            {!errors.name && bookingData.name && (
                                                <CheckCircle className="absolute right-4 top-1/2 -translate-y-1/2 text-green-500" size={20} />
                                            )}
                                        </div>
                                        {errors.name && touched.name && (
                                            <p className="mt-2 text-xs text-red-500 font-sans">{errors.name}</p>
                                        )}
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block font-sans text-muay-dim text-sm uppercase tracking-widest mb-2">{t('booking.label_email')}</label>
                                            <div className="relative">
                                                <input
                                                    type="email"
                                                    name="email"
                                                    placeholder="john@example.com"
                                                    required
                                                    value={bookingData.email}
                                                    onChange={handleInputChange}
                                                    onBlur={handleBlur}
                                                    className={`w-full bg-muay-black/50 border py-4 pl-4 pr-12 text-muay-bone outline-none transition-colors ${errors.email && touched.email
                                                        ? 'border-red-500 focus:border-red-500'
                                                        : !errors.email && bookingData.email
                                                            ? 'border-green-500/50 focus:border-green-500'
                                                            : 'border-muay-bone/10 focus:border-muay-blue'
                                                        }`}
                                                />
                                                {!errors.email && bookingData.email && (
                                                    <CheckCircle className="absolute right-4 top-1/2 -translate-y-1/2 text-green-500" size={20} />
                                                )}
                                            </div>
                                            {errors.email && touched.email && (
                                                <p className="mt-2 text-xs text-red-500 font-sans">{errors.email}</p>
                                            )}
                                        </div>
                                        <div>
                                            <label className="block font-sans text-muay-dim text-sm uppercase tracking-widest mb-2">{t('booking.label_phone')}</label>
                                            <div className="relative">
                                                <input
                                                    type="tel"
                                                    name="phone"
                                                    placeholder="+66 81 234 5678"
                                                    required
                                                    value={bookingData.phone}
                                                    onChange={handleInputChange}
                                                    onBlur={handleBlur}
                                                    className={`w-full bg-muay-black/50 border py-4 pl-4 pr-12 text-muay-bone outline-none transition-colors ${errors.phone && touched.phone
                                                        ? 'border-red-500 focus:border-red-500'
                                                        : !errors.phone && bookingData.phone
                                                            ? 'border-green-500/50 focus:border-green-500'
                                                            : 'border-muay-bone/10 focus:border-muay-blue'
                                                        }`}
                                                />
                                                {!errors.phone && bookingData.phone && (
                                                    <CheckCircle className="absolute right-4 top-1/2 -translate-y-1/2 text-green-500" size={20} />
                                                )}
                                            </div>
                                            {errors.phone && touched.phone && (
                                                <p className="mt-2 text-xs text-red-500 font-sans">{errors.phone}</p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                    </AnimatePresence >

                    {/* Navigation Buttons */}
                    {
                        !isSuccess && (
                            <div className="flex justify-between mt-12 pt-8 border-t border-muay-bone/10">
                                <button
                                    onClick={handleBack}
                                    disabled={step === 1 && !bookingData.category}
                                    className={`flex items-center gap-2 font-display font-bold uppercase tracking-wider transition-colors ${step === 1 && !bookingData.category ? 'opacity-0 pointer-events-none' : 'text-muay-dim hover:text-muay-blue'}`}
                                >
                                    <ArrowLeft size={20} /> {t('booking.btn_back')}
                                </button>

                                {step < 4 ? (
                                    <button
                                        onClick={handleNext}
                                        disabled={
                                            (step === 1 && !bookingData.category) ||
                                            (step === 2 && !bookingData.classType) ||
                                            (step === 3 && bookingData.category === 'camp' && !bookingData.date) ||
                                            (step === 3 && bookingData.category === 'daily' && (!bookingData.date || !bookingData.time))
                                        }
                                        className="flex items-center gap-2 bg-muay-bone text-muay-black px-8 py-3 font-display font-bold uppercase tracking-wider hover:bg-muay-gradient hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {t('booking.btn_next')} <ArrowRight size={20} />
                                    </button>
                                ) : (
                                    <button
                                        onClick={handleSubmit}
                                        disabled={isSubmitting || !isFormValid}
                                        className={`flex items-center gap-2 px-8 py-3 font-display font-bold uppercase tracking-wider transition-all
                                        ${isSubmitting || !isFormValid
                                                ? 'bg-muay-charcoal text-muay-dim opacity-50 cursor-not-allowed'
                                                : 'bg-muay-gradient text-white hover:brightness-110 animate-pulse shadow-[0_0_20px_rgba(220,38,38,0.5)]'
                                            }`}
                                    >
                                        {isSubmitting ? t('booking.btn_processing') : `${t('booking.btn_confirm')} (${bookingData.totalPrice > 0 ? convertPrice(bookingData.totalPrice) + ' ' + currency : 'Booking'})`}
                                    </button>
                                )}
                            </div>
                        )
                    }
                </motion.div >


                {/* Sidebar */}
                <AnimatePresence>
                    {step >= 3 && (
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ duration: 0.4, ease: "easeInOut" }}
                            className="lg:col-span-1"
                        >
                            {/* Booking Summary - Desktop & Mobile */}
                            {bookingData.classType && (
                                <BookingSummary
                                    packageName={getPackageTitle(bookingData.classType)}
                                    duration={bookingData.duration}
                                    startDate={bookingData.date}
                                    endDate={bookingData.endDate}
                                    totalPrice={Number(convertPrice(bookingData.totalPrice).replace(/,/g, ''))}
                                    currency={currency}
                                />
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div >
        </div >
    );
};

export default BookingPage;
