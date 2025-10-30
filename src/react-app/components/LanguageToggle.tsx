import { useState, useRef, useEffect } from 'react';
import { Languages, ChevronDown } from 'lucide-react';
import { useLanguage } from '@/react-app/contexts/LanguageContext';
import type { SupportedLanguage } from '@/shared/types';

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const languageNames: Record<SupportedLanguage, string> = {
    en: 'English',
    ar: 'العربية',
    fr: 'Français',
    es: 'Español',
    zh: '中文',
    hi: 'हिन्दी',
    de: 'Deutsch',
    ja: '日本語',
    pt: 'Português',
    ru: 'Русский',
  };

  const languageFlags: Record<SupportedLanguage, string> = {
    en: '🇺🇸',
    ar: '🇸🇦',
    fr: '🇫🇷',
    es: '🇪🇸',
    zh: '🇨🇳',
    hi: '🇮🇳',
    de: '🇩🇪',
    ja: '🇯🇵',
    pt: '🇵🇹',
    ru: '🇷🇺',
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLanguageChange = (newLanguage: SupportedLanguage) => {
    setLanguage(newLanguage);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-3 py-2 rounded-lg text-gray-600 hover:text-indigo-600 hover:bg-gray-100 transition-colors"
        title="Select language"
      >
        <Languages className="w-4 h-4" />
        <span className="text-sm font-medium flex items-center space-x-1">
          <span>{languageFlags[language]}</span>
          <span>{languageNames[language]}</span>
        </span>
        <ChevronDown className={`w-3 h-3 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50">
          {Object.entries(languageNames).map(([code, name]) => (
            <button
              key={code}
              onClick={() => handleLanguageChange(code as SupportedLanguage)}
              className={`w-full px-3 py-2 text-left hover:bg-gray-100 flex items-center space-x-2 ${
                language === code ? 'bg-indigo-50 text-indigo-600' : 'text-gray-700'
              }`}
            >
              <span>{languageFlags[code as SupportedLanguage]}</span>
              <span className="text-sm font-medium">{name}</span>
              {language === code && (
                <div className="ml-auto w-2 h-2 bg-indigo-600 rounded-full"></div>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
