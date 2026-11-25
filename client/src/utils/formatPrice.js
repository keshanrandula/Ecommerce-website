/**
 * formatPrice Utility
 * Formats monetary amounts in Sri Lankan Rupees (LKR) or US Dollars (USD)
 * 
 * Default fixed conversion rate: 1 USD = 310 LKR
 *
 * @param {number} amountInLKR - Base price in Sri Lankan Rupees (LKR)
 * @param {'LKR' | 'USD'} currency - Active currency code (default: 'LKR')
 * @param {Object} rates - Exchange rates relative to 1 LKR
 * @returns {string} Formatted price string (e.g. "LKR 18,500" or "$59.68")
 */
export const formatPrice = (
  amountInLKR,
  currency = 'LKR',
  rates = { LKR: 1, USD: 1 / 310 }
) => {
  if (typeof amountInLKR !== 'number' || isNaN(amountInLKR)) {
    return currency === 'LKR' ? 'LKR 0' : '$0.00';
  }

  const rate = rates[currency] || 1;
  const converted = amountInLKR * rate;

  if (currency === 'LKR') {
    return `LKR ${Math.round(converted).toLocaleString('en-LK')}`;
  }

  // USD formatting
  return `$${converted.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

export default formatPrice;
