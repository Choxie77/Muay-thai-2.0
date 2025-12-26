import React from 'react';
import { Target, Zap, Dumbbell, Trophy } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { SectionHeader } from './SectionHeader';
import { FeatureCard } from './FeatureCard';

export const TrainingSection = React.memo(() => {
    const { t } = useLanguage();
    return (
        <section id="training" className="py-24 relative bg-transparent">
            <div className="max-w-7xl mx-auto px-6">
                <SectionHeader title={t('training.title')} subtitle={t('training.subtitle')} />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <FeatureCard
                        index={0}
                        icon={<Target size={32} />}
                        title={t('training.beginner_title')}
                        description={t('training.beginner_desc')}
                    />
                    <FeatureCard
                        index={1}
                        icon={<Zap size={32} />}
                        title={t('training.advanced_title')}
                        description={t('training.advanced_desc')}
                    />
                    <FeatureCard
                        index={2}
                        icon={<Dumbbell size={32} />}
                        title={t('training.strength_title')}
                        description={t('training.strength_desc')}
                    />
                    <FeatureCard
                        index={3}
                        icon={<Trophy size={32} />}
                        title={t('training.camp_title')}
                        description={t('training.camp_desc')}
                    />
                </div>
            </div>
        </section>
    );
});
