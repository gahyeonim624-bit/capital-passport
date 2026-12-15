import type { Mode } from './types';

export const MODES: Mode[] = ['capital', 'country'];
export const MODE_LABEL: Record<Mode, string> = { capital: '수도 맞히기', country: '나라 맞히기' };
export const MODE_DESC: Record<Mode, string> = { capital: '국기·나라 → 수도', country: '국기 → 나라 이름' };

const MODE_KEY = 'capital-quiz:mode';
export const loadMode = (): Mode => (localStorage.getItem(MODE_KEY) === 'country' ? 'country' : 'capital');
export const saveMode = (m: Mode) => localStorage.setItem(MODE_KEY, m);
