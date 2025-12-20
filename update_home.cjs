const fs = require('fs');
const path = require('path');

console.log('Starting update_home.js');

try {
    const targetFile = path.join(process.cwd(), 'pages', 'Home.tsx');
    console.log('Target File:', targetFile);

    if (!fs.existsSync(targetFile)) {
        console.error('ERROR: File does not exist.');
        process.exit(1);
    }

    const content = fs.readFileSync(targetFile, 'utf8');
    console.log('Read bytes:', content.length);

    const startMarker = 'const PackagesSection =';
    const endMarker = 'const VisaSection =';

    const startIndex = content.indexOf(startMarker);
    const endIndex = content.indexOf(endMarker);

    console.log('Start Index:', startIndex);
    console.log('End Index:', endIndex);

    if (startIndex !== -1 && endIndex !== -1) {
        const newCode = `const PackagesSection = ({ onDropIn }: { onDropIn: (title: string, price: string) => void }) => {
    const [pricingMode, setPricingMode] = useState<'daily' | 'camp'>('daily');
    const { t } = useLanguage();

    const dailyPackages = [
        {
            title: t('packages.dropin_title'),
            subtitle: t('packages.dropin_sub'),
            price: "500",
            currency: "THB",
            features: [t('features.gym_access'), t('features.group_training'), t('features.rental')],
            buttonText: t('packages.book_class'),
            highlight: false
        },
        {
            title: t('packages.pass_title'),
            subtitle: t('packages.pass_sub'),
            price: "4,500",
            currency: "THB",
            features: [t('features.validity'), t('features.shareable'), t('features.all_classes')],
            buttonText: t('packages.buy_pass'),
            highlight: false
        },
        {
            title: t('packages.private_title'),
            subtitle: t('packages.private_sub'),
            price: "1,500",
            currency: "THB",
            features: [t('features.personalized'), t('features.pad_work'), t('features.technique')],
            buttonText: t('packages.book_time'),
            highlight: false
        }
    ];

    const campPackages = [
        {
            title: t('packages.fighter_title'),
            subtitle: t('packages.fighter_sub'),
            price: "15,000",
            currency: "THB / Month",
            features: [t('features.shared_room'), t('features.group_training'), t('features.gym_access')],
            buttonText: t('packages.join_camp'),
            highlight: false
        },
        {
            title: t('packages.standard_title'),
            subtitle: t('packages.standard_sub'),
            price: "35,000",
            currency: "THB / Month",
            features: [t('features.private_room'), t('features.group_training'), t('features.pickup')],
            buttonText: t('packages.book_standard'),
            highlight: true
        },
        {
            title: t('packages.vip_title'),
            subtitle: t('packages.vip_sub'),
            price: "65,000",
            currency: "THB / Month",
            features: [t('features.suite'), t('features.private_sessions'), t('features.visa_support')],
            buttonText: t('packages.apply_vip'),
            highlight: false
        }
    ];

    const currentPackages = pricingMode === 'daily' ? dailyPackages : campPackages;

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.1
            }
        },
        exit: {
            opacity: 0,
            transition: { staggerChildren: 0.05, staggerDirection: -1 }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 30 },
        show: {
            opacity: 1,
            y: 0,
            transition: { type: "spring", stiffness: 40, damping: 15 }
        },
        exit: { opacity: 0, y: -20 }
    };

    return (
        <section
            id="packages"
            className="py-32 bg-muay-black relative overflow-hidden"
        >
            {/* Dynamic Background */}
            <div className="absolute inset-0 bg-[#0A0A0A]" />
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-30 mix-blend-overlay pointer-events-none" />
            
            {/* Aggressive Accents */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-muay-red/5 to-transparent skew-x-12 pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                     <SectionHeader title={t('packages.title')} subtitle={t('packages.subtitle')} />
                </div>

                {/* Combat UI Toggle Switch */}
                <div className="flex justify-center mb-20">
                    <div className="bg-muay-charcoal border-2 border-white/10 relative flex shadow-2xl skew-x-[-10deg] p-1">
                        {/* Selected Indicator */}
                        <motion.div
                            className="absolute top-1 bottom-1 bg-muay-red z-0"
                            initial={false}
                            animate={{
                                left: pricingMode === 'daily' ? '4px' : '50%',
                                width: 'calc(50% - 4px)',
                            }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        />

                        <button
                            onClick={() => setPricingMode('daily')}
                            className={\`relative z-10 px-10 py-4 font-display font-bold uppercase tracking-widest text-sm transition-colors duration-300 flex items-center gap-3 skew-x-[10deg] \${pricingMode === 'daily' ? 'text-white' : 'text-muay-dim hover:text-white'}\`}
                        >
                            <Calendar size={18} className={pricingMode === 'daily' ? 'text-white' : 'text-muay-dim'} />
                            {t('packages.toggle_daily')}
                        </button>
                        <button
                            onClick={() => setPricingMode('camp')}
                            className={\`relative z-10 px-10 py-4 font-display font-bold uppercase tracking-widest text-sm transition-colors duration-300 flex items-center gap-3 skew-x-[10deg] \${pricingMode === 'camp' ? 'text-white' : 'text-muay-dim hover:text-white'}\`}
                        >
                            <Users size={18} className={pricingMode === 'camp' ? 'text-white' : 'text-muay-dim'} />
                            {t('packages.toggle_camp')}
                        </button>
                    </div>
                </div>

                <div className="relative min-h-[600px]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={pricingMode}
                            variants={containerVariants}
                            initial="hidden"
                            animate="show"
                            exit="exit"
                            className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch"
                        >
                            {currentPackages.map((pkg, idx) => (
                                <motion.div
                                    key={pkg.title}
                                    variants={cardVariants}
                                    whileHover={{ y: -5, transition: { duration: 0.2 } }}
                                    className={\`relative p-8 lg:p-10 flex flex-col h-full transition-all duration-300 group
                                        \${pkg.highlight
                                            ? 'md:-mt-4 md:-mb-4 z-20 bg-muay-charcoal border-2 border-muay-red shadow-[0_0_0_1px_rgba(220,38,38,0.5)]'
                                            : 'bg-muay-charcoal/50 border border-white/10 hover:border-muay-red/50 hover:bg-muay-charcoal'
                                        }\`}
                                >
                                    {/* Corner Brackets */}
                                    <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-white/20 group-hover:border-muay-red transition-colors" />
                                    <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-white/20 group-hover:border-muay-red transition-colors" />
                                    <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-white/20 group-hover:border-muay-red transition-colors" />
                                    <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-white/20 group-hover:border-muay-red transition-colors" />

                                    {pkg.highlight && (
                                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-muay-red px-6 py-1 skew-x-[-10deg] shadow-lg">
                                            <span className="block text-white text-xs font-bold uppercase tracking-widest skew-x-[10deg]">
                                                {t('packages.most_popular')}
                                            </span>
                                        </div>
                                    )}

                                    <div className="relative z-10">
                                        <h3 className={\`font-display font-bold text-2xl uppercase mb-2 \${pkg.highlight ? 'text-white' : 'text-white/70'}\`}>
                                            {pkg.title}
                                        </h3>
                                        <div className="font-sans font-medium text-muay-dim text-sm tracking-widest uppercase mb-8 h-6 flex items-center gap-2">
                                            <div className={\`h-[1px] flex-grow \${pkg.highlight ? 'bg-muay-red' : 'bg-white/10'}\`} />
                                            {pkg.subtitle}
                                        </div>

                                        <div className="mb-10 flex items-baseline gap-2">
                                            <span className={\`font-display font-bold text-5xl lg:text-6xl tracking-tight \${pkg.highlight ? 'text-white text-glow-red' : 'text-white/90'}\`}>
                                                {pkg.price}
                                            </span>
                                            <div className="flex flex-col items-start leading-none">
                                                <span className="text-muay-dim text-[0.6rem] uppercase tracking-wider font-bold">THB</span>
                                                {pkg.currency.includes('/') && <span className="text-muay-dim text-[0.6rem] uppercase tracking-wider font-bold">/ Mo</span>}
                                            </div>
                                        </div>

                                        <ul className="space-y-4 mb-10 flex-grow">
                                            {pkg.features.map((feature, i) => (
                                                <li key={i} className="flex items-center gap-4 group/item">
                                                    <div className={\`w-1 h-full min-h-[1.5em] \${pkg.highlight ? 'bg-muay-red' : 'bg-white/20 group-hover/item:bg-muay-red transition-colors'}\`} />
                                                    <span className={\`\${pkg.highlight ? 'text-white' : 'text-muay-dim group-hover/item:text-white transition-colors'} font-sans text-sm font-medium uppercase tracking-wide\`}>
                                                        {feature}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>

                                        <motion.button
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            onClick={() => {
                                                if (pricingMode === 'daily') {
                                                    onDropIn(pkg.title, \`\${pkg.price} \${pkg.currency}\`);
                                                } else {
                                                    window.location.href = '/book';
                                                }
                                            }}
                                            className={\`w-full py-4 font-display font-bold uppercase tracking-widest text-sm transition-all duration-300 relative overflow-hidden group/btn skew-x-[-10deg]
                                                \${pkg.highlight
                                                    ? 'bg-muay-red text-white hover:bg-red-700'
                                                    : 'bg-transparent text-white border border-white/20 hover:border-white hover:bg-white/5'
                                                }\`}
                                        >
                                            <span className="relative z-10 flex items-center justify-center gap-2 skew-x-[10deg]">
                                                {pkg.buttonText} <ArrowRight size={16} className={\`transition-transform duration-300 group-hover/btn:translate-x-1\`} />
                                            </span>
                                        </motion.button>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
            <style>{\`
                .text-glow-red {
                    text-shadow: 0 0 20px rgba(220, 38, 38, 0.5);
                }
            \`}</style>
        </section>
    );
};`;

        const newContent = content.substring(0, startIndex) + newCode + '\n\n' + content.substring(endIndex);
        fs.writeFileSync(targetFile, newContent);
        console.log('SUCCESS: Updated Home.tsx');
    } else {
        console.error('ERROR: Markers not found. Start:', startIndex, 'End:', endIndex);
        process.exit(1);
    }
} catch (e) {
    console.error('EXCEPTION:', e);
    process.exit(1);
}
