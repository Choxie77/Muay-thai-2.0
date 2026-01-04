import React, { useRef, useState } from 'react';
import { MapPin, Clock, Zap, ArrowRight, Instagram, Facebook } from 'lucide-react';
import { useInView } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';

export const ContactSection = React.memo(() => {
    const { t } = useLanguage();
    const containerRef = useRef(null);
    const isInView = useInView(containerRef, { once: true, margin: "200px" });
    const [isMapLoaded, setIsMapLoaded] = useState(false);

    return (
        <section id="contact" className="bg-transparent relative border-t border-muay-bone/10">
            <div className="grid grid-cols-1 lg:grid-cols-2">
                {/* Map Area */}
                <div ref={containerRef} className="h-[400px] lg:h-full bg-muay-black relative group overflow-hidden flex items-center justify-center">
                    {/* Placeholder / Loading State */}
                    <div className={`absolute inset-0 z-0 flex items-center justify-center bg-muay-black transition-opacity duration-500 ${isMapLoaded ? 'opacity-0' : 'opacity-100'}`}>
                        <img
                            src="/images/map-placeholder.webp"
                            alt="Map Placeholder"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {isInView && (
                        <iframe
                            width="100%"
                            height="100%"
                            className={`absolute inset-0 w-full h-full grayscale invert brightness-90 contrast-125 opacity-70 hover:opacity-100 hover:invert-0 hover:grayscale-0 transition-all duration-500 ${isMapLoaded ? 'visible' : 'invisible'}`}
                            frameBorder="0"
                            title="8 STAR MUAYTHAI Location"
                            marginHeight={0}
                            marginWidth={0}
                            scrolling="no"
                            src="https://maps.google.com/maps?q=9+Nang+Linchi+Rd,+Khwaeng+Thung+Maha+Mek,+Sathon,+Bangkok+10120&t=&z=15&ie=UTF8&iwloc=&output=embed"
                            loading="lazy"
                            onLoad={() => setIsMapLoaded(true)}
                        >
                        </iframe>
                    )}
                </div>

                {/* Info Area */}
                <div className="p-12 lg:p-24 flex flex-col justify-between">
                    <div>
                        <h2 className="font-display font-bold text-5xl text-muay-bone uppercase mb-12">
                            {t('contact.join')} <span className="text-muay-red">{t('contact.family')}</span>
                        </h2>

                        <div className="space-y-8">
                            <div className="flex items-start gap-6 group">
                                <div className="p-3 bg-muay-black border border-muay-bone/20 group-hover:border-muay-blue transition-colors">
                                    <MapPin className="text-muay-bone group-hover:text-muay-blue" />
                                </div>
                                <div>
                                    <h4 className="font-display font-bold text-xl text-muay-bone uppercase mb-2">{t('contact.location_title')}</h4>
                                    <p className="font-sans text-muay-dim">
                                        9 Nang Linchi Rd, Khwaeng Thung Maha Mek,<br />Sathon, Bangkok 10120
                                    </p>
                                    <a
                                        href="https://www.google.com/maps/place/8+STAR+MUAYTHAI+GYM/@13.7130292,100.5418065,17z/data=!3m1!4b1!4m6!3m5!1s0x30e29f2306e71f19:0x55977e5746e6cf6!8m2!3d13.7130292!4d100.5418065!16s%2Fg%2F11w1cq85qs?entry=ttu&g_ep=EgoyMDI1MTIwOS4wIKXMDSoKLDEwMDc5MjA3MUgBUAM%3D"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 mt-3 text-sm font-display font-bold text-muay-bone hover:text-muay-blue transition-colors uppercase tracking-wider"
                                    >
                                        {t('contact.directions')} <ArrowRight size={16} />
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-6 group">
                                <div className="p-3 bg-muay-black border border-muay-bone/20 group-hover:border-muay-blue transition-colors">
                                    <Clock className="text-muay-bone group-hover:text-muay-blue" />
                                </div>
                                <div>
                                    <h4 className="font-display font-bold text-xl text-muay-bone uppercase mb-2">{t('contact.hours_title')}</h4>
                                    <p className="font-sans text-muay-dim">
                                        {t('contact.hours_days')}<br />
                                        {t('contact.hours_closed')}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6 group">
                                <div className="p-3 bg-muay-black border border-muay-bone/20 group-hover:border-muay-blue transition-colors">
                                    <Zap className="text-muay-bone group-hover:text-muay-blue" />
                                </div>
                                <div>
                                    <h4 className="font-display font-bold text-xl text-muay-bone uppercase mb-2">{t('contact.contact_title')}</h4>
                                    <p className="font-sans text-muay-dim">
                                        +66 81 856 6684<br />
                                        sasiprapamuaythai@gmail.com
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-16 pt-8 border-t border-muay-bone/10 flex gap-6">
                        <a href="https://api.whatsapp.com/send?phone=%2B66919629514" target="_blank" rel="noopener noreferrer" className="p-2 bg-muay-black hover:bg-muay-blue text-muay-bone hover:text-white transition-all">
                            <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                            </svg>
                        </a>
                        <a href="https://www.instagram.com/8star_muaytha" target="_blank" rel="noopener noreferrer" className="p-2 bg-muay-black hover:bg-muay-blue text-muay-bone hover:text-white transition-all"><Instagram /></a>
                        <a href="https://www.facebook.com/phranaimuaythai" target="_blank" rel="noopener noreferrer" className="p-2 bg-muay-black hover:bg-muay-blue text-muay-bone hover:text-white transition-all"><Facebook /></a>
                        <a href="https://www.tiktok.com/@8starmuaythai" target="_blank" rel="noopener noreferrer" className="p-2 bg-muay-black hover:bg-muay-blue text-muay-bone hover:text-white transition-all">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="lucide lucide-tiktok"
                            >
                                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path>
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
});
