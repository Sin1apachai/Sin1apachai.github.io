import { createContext, useContext } from 'react';
import { en } from '../i18n/en';
import { th } from '../i18n/th';
import type { Language } from '../types/content';
export const LanguageContext = createContext<Language>('en');
export function useEdition() {
  const language = useContext(LanguageContext);
  return { language, t: language === 'th' ? th : en };
}
