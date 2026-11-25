import React, { createContext, useContext, useState, useEffect } from 'react';
import { formatPrice } from '../utils/formatPrice';

const CurrencyContext = createContext(null);

export const SUPPORTED_CURRENCIES = [
  { code: 'LKR', symbol: 'රු', label: 'LKR (Rs.)', rate: 1 },
  { code: 'USD', symbol: '$', label: 'USD ($)', rate: 1 / 310 }, // 1 USD = 310 LKR
];

/**
 * CurrencyProvider Component
 * Manages active currency (LKR / USD) and provides dynamic currency conversion.
 */
export const CurrencyProvider = ({ children }) => {
  const [currency, setCurrencyState] = useState(() => {
    return localStorage.getItem('lankacraft_currency') || 'LKR';
  });

  const exchangeRates = {
    LKR: 1,
    USD: 1 / 310,
  };

  const setCurrency = (code) => {
    if (code === 'LKR' || code === 'USD') {
      setCurrencyState(code);
      localStorage.setItem('lankacraft_currency', code);
    }
  };

  /**
   * Helper function to format any base LKR amount into the currently active currency
   * @param {number} amountInLKR
   * @returns {string} e.g. "LKR 18,500" or "$59.68"
   */
  const format = (amountInLKR) => {
    return formatPrice(amountInLKR, currency, exchangeRates);
  };

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        setCurrency,
        currencies: SUPPORTED_CURRENCIES,
        rates: exchangeRates,
        format,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
};

/**
 * Hook to access currency context
 */
export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
};

export default CurrencyContext;
