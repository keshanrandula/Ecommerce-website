import { describe, it, expect } from 'vitest';
import {
  validateEmail,
  validatePassword,
  validateRequired,
  validatePhone,
  validatePostalCode,
} from '../utils/validators';

describe('Form Validation Utilities', () => {
  it('validates email addresses accurately', () => {
    expect(validateEmail('rohini@lankacraft.lk')).toBe(true);
    expect(validateEmail('USER@EXAMPLE.COM')).toBe(true);
    expect(validateEmail('invalid-email')).toBe(false);
    expect(validateEmail('missing@domain')).toBe(false);
  });

  it('enforces minimum password length of 6 characters', () => {
    expect(validatePassword('secret1')).toBe(true);
    expect(validatePassword('123456')).toBe(true);
    expect(validatePassword('12345')).toBe(false);
    expect(validatePassword('')).toBe(false);
  });

  it('validates required non-empty values', () => {
    expect(validateRequired('Dumbara')).toBe(true);
    expect(validateRequired('   ')).toBe(false);
    expect(validateRequired(null)).toBe(false);
  });

  it('validates Sri Lankan and international phone formats', () => {
    expect(validatePhone('+94 77 123 4567')).toBe(true);
    expect(validatePhone('0771234567')).toBe(true);
    expect(validatePhone('12345')).toBe(false);
  });

  it('validates postal codes', () => {
    expect(validatePostalCode('20000')).toBe(true);
    expect(validatePostalCode('12')).toBe(false);
  });
});
