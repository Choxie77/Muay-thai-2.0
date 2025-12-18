import React, { createContext, useContext, useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { translations, Language } from '../translations';

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [language, setLanguageState] = useState<Language>(() => {
        // 1. Check URL first (for sharing)
        const searchParams = new URLSearchParams(window.location.search);
        const langParam = searchParams.get('lang')?.toUpperCase();
        if (langParam && ['EN', 'RU', 'CN', 'JP', 'TH'].includes(langParam)) {
            // Also save to local storage if present in URL
            localStorage.setItem('language', langParam);
            return langParam as Language;
        }

        // 2. Check LocalStorage
        const saved = localStorage.getItem('language');
        if (saved && ['EN', 'RU', 'CN', 'JP', 'TH'].includes(saved)) {
            return saved as Language;
        }

        // 3. Default
        return 'EN';
    });
    const location = useLocation();
    const navigate = useNavigate();

    // Initialize from URL query param (Sync if URL changes)
    useEffect(() => {
        const searchParams = new URLSearchParams(location.search);
        const langParam = searchParams.get('lang')?.toUpperCase();
        if (langParam && ['EN', 'RU', 'CN', 'JP', 'TH'].includes(langParam)) {
            if (langParam !== language) {
                setLanguageState(langParam as Language);
                localStorage.setItem('language', langParam);
            }
        }
    }, [location.search]);

    // Update Language Function
    const setLanguage = (lang: Language) => {
        setLanguageState(lang);
        localStorage.setItem('language', lang);

        // Update URL to reflect change
        const searchParams = new URLSearchParams(location.search);
        searchParams.set('lang', lang.toLowerCase());
        navigate(`${location.pathname}?${searchParams.toString()}`, { replace: true });
    };

    // Translation helper
    const t = (path: string) => {
        const keys = path.split('.');

        // Safety: Fallback to EN if selected language is completely missing from the translations file
        let current: any = translations[language] || translations['EN'];

        // Double Safety: If even EN is missing (e.g. file is broken), return the path to prevent crash
        if (!current) {
            return path;
        }

        for (const key of keys) {
            // Guard against navigating into null/undefined
            if (current === undefined || current === null) {
                return path;
            }

            if (current[key] === undefined) {
                // If key missing in current language, try falling back to EN for this specific key?
                // For now, keep simple behavior: warn and return path
                // console.warn(`Translation missing for key: ${path} in language: ${language}`);
                return path;
            }
            current = current[key];
        }

        return current;
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};
