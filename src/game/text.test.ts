import { describe, expect, it } from 'vitest';
import { firstLetterHint, isCorrect, normalize, toChoseong } from './text';
import type { Country } from './types';

const ukraine: Country = {
  code: 'ua', nameKo: '우크라이나', nameEn: 'Ukraine',
  capitalKo: ['키이우', '키예프'], capitalEn: ['Kyiv', 'Kiev'], tier: 2,
};

describe('normalize', () => {
  it('removes accents, spaces, punctuation and lowercases', () => {
    expect(normalize(' São Tomé ')).toBe('saotome');
    expect(normalize('Port-au-Prince')).toBe('portauprince');
    expect(normalize('부에노스 아이레스')).toBe('부에노스아이레스');
    expect(normalize("N'Djamena")).toBe('ndjamena');
    expect(normalize('Washington, D.C.')).toBe('washingtondc');
    expect(normalize('Nukuʻalofa')).toBe('nukualofa');
    expect(normalize('바티칸·시티')).toBe('바티칸시티');
  });
});

describe('toChoseong', () => {
  it('converts hangul syllables to initial consonants, keeping spaces', () => {
    expect(toChoseong('서울')).toBe('ㅅㅇ');
    expect(toChoseong('부에노스 아이레스')).toBe('ㅂㅇㄴㅅ ㅇㅇㄹㅅ');
    expect(toChoseong('까라까스')).toBe('ㄲㄹㄲㅅ');
  });
});

describe('firstLetterHint', () => {
  it('reveals the first syllable and keeps the rest as choseong', () => {
    expect(firstLetterHint('캔버라')).toBe('캔ㅂㄹ');
    expect(firstLetterHint('부에노스 아이레스')).toBe('부ㅇㄴㅅ ㅇㅇㄹㅅ');
    expect(firstLetterHint('빈')).toBe('빈');
  });
});

describe('isCorrect', () => {
  it('accepts any korean or english variant, ignoring case/spaces', () => {
    expect(isCorrect('키예프', ukraine)).toBe(true);
    expect(isCorrect('키이우', ukraine)).toBe(true);
    expect(isCorrect('KIEV', ukraine)).toBe(true);
    expect(isCorrect('kyiv ', ukraine)).toBe(true);
  });
  it('rejects empty and wrong answers', () => {
    expect(isCorrect('', ukraine)).toBe(false);
    expect(isCorrect('   ', ukraine)).toBe(false);
    expect(isCorrect('모스크바', ukraine)).toBe(false);
  });
});
