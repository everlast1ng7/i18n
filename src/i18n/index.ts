import { createI18n } from 'vue-i18n';
import en from './locales/en';
import pt from './locales/pt';

export type MessageSchema = typeof en;

export const LOCALES = {
    EN: 'en',
    PT: 'pt'
};

export type LocaleType = (typeof LOCALES)[keyof typeof LOCALES];

const i18n = createI18n<[MessageSchema], LocaleType>({
    legacy: false,
    locale: localStorage.getItem('locale') || LOCALES.EN,
    fallbackLocale: LOCALES.EN,
    messages: {
        [LOCALES.EN]: en,
        [LOCALES.PT]: pt
    }
});

export default i18n;
