import { describe, expect, it } from 'vitest';
import { COUNTRIES } from './countries';
import { normalize } from './text';

describe('COUNTRIES', () => {
  it('has unique lowercase 2-letter codes', () => {
    const codes = COUNTRIES.map((c) => c.code);
    expect(new Set(codes).size).toBe(codes.length);
    codes.forEach((c) => expect(c).toMatch(/^[a-z]{2}$/));
  });
  it('has korean and english capitals for every country', () => {
    COUNTRIES.forEach((c) => {
      expect(c.capitalKo.length, c.nameEn).toBeGreaterThan(0);
      expect(c.capitalEn.length, c.nameEn).toBeGreaterThan(0);
      [...c.capitalKo, ...c.capitalEn].forEach((v) => expect(normalize(v), c.nameEn).not.toBe(''));
    });
  });
  it('covers at least 193 countries with every tier having 20+', () => {
    expect(COUNTRIES.length).toBeGreaterThanOrEqual(193);
    for (const t of [1, 2, 3, 4]) {
      expect(COUNTRIES.filter((c) => c.tier === t).length).toBeGreaterThanOrEqual(20);
    }
  });
});
