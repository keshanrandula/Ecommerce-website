/**
 * Validation utilities for LankaCraft forms
 */

export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).trim().toLowerCase());
};

export const validatePassword = (password) => {
  return typeof password === 'string' && password.length >= 6;
};

export const validateRequired = (val) => {
  return val !== undefined && val !== null && String(val).trim().length > 0;
};

export const validatePhone = (phone) => {
  // Accepts common formats like 0771234567, +94771234567, or general numbers with min 9 digits
  const cleaned = String(phone).replace(/[\s\-\(\)]/g, '');
  return cleaned.length >= 9 && cleaned.length <= 15;
};

export const validatePostalCode = (code) => {
  return String(code).trim().length >= 3 && String(code).trim().length <= 10;
};

export const validateCardNumber = (cardNum) => {
  const digitsOnly = String(cardNum).replace(/\s+/g, '');
  return digitsOnly.length >= 13 && digitsOnly.length <= 19;
};

export const validateCardExpiry = (expiry) => {
  // Format MM/YY
  return /^(0[1-9]|1[0-2])\/?([0-9]{2})$/.test(String(expiry).trim());
};

export const validateCardCVC = (cvc) => {
  return /^[0-9]{3,4}$/.test(String(cvc).trim());
};
