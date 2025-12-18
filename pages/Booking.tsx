import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import BookingSummary from '../components/BookingSummary';
import { Calendar, User, CheckCircle, ArrowRight, ArrowLeft, Dumbbell, Home, Trophy, Sparkles, Crown } from 'lucide-react';

const BookingPage = () => {
    const [step, setStep] = useState(1);

    // Date Logic
    const today = new Date();
    const minDate = new Date(today);
    minDate.setDate(today.getDate() + 2); // Enforce 48h notice
    const minDateString = minDate.toISOString().split('T')[0];

    const [bookingData, setBookingData] = useState({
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
    });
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
                    error = 'Please enter your full legal name (no numbers or special characters).';
                } else if (value.trim().split(/\s+/).length < 2) {
                    error = 'Please enter your full name (First & Last Name).';
                }
                break;
            case 'phone':
                if (!value.startsWith('+')) {
                    error = 'Please include country code (e.g., +66).';
                } else if (!/^\+[\d\s-]+$/.test(value) || value.length < 10) {
                    error = 'Please enter a valid international phone number.';
                }
                break;
            case 'email':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) {
                    error = 'Please enter a valid email address.';
                } else if (value.includes('@test.com') || value.includes('@123.com') || value.includes('example.com')) {
                    error = 'Please use a real email address.';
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

    const dailyOptions = [
        { id: 'beginner', title: 'Beginner Class', price: '500 THB', description: 'Fundamentals and fitness focus.' },
        { id: 'advanced', title: 'Advanced Tactics', price: '700 THB', description: 'Clinching, sparring, and technique.' },
        { id: 'private', title: 'Private Session', price: '1500 THB', description: '1-on-1 with a champion trainer.' },
    ];

    const campPackages = [
        {
            id: 'fighter',
            title: 'The Fighter',
            price: '15,000 THB',
            description: 'Shared Room + 2x Daily Training.',
            monthlyPrice: 15000
        },
        {
            id: 'camp',
            title: 'The Camp',
            titleShort: 'The Camp',
            price: '35,000 THB',
            description: 'Private AC Room + 2x Training + Airport Pickup.',
            popular: true,
            monthlyPrice: 35000
        },
        {
            id: 'legacy',
            title: 'The Legacy',
            titleShort: 'The Legacy',
            price: '65,000 THB',
            description: 'Suite + 1-on-1s + DTV Visa Support.',
            monthlyPrice: 65000
        },
    ];

    // Quick Select Buttons
    const quickDurations = [
        { label: '1 Week', days: 7 },
        { label: '2 Weeks', days: 14 },
        { label: '1 Month', days: 30 },
        { label: '3 Months', days: 90, visa: 'visa-recommended' },
        { label: '6 Months', days: 180, visa: 'visa-required' },
        { label: '1 Year', days: 365, visa: 'visa-required' },
    ];

    const campDurations = [
        { label: '1 Week', price: 6000, days: 7 },
        { label: '2 Weeks', price: 11000, days: 14 },
        { label: '1 Month', price: 20000, days: 30 },
        { label: '3 Months (Visa)', price: 55000, days: 90 },
        { label: '6 Months (Visa)', price: 100000, days: 180 },
        { label: '1 Year', price: 180000, days: 365 },
    ];

    const addOnOptions = [
        { id: 'airport', label: 'Airport Pickup', price: 1500 },
        { id: 'gear', label: 'Gear Rental', price: 2000 },
        { id: 'visa', label: 'Visa Consultant Call', price: 0 },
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
            // Standard daily flow usually fixed price, ignoring days for now unless multi-class logic added later
            return option ? parseInt(option.price.replace(/\D/g, '')) : 0;
        }

        // CAMP LOGIC
        const pkg = campPackages.find(p => p.id === classType);
        if (!pkg) return 0;

        const monthlyPrice = (pkg as any).monthlyPrice || 20000;
        const dailyRate = monthlyPrice / 30;

        // Base Price = days * dailyRate
        // Apply simple bulk discount? For now linear.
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
                // If end date is invalid, just set state, maybe show error later or relies on min attribute
                // For better UX, auto-push endDate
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
            setTimeout(() => handleCampDateChange('endDate', end.toISOString().split('T')[0]), 0); // React batching workaround or just set both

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
        const days = bookingData.category === 'camp' ? calculateDays(bookingData.date, bookingData.endDate) : 1;
        const newTotal = calculateTotal(days, newAddOns, bookingData.classType, bookingData.category);

        setBookingData(prev => ({ ...prev, addOns: newAddOns, totalPrice: newTotal }));
    };

    // Initialize price when selecting option
    const selectOption = (id: string) => {
        // ... implementation for switching options ...
        // For camp, default to 1 Month if no dates
        if (bookingData.category === 'camp') {
            // If dates exist, recalc. If not, set default 30 days
            const days = (bookingData.date && bookingData.endDate) ? calculateDays(bookingData.date, bookingData.endDate) : 30;
            const total = calculateTotal(days, bookingData.addOns, id, 'camp');
            setBookingData(prev => ({ ...prev, classType: id, totalPrice: total, duration: '1 Month' }));
        } else {
            // Daily
            const option = dailyOptions.find(o => o.id === id);
            const price = option ? parseInt(option.price.replace(/\D/g, '')) : 0;
            setBookingData(prev => ({ ...prev, classType: id, totalPrice: price, duration: '1 Session' }));
        }
    };

    // --- Visa Logic ---
    const getVisaStatus = () => {
        const days = calculateDays(bookingData.date, bookingData.endDate);
        if (days > 90) return { status: 'warning', text: 'Visa Required (DTV or ED Recommended)' };
        if (days > 60) return { status: 'info', text: 'Tourist Visa Required (60 Days)' };
        if (days > 0) return { status: 'success', text: 'Visa Exempt (30-60 Days depending on country)' };
        return null;
    };
    const visaInfo = getVisaStatus();


    return (
        <div className="min-h-screen bg-muay-black pt-32 pb-24 px-6 relative overflow-hidden">
            {/* ... Background ... */}
            <div className="container mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12 relative z-10">
                <div className="lg:col-span-2 space-y-8">

                    {/* Main Content Render Logic */}
                    {/* ... (Keep Progress Bar & Success State) ... */}

                    <AnimatePresence mode="wait">
                        {step === 1 && (
                            <motion.div
                                key="step1"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="grid grid-cols-1 md:grid-cols-2 gap-6"
                            >
                                <div
                                    onClick={() => { setBookingData(prev => ({ ...prev, category: 'daily', classType: 'beginner' })); handleNext(); }}
                                    className="group relative h-[300px] border border-muay-bone/10 bg-muay-black/50 p-8 flex flex-col justify-end overflow-hidden cursor-pointer hover:border-muay-red transition-all"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent z-0" />
                                    <Dumbbell className="text-muay-red mb-4 relative z-10" size={40} />
                                    <h3 className="text-3xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-t from-white to-white/50 uppercase italic z-10 group-hover:scale-105 transition-transform origin-bottom-left">Daily Training <br />& Classes</h3>
                                    <p className="relative z-10 text-muay-dim mt-2 font-sans text-sm">Drop-in classes, private sessions, and sparring.</p>
                                </div>

                                <div
                                    onClick={() => { setBookingData(prev => ({ ...prev, category: 'camp', classType: 'camp' })); handleNext(); }}
                                    className="group relative h-[300px] border border-muay-bone/10 bg-muay-black/50 p-8 flex flex-col justify-end overflow-hidden cursor-pointer hover:border-muay-red transition-all"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent z-0" />
                                    <Home className="text-muay-red mb-4 relative z-10" size={40} />
                                    <h3 className="text-3xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-t from-white to-white/50 uppercase italic z-10 group-hover:scale-105 transition-transform origin-bottom-left">Full Camp <br />& Accommodation</h3>
                                    <p className="relative z-10 text-muay-dim mt-2 font-sans text-sm">All-inclusive Muay Thai training and living on-site.</p>
                                </div>
                            </motion.div>
                        )}

                        {step === 2 && (
                            <motion.div
                                key="step2"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                            >
                                <h3 className="font-display font-bold text-2xl text-muay-bone uppercase mb-8 flex items-center gap-3">
                                    <span className="w-8 h-8 rounded-full bg-muay-gradient text-white flex items-center justify-center text-sm">2</span>
                                    {bookingData.classType === 'camp' ? 'Plan Your Stay' : 'Choose Date & Time'}
                                </h3>

                                {bookingData.classType === 'camp' ? (
                                    <div className="space-y-10">

                                        {/* Date Selection */}
                                        <div className="grid grid-cols-1 gap-6">
                                            <div className="flex justify-between items-end">
                                                <label className="font-sans text-muay-dim text-sm uppercase tracking-widest">Select Dates</label>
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
                                                        className="px-4 py-2 border border-muay-bone/10 bg-muay-black/30 text-xs font-sans uppercase tracking-wider text-muay-bone hover:border-muay-red transition-all"
                                                    >
                                                        {q.label}
                                                    </button>
                                                ))}
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div>
                                                    <label className="text-xs text-muay-dim mb-2 block">Check-in</label>
                                                    <div className="relative">
                                                        <Calendar className={`absolute left-4 top-1/2 -translate-y-1/2 ${bookingData.date ? 'text-muay-red' : 'text-muay-dim'}`} size={20} />
                                                        <input
                                                            type="date"
                                                            required
                                                            min={minDateString}
                                                            value={bookingData.date}
                                                            onChange={(e) => handleCampDateChange('date', e.target.value)}
                                                            onClick={(e) => e.currentTarget.showPicker()}
                                                            className="w-full bg-muay-black/50 border border-muay-bone/10 py-4 pl-12 pr-4 text-muay-bone focus:border-muay-red outline-none transition-colors appearance-none cursor-pointer"
                                                            style={{ colorScheme: 'dark' }}
                                                        />
                                                    </div>
                                                </div>
                                                <div>
                                                    <label className="text-xs text-muay-dim mb-2 block">Check-out</label>
                                                    <div className="relative">
                                                        <Calendar className={`absolute left-4 top-1/2 -translate-y-1/2 ${bookingData.endDate ? 'text-muay-red' : 'text-muay-dim'}`} size={20} />
                                                        <input
                                                            type="date"
                                                            required
                                                            min={bookingData.date || minDateString}
                                                            value={bookingData.endDate}
                                                            onChange={(e) => handleCampDateChange('endDate', e.target.value)}
                                                            onClick={(e) => e.currentTarget.showPicker()}
                                                            className="w-full bg-muay-black/50 border border-muay-bone/10 py-4 pl-12 pr-4 text-muay-bone focus:border-muay-red outline-none transition-colors appearance-none cursor-pointer"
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
                                                            <span className="font-bold uppercase mr-2">Visa Guide:</span>
                                                            {visaInfo.text}
                                                        </p>
                                                    </div>
                                                </motion.div>
                                            )}
                                        </div>

                                        {/* Add-Ons */}
                                        <div>
                                            <label className="block font-sans text-muay-dim text-sm uppercase tracking-widest mb-4">Add-Ons</label>
                                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                                {addOnOptions.map(option => (
                                                    <div
                                                        key={option.id}
                                                        onClick={() => toggleAddOn(option.id)}
                                                        className={`cursor-pointer p-4 border flex items-center gap-3 transition-all ${bookingData.addOns.includes(option.id) ? 'border-muay-red bg-muay-red/10' : 'border-muay-bone/10 hover:border-muay-bone/30'}`}
                                                    >
                                                        <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${bookingData.addOns.includes(option.id) ? 'bg-muay-red border-muay-red text-white' : 'border-muay-bone/30'}`}>
                                                            {bookingData.addOns.includes(option.id) && <CheckCircle size={14} />}
                                                        </div>
                                                        <div>
                                                            <p className="font-bold text-muay-bone text-sm">{option.label}</p>
                                                            <p className="text-xs text-muay-red">{option.price === 0 ? 'Free' : `+${option.price} THB`}</p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div>
                                            <label className="block font-sans text-muay-dim text-sm uppercase tracking-widest mb-3">Date</label>
                                            <div className="relative">
                                                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-muay-red" size={20} />
                                                <input
                                                    type="date"
                                                    required
                                                    value={bookingData.date}
                                                    onClick={(e) => e.currentTarget.showPicker()}
                                                    style={{ colorScheme: 'dark' }}
                                                    onChange={(e) => setBookingData({ ...bookingData, date: e.target.value })}
                                                    className="w-full bg-muay-black/50 border border-muay-bone/10 py-4 pl-12 pr-4 text-muay-bone focus:border-muay-red outline-none transition-colors appearance-none cursor-pointer"
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block font-sans text-muay-dim text-sm uppercase tracking-widest mb-3">Time Slot</label>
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

                        {step === 3 && (
                            <motion.div
                                key="step3"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                            >
                                <h3 className="font-display font-bold text-2xl text-muay-bone uppercase mb-8 flex items-center gap-3">
                                    <span className="w-8 h-8 rounded-full bg-muay-gradient text-white flex items-center justify-center text-sm">3</span>
                                    Personal Details
                                </h3>
                                <div className="space-y-6">
                                    <div>
                                        <label className="block font-sans text-muay-dim text-sm uppercase tracking-widest mb-2">Full Name</label>
                                        <div className="relative">
                                            <User className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${!errors.name && bookingData.name ? 'text-green-500' : 'text-muay-red'}`} size={20} />
                                            <input
                                                type="text"
                                                name="name"
                                                placeholder="John Doe"
                                                required
                                                value={bookingData.name}
                                                onChange={handleInputChange}
                                                onBlur={handleBlur}
                                                className={`w-full bg-muay-black/50 border py-4 pl-12 pr-12 text-muay-bone outline-none transition-colors ${errors.name && touched.name
                                                    ? 'border-red-500 focus:border-red-500'
                                                    : !errors.name && bookingData.name
                                                        ? 'border-green-500/50 focus:border-green-500'
                                                        : 'border-muay-bone/10 focus:border-muay-red'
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
                                            <label className="block font-sans text-muay-dim text-sm uppercase tracking-widest mb-2">Email</label>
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
                                                            : 'border-muay-bone/10 focus:border-muay-red'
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
                                            <label className="block font-sans text-muay-dim text-sm uppercase tracking-widest mb-2">Phone</label>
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
                                                            : 'border-muay-bone/10 focus:border-muay-red'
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
                                    className={`flex items-center gap-2 font-display font-bold uppercase tracking-wider transition-colors ${step === 1 && !bookingData.category ? 'opacity-0 pointer-events-none' : 'text-muay-dim hover:text-muay-bone'}`}
                                >
                                    <ArrowLeft size={20} /> Back
                                </button>

                                {step < 3 ? (
                                    <button
                                        onClick={handleNext}
                                        disabled={
                                            (step === 1 && !bookingData.classType) ||
                                            (step === 2 && bookingData.classType !== 'camp' && (!bookingData.date || !bookingData.time)) ||
                                            (step === 2 && bookingData.classType === 'camp' && !bookingData.date)
                                        }
                                        className="flex items-center gap-2 bg-muay-bone text-muay-black px-8 py-3 font-display font-bold uppercase tracking-wider hover:bg-muay-gradient hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        Next Step <ArrowRight size={20} />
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
                                        {isSubmitting ? 'Processing...' : `Confirm (${bookingData.totalPrice > 0 ? bookingData.totalPrice.toLocaleString() + ' THB' : 'Booking'})`}
                                    </button>
                                )}
                            </div>
                        )
                    }
                </div >


                {/* Sidebar */}
                <div className="lg:col-span-1">
                    {/* Booking Summary - Desktop & Mobile */}
                    <BookingSummary
                        packageName={getPackageTitle(bookingData.classType)}
                        duration={bookingData.duration}
                        startDate={bookingData.date}
                        endDate={bookingData.endDate}
                        totalPrice={bookingData.totalPrice}
                    />
                </div>
            </div >
        </div >
    );
};

export default BookingPage;
