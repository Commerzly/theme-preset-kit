import React, { createContext, useContext, useState, useEffect } from 'react';

interface Formatters {
  currency: (amount: number) => string;
  number: (value: number) => string;
  date: (date: Date | string) => string;
}

interface ShopLocale {
  currency: string;
  currencySymbol: string;
  locale: string;
  dateFormat: string;
  numberFormat: string;
  supportedLanguages: string[];
}

interface LocaleContextType {
  formatters: Formatters;
  shopLocale: ShopLocale | null;
  currentLocale: string;
  setLocale: (locale: string) => void;
}

const LocaleContext = createContext<LocaleContextType | undefined>(undefined);

// Default formatters for theme preview
const createDefaultFormatters = (shopLocale?: ShopLocale | null): Formatters => ({
  currency: (amount: number): string => {
    const symbol = shopLocale?.currencySymbol || '৳';
    return `${symbol}${amount.toLocaleString()}`;
  },
  
  number: (value: number): string => {
    return value.toLocaleString();
  },
  
  date: (date: Date | string): string => {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    return dateObj.toLocaleDateString();
  }
});

// Default shop locale for theme preview
const defaultShopLocale: ShopLocale = {
  currency: 'BDT',
  currencySymbol: '৳',
  locale: 'en',
  dateFormat: 'DD/MM/YYYY',
  numberFormat: 'en',
  supportedLanguages: ['en', 'bn']
};

interface LocaleProviderProps {
  children: React.ReactNode;
  shopLocale?: ShopLocale;
}

export const LocaleProvider: React.FC<LocaleProviderProps> = ({ 
  children, 
  shopLocale = defaultShopLocale 
}) => {
  const [currentLocale, setCurrentLocale] = useState('en');
  const [currentShopLocale, setCurrentShopLocale] = useState(shopLocale);

  useEffect(() => {
    setCurrentShopLocale(shopLocale);
  }, [shopLocale]);

  const formatters = createDefaultFormatters(currentShopLocale);

  const setLocale = (locale: string) => {
    setCurrentLocale(locale);
  };

  const value: LocaleContextType = {
    formatters,
    shopLocale: currentShopLocale,
    currentLocale,
    setLocale
  };

  return (
    <LocaleContext.Provider value={value}>
      {children}
    </LocaleContext.Provider>
  );
};

// Hook to use locale context
export const useLocaleContext = (): LocaleContextType => {
  const context = useContext(LocaleContext);
  if (context === undefined) {
    throw new Error('useLocaleContext must be used within a LocaleProvider');
  }
  return context;
};

// Convenience hooks
export const useFormatters = (): Formatters => {
  return useLocaleContext().formatters;
};

export const useCurrentShopLocale = (): ShopLocale | null => {
  return useLocaleContext().shopLocale;
};

export const useCurrentLocale = (): string => {
  return useLocaleContext().currentLocale;
};

export const useSetLocale = (): ((locale: string) => void) => {
  return useLocaleContext().setLocale;
};