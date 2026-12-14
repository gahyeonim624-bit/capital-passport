import { describe, expect, it } from 'vitest';
import { COUNTRIES } from './countries';
import { isCorrect, normalize } from './text';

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
  it('marks countries with several capitals, each of them accepted', () => {
    const multi = Object.fromEntries(COUNTRIES.filter((c) => c.multi).map((c) => [c.code, c.multi]));
    expect(Object.keys(multi).sort()).toEqual(['bo', 'ci', 'lk', 'my', 'nl', 'sz', 'za']);
    expect(multi.za).toEqual(['프리토리아', '케이프타운', '블룸폰테인']);
    COUNTRIES.filter((c) => c.multi).forEach((c) => {
      expect(c.multi!.length, c.nameEn).toBeGreaterThanOrEqual(2);
      expect(c.multi![0], c.nameEn).toBe(c.capitalKo[0]);
      c.multi!.forEach((m) => expect(isCorrect(m, c), `${c.nameEn} ${m}`).toBe(true));
    });
  });
  it('accepts The Hague for the Netherlands', () => {
    const nl = COUNTRIES.find((c) => c.code === 'nl')!;
    for (const a of ['헤이그', 'The Hague', 'Den Haag', 'hague', '암스테르담']) expect(isCorrect(a, nl), a).toBe(true);
  });
});
