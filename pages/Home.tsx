import React from 'react';
import { Hero } from '../components/Hero';
import { TrainingSection } from '../components/TrainingSection';
import { TheDailyGrind } from '../components/TheDailyGrind';
import { DualSection } from '../components/DualSection';
import { FightersGrid } from '../components/FightersGrid';
import { FacilitiesSection } from '../components/FacilitiesSection';
import { PackagesSection } from '../components/PackagesSection';
import { VisaSection } from '../components/VisaSection';
import { FighterFAQ } from '../components/FighterFAQ';
import { TestimonialSlider } from '../components/TestimonialSlider';
import { JourneyTimeline } from '../components/JourneyTimeline';
import { NextIntakeBanner } from '../components/NextIntakeBanner';
import { SocialProofSection } from '../components/SocialProofSection';
import { ContactSection } from '../components/ContactSection';
import { TrustedPartnersMarquee } from '../components/TrustedPartnersMarquee';

export const Home = () => {
    return (
        <>
            <Hero />
            <TrustedPartnersMarquee />
            <DualSection />
            <FightersGrid />
            <FacilitiesSection />
            <JourneyTimeline />
            <PackagesSection />
            <VisaSection />
            <FighterFAQ />
            <TestimonialSlider />
            <SocialProofSection />
            <NextIntakeBanner />
            <ContactSection />
        </>
    );
};
