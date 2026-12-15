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
  it('accepts common alternative country names in country mode', () => {
    const by = (code: string) => COUNTRIES.find((x) => x.code === code)!;
    const cases: [string, string[]][] = [
      ['kr', ['대한민국', '한국', 'South Korea', 'Korea']],
      ['us', ['미국', 'USA', 'America', 'United States']],
      ['tr', ['튀르키예', '터키', 'Turkey', 'Türkiye']],
      ['au', ['호주', '오스트레일리아']],
      ['gb', ['영국', 'UK', 'Britain']],
      ['ci', ['코트디부아르', 'Ivory Coast']],
    ];
    for (const [code, answers] of cases) for (const a of answers) expect(isCorrect(a, by(code), 'country'), `${code} ${a}`).toBe(true);
  });
  it('accepts both names for near-identical flags', () => {
    const by = (code: string) => COUNTRIES.find((x) => x.code === code)!;
    expect(isCorrect('루마니아', by('td'), 'country')).toBe(true);
    expect(isCorrect('차드', by('ro'), 'country')).toBe(true);
    expect(isCorrect('모나코', by('id'), 'country')).toBe(true);
    expect(isCorrect('인도네시아', by('mc'), 'country')).toBe(true);
    expect(isCorrect('프랑스', by('ro'), 'country')).toBe(false);
  });
  it('every country has nameAnswers including its own names', () => {
    COUNTRIES.forEach((x) => {
      expect(x.nameAnswers, x.nameEn).toContain(x.nameKo);
      expect(x.nameAnswers, x.nameEn).toContain(x.nameEn);
    });
  });
  it('no accepted country name points to two different countries (except flag twins)', () => {
    const twins = new Set(['td', 'ro', 'id', 'mc']);
    const owner = new Map<string, string>();
    for (const c of COUNTRIES) {
      for (const n of c.nameAnswers!) {
        const key = normalize(n);
        const prev = owner.get(key);
        if (prev && prev !== c.code && !(twins.has(prev) && twins.has(c.code))) {
          throw new Error(`"${n}" is accepted for both ${prev} and ${c.code}`);
        }
        owner.set(key, c.code);
      }
    }
  });
});
