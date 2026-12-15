import type { Country, Mode } from './types';

const CHOSEONG = [
  'ㄱ', 'ㄲ', 'ㄴ', 'ㄷ', 'ㄸ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅃ', 'ㅅ',
  'ㅆ', 'ㅇ', 'ㅈ', 'ㅉ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ',
];

export function normalize(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .normalize('NFC')
    .toLowerCase()
    .replace(/[\s\-.,'’ʻ`·・‐–—()]/g, '');
}

export function toChoseong(s: string): string {
  return Array.from(s)
    .map((ch) => {
      const code = ch.charCodeAt(0);
      if (code >= 0xac00 && code <= 0xd7a3) {
        return CHOSEONG[Math.floor((code - 0xac00) / 588)];
      }
      return ch;
    })
    .join('');
}

/** 첫 글자는 그대로, 나머지는 초성으로 (예: 캔버라 → 캔ㅂㄹ) */
export function firstLetterHint(s: string): string {
  const [first, ...rest] = Array.from(s);
  return (first ?? '') + toChoseong(rest.join(''));
}

/** 모드별 정답 후보 */
export function answersFor(country: Country, mode: Mode): string[] {
  if (mode === 'country') return country.nameAnswers ?? [country.nameKo, country.nameEn];
  return [...country.capitalKo, ...country.capitalEn];
}

/** 모드별 힌트·정답 공개에 쓰는 대표 한글 이름 */
export function hintSource(country: Country, mode: Mode): string {
  return mode === 'country' ? country.nameKo : country.capitalKo[0];
}

export function isCorrect(input: string, country: Country, mode: Mode = 'capital'): boolean {
  const answer = normalize(input);
  if (!answer) return false;
  return answersFor(country, mode).some((c) => normalize(c) === answer);
}
