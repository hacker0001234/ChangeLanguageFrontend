import ua from '../locales/ua.json';
import en from '../locales/en.json';

export const translations = { ua, en } as const;

export type Lang = 'ua' | 'en';

export const translate = (lang: Lang, key: string): string => {
    const parts = key.split('.');
    let current: any = translations[lang];

    for (const part of parts) {
        if (current && typeof current === 'object' && part in current) {
            current = current[part];
        } else {
            return key;
        }
    }

    return typeof current === 'string' ? current : key;
};
