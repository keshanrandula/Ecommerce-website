import { describe, it, expect } from 'vitest';
import { formatPrice } from '../utils/formatPrice';

describe('formatPrice Utility', () => {
  it('formats LKR amounts properly', () => {
    expect(formatPrice(18500, 'LKR')).toBe('LKR 18,500');
    expect(formatPrice(0, 'LKR')).toBe('LKR 0');
  });

  it('converts and formats LKR to USD', () => {
    expect(formatPrice(31000, 'USD')).toBe('$100.00');
  });

  it('handles invalid numeric inputs safely', () => {
    expect(formatPrice(NaN, 'LKR')).toBe('LKR 0');
    expect(formatPrice(undefined, 'USD')).toBe('$0.00');
  });
});
