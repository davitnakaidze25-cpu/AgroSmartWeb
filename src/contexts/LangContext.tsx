import React, { createContext, useContext, useState, useCallback } from 'react';

type Lang = 'ka' | 'en';

interface LangContextType {
  lang: Lang;
  toggle: () => void;
  t: (ka: string, en: string) => string;
}

const LangContext = createContext<LangContextType>({
  lang: 'ka',
  toggle: () => {},
  t: (ka) => ka,
});

export const useLang = () => useContext(LangContext);

export const LangProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Lang>('ka');
  const toggle = useCallback(() => setLang(l => l === 'ka' ? 'en' : 'ka'), []);
  const t = useCallback((ka: string, en: string) => lang === 'ka' ? ka : en, [lang]);
  return (
    <LangContext.Provider value={{ lang, toggle, t }}>
      {children}
    </LangContext.Provider>
  );
};
