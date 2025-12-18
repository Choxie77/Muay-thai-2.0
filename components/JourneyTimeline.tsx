import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const timelineSteps = [
    {
        month: "01",
        title: "The Foundation",
        subtitle: "Break the Old You",
        description: "First 30 days are about adaptation. Morning runs at 7 AM, 1,000 kicks a day, and mastering the basic stance. Your body will hurt, but your mind will sharpen.",
        image: "/images/journey_foundation.png"
    },
    {
        month: "02",
        title: "The Craft",
        subtitle: "Precision over Power",
        description: "Month two shifts to the 'Art of 8 Limbs'. Clinching sessions, elbow entries, and sparring IQ. You stop hitting pads and start reading your opponent.",
        image: "/images/journey_craft.png"
    },
    {
        month: "03",
        title: "The Warrior",
        subtitle: "Stadium Ready",
        description: "The final 30 days are peak conditioning. You are now part of the Sasiprapa fight team. Preparing for the stadium lights with 1-on-1 coaching and pro-sparring.",
        image: "/images/journey_warrior.png"
    }
];

export const JourneyTimeline = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const scaleY = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <section ref={containerRef} className="py-24 bg-muay-black relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="mb-20 text-center">
                    <motion.h4
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-muay-red font-sans font-semibold tracking-widest uppercase text-sm mb-4"
                    >
                        The Path to Mastery
                    </motion.h4>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="font-display font-bold text-5xl md:text-7xl text-muay-bone uppercase leading-none"
                    >
                        3-Month <span className="text-muay-red">Transformation</span>
                    </motion.h2>
                </div>

                <div className="relative">
                    {/* Central Progress Line */}
                    <motion.div
                        className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-[2px] bg-muay-bone/10 -translate-x-1/2 hidden md:block"
                        style={{ height: '100%' }}
                    />
                    <motion.div
                        className="absolute left-[20px] md:left-1/2 top-0 w-[2px] bg-muay-red -translate-x-1/2 origin-top hidden md:block"
                        style={{ scaleY, height: '100%' }}
                    />

                    <div className="space-y-32">
                        {timelineSteps.map((step, index) => (
                            <div key={index} className={`relative flex flex-col md:flex-row items-center gap-12 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                                {/* Content Side */}
                                <div className="w-full md:w-1/2">
                                    <motion.div
                                        initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true, margin: "-100px" }}
                                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                                        className="bg-muay-charcoal/50 backdrop-blur-sm border border-muay-bone/10 p-8 md:p-12"
                                    >
                                        <span className="font-display text-6xl md:text-8xl text-muay-red font-bold opacity-20 absolute top-4 right-8 pointer-events-none">
                                            {step.month}
                                        </span>
                                        <h4 className="font-sans text-muay-red font-bold tracking-widest uppercase text-sm mb-2">{step.subtitle}</h4>
                                        <h3 className="font-display font-bold text-3xl md:text-4xl text-muay-bone uppercase mb-6">{step.title}</h3>
                                        <p className="font-sans text-muay-dim text-lg leading-relaxed">{step.description}</p>
                                    </motion.div>
                                </div>

                                {/* Image Side */}
                                <div className="w-full md:w-1/2">
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true, margin: "-100px" }}
                                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                                        className="relative aspect-video overflow-hidden border border-muay-bone/10 group"
                                    >
                                        <img
                                            src={step.image}
                                            alt={step.title}
                                            loading="lazy"
                                            decoding="async"
                                            className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-muay-red/20 mix-blend-overlay opacity-60 group-hover:opacity-0 transition-opacity duration-700" />
                                    </motion.div>
                                </div>

                                {/* Center Point */}
                                <div className="absolute left-[20px] md:left-1/2 top-0 md:top-1/2 w-10 h-10 bg-muay-black border-2 border-muay-red rounded-full -translate-x-1/2 -translate-y-1/2 z-10 hidden md:flex items-center justify-center">
                                    <div className="w-4 h-4 bg-muay-red rounded-full animate-pulse" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
