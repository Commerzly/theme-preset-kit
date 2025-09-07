'use client';

import React, { useState } from 'react';

// Mock locale support for theme preview
const SUPPORTED_LOCALES = ['en', 'bn', 'ar'];
const LOCALE_NAMES = {
  en: 'English',
  bn: 'বাংলা',
  ar: 'العربية'
};
const LOCALE_FLAGS = {
  en: '🇺🇸',
  bn: '🇧🇩', 
  ar: '🇸🇦'
};

interface LanguageSwitcherProps {
  className?: string;
  showFlags?: boolean;
  compact?: boolean;
}

export default function LanguageSwitcher({ 
  className = '', 
  showFlags = true,
  compact = false 
}: LanguageSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [locale, setLocale] = useState('en');

  const availableLocales = SUPPORTED_LOCALES;

  const handleLanguageChange = async (newLocale: string) => {
    setLocale(newLocale);
    setIsOpen(false);
  };

  const currentFlag = LOCALE_FLAGS[locale as keyof typeof LOCALE_FLAGS];
  const currentName = LOCALE_NAMES[locale as keyof typeof LOCALE_NAMES];

  if (availableLocales.length <= 1) {
    return null;
  }

  return (
    <div className={`relative ${className}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`
          flex items-center gap-2 px-3 py-2 
          bg-white hover:bg-gray-50 
          border border-gray-200 rounded-lg
          text-sm font-medium text-gray-700
          transition-all duration-200
          hover:shadow-sm
          ${compact ? 'px-2 py-1' : ''}
        `}
        aria-label="Switch language"
      >
        {showFlags && (
          <span className="text-lg">{currentFlag}</span>
        )}
        {!compact && (
          <span className="hidden sm:inline">{currentName}</span>
        )}
        <svg
          className={`w-4 h-4 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          
          {/* Dropdown */}
          <div className="absolute right-0 mt-2 py-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 z-20">
            <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wide border-b border-gray-100">
              Select Language
            </div>
            
            {availableLocales.map((availableLocale) => (
              <button
                key={availableLocale}
                onClick={() => handleLanguageChange(availableLocale)}
                className={`
                  w-full flex items-center gap-3 px-3 py-2 text-sm
                  transition-colors duration-200
                  ${
                    availableLocale === locale
                      ? 'bg-blue-50 text-blue-700 font-medium'
                      : 'text-gray-700 hover:bg-gray-50'
                  }
                `}
              >
                {showFlags && (
                  <span className="text-lg">{LOCALE_FLAGS[availableLocale as keyof typeof LOCALE_FLAGS]}</span>
                )}
                <span className="flex-1 text-left">
                  {LOCALE_NAMES[availableLocale as keyof typeof LOCALE_NAMES]}
                </span>
                {availableLocale === locale && (
                  <svg
                    className="w-4 h-4 text-blue-600"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}