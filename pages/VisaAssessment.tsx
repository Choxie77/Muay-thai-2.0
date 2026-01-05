import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, CheckCircle, MapPin, ChevronRight, ChevronLeft, User, Globe, Clock, Briefcase, RefreshCw, MessageSquare, FileText, Plane, GraduationCap, Sun, ArrowRight, ArrowLeft } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Link } from 'react-router-dom';

type AssessmentData = {
    name: string;
    nationality: string;
    purpose: string;
    duration: string;
    inThailand: boolean | null;
    remoteJob: boolean | null;
};

export const VisaAssessment = () => {
    const { t } = useLanguage();
    const [step, setStep] = useState(0);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [data, setData] = useState<AssessmentData>({
        name: '',
        nationality: '',
        purpose: '',
        duration: '',
        inThailand: null,
        remoteJob: null
    });

    const nextStep = () => setStep(prev => prev + 1);
    const prevStep = () => setStep(prev => prev - 1);

    const handleAnalysis = () => {
        setIsAnalyzing(true);
        setTimeout(() => {
            setIsAnalyzing(false);
            nextStep();
        }, 2500);
    };

    const getRecommendation = () => {
        if (data.remoteJob && (data.duration === 'duration_long' || data.duration === 'duration_extended')) {
            return 'dtv';
        }
        if (data.purpose === 'purpose_career' || data.duration === 'duration_medium' || data.duration === 'duration_long') {
            return 'ed';
        }
        return 'tourist';
    };

    const progress = (step / 6) * 100;

    // Animations
    const fadeIn = {
        initial: { opacity: 0, x: 20 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -20 },
        transition: { duration: 0.4, ease: "easeOut" as const }
    };

    const textReveal = {
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }
    };

    return (
        <div className="min-h-screen font-sans pt-32 pb-12 overflow-x-hidden relative flex flex-col items-center justify-center">
            {/* Background elements to enhance the red atmosphere */}
            <div className="absolute top-1/4 -left-20 w-96 h-96 bg-muay-red/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />
            <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-muay-red/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />

            <div className="w-full max-w-7xl mx-auto px-6 h-full flex flex-col lg:flex-row gap-12 lg:gap-24 items-center">

                {/* LEFT PANEL: Context & Visuals */}
                <div className="w-full lg:w-5/12 flex flex-col justify-center">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="mb-8"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <span className="w-12 h-[3px] bg-gradient-to-r from-muay-red to-transparent rounded-full"></span>
                            <span className="text-muay-red font-display font-bold tracking-widest text-sm uppercase glow-text-red">Thai Immigration Assistant</span>
                        </div>

                        <AnimatePresence mode="wait">
                            <motion.h1
                                key={step}
                                variants={textReveal}
                                initial="initial"
                                animate="animate"
                                className="font-display font-bold text-5xl md:text-6xl lg:text-7xl text-white uppercase leading-[0.9] tracking-tight mb-6 drop-shadow-lg"
                            >
                                {step === 0 && t('visa_assessment.title')}
                                {step === 1 && t('visa_assessment.step_who')}
                                {step === 2 && t('visa_assessment.step_purpose')}
                                {step === 3 && t('visa_assessment.step_duration')}
                                {step === 4 && t('visa_assessment.step_location')}
                                {step === 5 && t('visa_assessment.step_employment')}
                                {step === 6 && t('visa_assessment.step_match')}
                            </motion.h1>
                        </AnimatePresence>

                        <p className="text-muay-dim font-sans text-lg leading-relaxed max-w-md border-l-2 border-muay-red/30 pl-6">
                            {step === 0 && t('visa_assessment.intro_text_0')}
                            {step === 1 && t('visa_assessment.intro_text_1')}
                            {step === 2 && t('visa_assessment.intro_text_2')}
                            {step === 3 && t('visa_assessment.intro_text_3')}
                            {step === 4 && t('visa_assessment.intro_text_4')}
                            {step === 5 && t('visa_assessment.intro_text_5')}
                            {step === 6 && t('visa_assessment.intro_text_6')}
                        </p>
                    </motion.div>

                    {/* Progress Indicator - Hybrid Style */}
                    <div className="w-full bg-muay-bone/10 h-2 rounded-full mt-8 max-w-xs overflow-hidden border border-white/5">
                        <motion.div
                            className="h-full bg-gradient-to-r from-muay-blue via-blue-500 to-muay-blue shadow-[0_0_20px_rgba(82,175,252,0.8)]"
                            initial={{ width: "0%" }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.5 }}
                        />
                    </div>
                    <div className="mt-3 flex justify-between max-w-xs text-muay-red text-xs font-mono tracking-widest uppercase">
                        <span>Step {step > 0 ? step : 1}</span>
                        <span>06</span>
                    </div>
                </div>

                {/* RIGHT PANEL: Interaction Area */}
                <div className="w-full lg:w-7/12">
                    {/* CONTAINER STYLE: Glassmorphism + Red Borders + Rounded Corners (Best of both worlds) */}
                    <div className="relative bg-muay-black/40 backdrop-blur-2xl border border-muay-red/20 rounded-2xl p-8 md:p-12 shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden">

                        {/* Subtle red glow border effect */}
                        <div className="absolute inset-0 border border-muay-red/10 rounded-2xl pointer-events-none" />

                        <AnimatePresence mode="wait" initial={false}>
                            {step === 0 && (
                                <motion.div key="step0" {...fadeIn} className="flex flex-col items-center text-center py-6">
                                    <div className="w-24 h-24 bg-gradient-to-br from-muay-blue/20 to-transparent rounded-full flex items-center justify-center mb-8 border border-muay-blue/30 shadow-[0_0_30px_rgba(82,175,252,0.2)]">
                                        <Plane className="w-10 h-10 text-white" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-6 font-display tracking-wider uppercase">{t('visa_assessment.subtitle')}</h3>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full mb-12">
                                        <div className="p-4 rounded-2xl bg-muay-black/50 border border-muay-bone/10 flex items-center gap-3 group hover:border-muay-red/30 transition-colors">
                                            <div className="w-3 h-3 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
                                            <span className="text-sm text-muay-dim font-sans uppercase tracking-wider group-hover:text-white transition-colors">{t('visa_assessment.rules_updated')}</span>
                                        </div>
                                        <div className="p-4 rounded-2xl bg-muay-black/50 border border-muay-bone/10 flex items-center gap-3 group hover:border-muay-red/30 transition-colors">
                                            <div className="w-3 h-3 rounded-full bg-muay-red shadow-[0_0_10px_rgba(220,38,38,0.5)]" />
                                            <span className="text-sm text-muay-dim font-sans uppercase tracking-wider group-hover:text-white transition-colors">{t('visa_assessment.ready_badge')}</span>
                                        </div>
                                    </div>

                                    {/* Primary Button - Red Glow Style */}
                                    <button
                                        onClick={nextStep}
                                        className="w-full py-4 bg-gradient-to-r from-muay-red to-red-700 hover:brightness-110 text-white text-lg font-display font-medium uppercase tracking-wider rounded-xl transition-all shadow-[0_0_20px_rgba(220,38,38,0.3)] hover:shadow-[0_0_30px_rgba(220,38,38,0.5)] flex items-center justify-center gap-2 group"
                                    >
                                        {t('visa_assessment.btn_submit')} <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                    </button>
                                </motion.div>
                            )}

                            {step === 1 && (
                                <motion.div key="step1" {...fadeIn} className="space-y-8">
                                    <div className="space-y-3">
                                        <label className="text-sm font-sans text-muay-red font-medium uppercase tracking-widest block mb-1 ml-1">{t('visa_assessment.label_name')}</label>
                                        <div className="relative group">
                                            <User className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-muay-dim group-focus-within:text-muay-red transition-colors" />
                                            <input
                                                type="text"
                                                className="w-full bg-muay-black/60 border border-muay-bone/10 rounded-xl py-5 pl-14 pr-6 text-white placeholder-white/20 focus:outline-none focus:border-muay-blue focus:ring-1 focus:ring-muay-blue transition-all font-sans text-lg"
                                                placeholder="e.g. Alex"
                                                value={data.name}
                                                onChange={(e) => setData({ ...data, name: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-sm font-sans text-muay-red font-medium uppercase tracking-widest block mb-1 ml-1">{t('visa_assessment.q_nationality')}</label>
                                        <div className="relative group">
                                            <Globe className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-muay-dim group-focus-within:text-muay-red transition-colors" />
                                            <input
                                                type="text"
                                                className="w-full bg-muay-black/60 border border-muay-bone/10 rounded-xl py-5 pl-14 pr-6 text-white placeholder-white/20 focus:outline-none focus:border-muay-blue focus:ring-1 focus:ring-muay-blue transition-all font-sans text-lg"
                                                placeholder="e.g. United Kingdom"
                                                value={data.nationality}
                                                onChange={(e) => setData({ ...data, nationality: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                    <div className="pt-8 flex justify-between items-center border-t border-white/5 mt-8">
                                        <button onClick={prevStep} className="text-muay-dim hover:text-white flex items-center gap-2 font-display font-medium uppercase tracking-wider text-sm transition-colors px-4 py-2 hover:bg-white/5 rounded-lg">
                                            <ArrowLeft size={16} /> {t('visa_assessment.btn_back')}
                                        </button>
                                        <button
                                            disabled={!data.name || !data.nationality}
                                            onClick={nextStep}
                                            className="bg-white text-black px-8 py-4 rounded-lg font-display font-medium uppercase tracking-wider hover:bg-muay-red hover:text-white hover:shadow-[0_0_20px_rgba(220,38,38,0.4)] disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2 group"
                                        >
                                            {t('visa_assessment.btn_next')} <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                            {step === 2 && (
                                <motion.div key="step2" {...fadeIn} className="space-y-4">
                                    {[
                                        { id: 'purpose_career', icon: Shield, label: t('visa_assessment.purpose_career'), desc: t('visa_assessment.desc_career') },
                                        { id: 'purpose_remote', icon: Briefcase, label: t('visa_assessment.purpose_remote'), desc: t('visa_assessment.desc_remote') },
                                        { id: 'purpose_fitness', icon: Sun, label: t('visa_assessment.purpose_fitness'), desc: t('visa_assessment.desc_fitness') }
                                    ].map((opt) => (
                                        <button
                                            key={opt.id}
                                            onClick={() => { setData({ ...data, purpose: opt.id }); nextStep(); }}
                                            className={`w-full p-6 border rounded-xl flex items-center gap-6 text-left transition-all group relative overflow-hidden ${data.purpose === opt.id
                                                ? 'bg-muay-red/10 border-muay-red ring-1 ring-muay-red shadow-[0_0_30px_rgba(220,0,0,0.1)]'
                                                : 'bg-muay-black/50 border-muay-bone/10 hover:border-muay-red/50 hover:bg-muay-charcoal'}`}
                                        >
                                            {/* Hover Glow Effect */}
                                            <div className="absolute inset-0 bg-gradient-to-r from-muay-red/0 via-muay-red/5 to-muay-red/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 pointer-events-none" />

                                            <div className={`p-3 rounded-lg transition-colors ${data.purpose === opt.id ? 'bg-muay-red text-white' : 'bg-white/5 text-muay-dim group-hover:text-white group-hover:bg-white/10'}`}>
                                                <opt.icon className="w-8 h-8" />
                                            </div>
                                            <div>
                                                <h4 className="font-display font-medium text-xl text-white uppercase italic mb-1">{opt.label}</h4>
                                                <p className="font-sans text-sm text-muay-dim group-hover:text-white/70 transition-colors">{opt.desc}</p>
                                            </div>
                                            <ArrowRight className={`ml-auto w-5 h-5 transition-all ${data.purpose === opt.id ? 'opacity-100 text-muay-red translate-x-0' : 'opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 text-muay-dim'}`} />
                                        </button>
                                    ))}
                                    <button onClick={prevStep} className="mt-8 text-muay-dim hover:text-white flex items-center gap-2 font-display font-medium uppercase tracking-wider text-sm transition-colors px-4 py-2 hover:bg-white/5 rounded-lg">
                                        <ArrowLeft size={16} /> {t('visa_assessment.btn_back')}
                                    </button>
                                </motion.div>
                            )}

                            {step === 3 && (
                                <motion.div key="step3" {...fadeIn} className="space-y-4">
                                    {[
                                        'duration_short',
                                        'duration_medium',
                                        'duration_long',
                                        'duration_extended'
                                    ].map((dur) => (
                                        <button
                                            key={dur}
                                            onClick={() => { setData({ ...data, duration: dur }); nextStep(); }}
                                            className={`w-full p-6 border rounded-xl flex items-center gap-6 text-left transition-all group relative overflow-hidden ${data.duration === dur
                                                ? 'bg-muay-red/10 border-muay-red ring-1 ring-muay-red'
                                                : 'bg-muay-black/50 border-muay-bone/10 hover:border-muay-red/50 hover:bg-muay-charcoal'}`}
                                        >
                                            <div className="absolute inset-0 bg-gradient-to-r from-muay-red/0 via-muay-red/5 to-muay-red/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 pointer-events-none" />

                                            <div className={`p-2 transition-colors ${data.duration === dur ? 'text-muay-red' : 'text-muay-dim group-hover:text-white'}`}>
                                                <Clock className="w-6 h-6" />
                                            </div>
                                            <span className="font-display font-medium text-xl text-white uppercase italic">{t(`visa_assessment.${dur}`)}</span>
                                            <ArrowRight className={`ml-auto w-5 h-5 transition-all ${data.duration === dur ? 'opacity-100 text-muay-red translate-x-0' : 'opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 text-muay-dim'}`} />
                                        </button>
                                    ))}
                                    <button onClick={prevStep} className="mt-8 text-muay-dim hover:text-white flex items-center gap-2 font-display font-bold uppercase tracking-wider text-sm transition-colors px-4 py-2 hover:bg-white/5 rounded-lg">
                                        <ArrowLeft size={16} /> {t('visa_assessment.btn_back')}
                                    </button>
                                </motion.div>
                            )}

                            {step === 4 && (
                                <motion.div key="step4" {...fadeIn} className="space-y-6 py-6">
                                    <div className="grid grid-cols-2 gap-4">
                                        {[true, false].map((val) => (
                                            <button
                                                key={val ? 'yes' : 'no'}
                                                onClick={() => { setData({ ...data, inThailand: val }); nextStep(); }}
                                                className={`flex flex-col items-center justify-center gap-4 p-10 border rounded-2xl transition-all group hover:bg-muay-charcoal relative overflow-hidden ${data.inThailand === val
                                                    ? 'bg-muay-red/10 border-muay-red ring-1 ring-muay-red'
                                                    : 'bg-muay-black/50 border-muay-bone/10 hover:border-muay-red/50'}`}
                                            >
                                                <div className="absolute inset-0 bg-radial-gradient from-muay-red/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                                                {val ? (
                                                    <MapPin className={`w-10 h-10 ${data.inThailand === val ? 'text-muay-red drop-shadow-[0_0_10px_rgba(220,38,38,0.5)]' : 'text-muay-dim group-hover:text-white'}`} />
                                                ) : (
                                                    <Plane className={`w-10 h-10 ${data.inThailand === val ? 'text-muay-red drop-shadow-[0_0_10px_rgba(220,38,38,0.5)]' : 'text-muay-dim group-hover:text-white'}`} />
                                                )}
                                                <span className="font-display font-medium text-2xl text-white uppercase italic">{t(`visa_assessment.${val ? 'yes' : 'no'}`)}</span>
                                            </button>
                                        ))}
                                    </div>
                                    <button onClick={prevStep} className="mt-4 mx-auto text-muay-dim hover:text-white flex items-center justify-center gap-2 font-display font-medium uppercase tracking-wider text-sm transition-colors w-full text-center">
                                        <ArrowLeft size={16} /> {t('visa_assessment.btn_back')}
                                    </button>
                                </motion.div>
                            )}

                            {step === 5 && (
                                <motion.div key="step5" {...fadeIn} className="space-y-6 py-6">
                                    <div className="text-center mb-6">
                                        <p className="text-muay-dim font-sans">{t('visa_assessment.q_remote_job')}</p>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        {[true, false].map((val) => (
                                            <button
                                                key={val ? 'yes' : 'no'}
                                                onClick={() => { setData({ ...data, remoteJob: val }); handleAnalysis(); }}
                                                className={`flex flex-col items-center justify-center gap-4 p-10 border rounded-2xl transition-all group hover:bg-muay-charcoal relative overflow-hidden ${data.remoteJob === val
                                                    ? 'bg-muay-red/10 border-muay-red ring-1 ring-muay-red'
                                                    : 'bg-muay-black/50 border-muay-bone/10 hover:border-muay-red/50'}`}
                                            >
                                                <div className="absolute inset-0 bg-radial-gradient from-muay-red/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                                                {val ? (
                                                    <Briefcase className={`w-10 h-10 ${data.remoteJob === val ? 'text-muay-red drop-shadow-[0_0_10px_rgba(220,38,38,0.5)]' : 'text-muay-dim group-hover:text-white'}`} />
                                                ) : (
                                                    <User className={`w-10 h-10 ${data.remoteJob === val ? 'text-muay-red drop-shadow-[0_0_10px_rgba(220,38,38,0.5)]' : 'text-muay-dim group-hover:text-white'}`} />
                                                )}
                                                <span className="font-display font-medium text-2xl text-white uppercase italic">{t(`visa_assessment.${val ? 'yes' : 'no'}`)}</span>
                                            </button>
                                        ))}
                                    </div>
                                    <button onClick={prevStep} className="mt-4 mx-auto text-muay-dim hover:text-white flex items-center justify-center gap-2 font-display font-medium uppercase tracking-wider text-sm transition-colors w-full text-center">
                                        <ArrowLeft size={16} /> {t('visa_assessment.btn_back')}
                                    </button>
                                </motion.div>
                            )}

                            {isAnalyzing && (
                                <motion.div
                                    key="analyzing"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="absolute inset-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-md flex flex-col items-center justify-center p-8 text-center"
                                >
                                    <div className="relative mb-8">
                                        <div className="absolute inset-0 rounded-full border-2 border-muay-red/20 animate-ping"></div>
                                        {/* Red Scanner Effect */}
                                        <div className="w-20 h-20 rounded-full border-2 border-t-muay-red border-r-muay-red border-b-transparent border-l-transparent animate-spin shadow-[0_0_30px_rgba(220,38,38,0.6)]"></div>
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <FileText className="w-8 h-8 text-white animate-pulse" />
                                        </div>
                                    </div>
                                    <h3 className="text-2xl font-display font-medium text-white mb-2 uppercase tracking-wide">
                                        {t('visa_assessment.analyzing_title')}
                                    </h3>
                                    <p className="text-muay-red font-sans text-sm animate-pulse tracking-widest">{t('visa_assessment.analyzing_text')}</p>
                                </motion.div>
                            )}

                            {step === 6 && (
                                <motion.div key="step6" {...fadeIn} className="pt-2">
                                    <div className="flex items-center gap-4 mb-8 pb-8 border-b border-white/10">
                                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500/20 to-green-500/5 border border-green-500/20 flex items-center justify-center text-green-400 shadow-[0_0_20px_rgba(34,197,94,0.1)]">
                                            <CheckCircle size={32} />
                                        </div>
                                        <div>
                                            <p className="text-green-500 font-medium uppercase tracking-widest text-xs mb-1">{t('visa_assessment.match_found')}</p>
                                            <h3 className="text-3xl font-display font-medium text-white uppercase italic">{t('visa_assessment.recommendation')}</h3>
                                        </div>
                                    </div>

                                    <div className="mb-10">
                                        {getRecommendation() === 'dtv' && (
                                            <div className="bg-gradient-to-br from-muay-red/20 to-transparent border border-muay-red p-8 rounded-2xl relative overflow-hidden group shadow-[0_0_30px_rgba(220,38,38,0.15)]">
                                                <div className="absolute top-0 right-0 p-3 opacity-10">
                                                    <Briefcase size={80} />
                                                </div>
                                                <h4 className="text-3xl font-display font-medium text-white uppercase italic mb-4 drop-shadow-md">{t('visa_assessment.dtv_title')}</h4>
                                                <p className="text-white/80 leading-relaxed text-sm mb-6 font-sans">
                                                    {t('visa_assessment.dtv_desc')}
                                                </p>
                                                <div className="flex flex-wrap gap-2">
                                                    <span className="px-3 py-1 bg-muay-red/20 border border-muay-red/40 text-xs font-bold uppercase tracking-wider text-white rounded-lg">{t('visa_assessment.dtv_features_1')}</span>
                                                    <span className="px-3 py-1 bg-muay-red/20 border border-muay-red/40 text-xs font-bold uppercase tracking-wider text-white rounded-lg">{t('visa_assessment.dtv_features_2')}</span>
                                                </div>
                                            </div>
                                        )}

                                        {getRecommendation() === 'ed' && (
                                            <div className="bg-gradient-to-br from-muay-red/20 to-transparent border border-muay-red p-8 rounded-2xl relative overflow-hidden group shadow-[0_0_30px_rgba(220,38,38,0.15)]">
                                                <div className="absolute top-0 right-0 p-3 opacity-10">
                                                    <GraduationCap size={80} />
                                                </div>
                                                <h4 className="text-3xl font-display font-medium text-white uppercase italic mb-4 drop-shadow-md">{t('visa_assessment.ed_title')}</h4>
                                                <p className="text-white/80 leading-relaxed text-sm mb-6 font-sans">
                                                    {t('visa_assessment.ed_desc')}
                                                </p>
                                                <div className="flex flex-wrap gap-2">
                                                    <span className="px-3 py-1 bg-muay-red/20 border border-muay-red/40 text-xs font-bold uppercase tracking-wider text-white rounded-lg">{t('visa_assessment.ed_features_1')}</span>
                                                    <span className="px-3 py-1 bg-muay-red/20 border border-muay-red/40 text-xs font-bold uppercase tracking-wider text-white rounded-lg">{t('visa_assessment.ed_features_2')}</span>
                                                </div>
                                            </div>
                                        )}

                                        {getRecommendation() === 'tourist' && (
                                            <div className="bg-muay-black/50 border border-muay-bone/10 p-8 rounded-2xl relative overflow-hidden">
                                                <div className="absolute top-0 right-0 p-3 opacity-10">
                                                    <Plane size={80} />
                                                </div>
                                                <h4 className="text-3xl font-display font-medium text-white uppercase italic mb-4">{t('visa_assessment.tourist_title')}</h4>
                                                <p className="text-muay-dim leading-relaxed text-sm mb-6 font-sans">
                                                    {t('visa_assessment.tourist_desc')}
                                                </p>
                                                <div className="flex flex-wrap gap-2">
                                                    <span className="px-3 py-1 bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-wider text-white rounded-lg">{t('visa_assessment.tourist_features_1')}</span>
                                                    <span className="px-3 py-1 bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-wider text-white rounded-lg">{t('visa_assessment.tourist_features_2')}</span>
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <Link to="/book" className="flex items-center justify-center gap-2 bg-gradient-to-r from-muay-red to-red-600 text-white py-4 rounded-lg font-display font-medium uppercase tracking-wider hover:brightness-110 hover:shadow-[0_0_30px_rgba(220,38,38,0.4)] transition-all">
                                            {t('visa_assessment.btn_start_booking')}
                                        </Link>
                                        <a href="https://wa.me/66818566684" className="flex items-center justify-center gap-2 bg-transparent border border-white/20 text-white py-4 rounded-lg font-display font-medium uppercase tracking-wider hover:bg-white/10 hover:border-white transition-all">
                                            {t('visa_assessment.btn_chat')}
                                        </a>
                                    </div>
                                    <button onClick={() => setStep(0)} className="w-full text-center text-muay-dim hover:text-white text-xs uppercase tracking-widest mt-8 py-2 transition-colors flex justify-center items-center gap-2">
                                        <RefreshCw size={12} /> {t('visa_assessment.btn_start_over')}
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </div>
    );
};

