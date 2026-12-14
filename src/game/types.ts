export type Tier = 1 | 2 | 3 | 4;

export interface Country {
  code: string;
  nameKo: string;
  nameEn: string;
  capitalKo: string[];
  capitalEn: string[];
  tier: Tier;
  /** 수도가 여러 곳인 나라: 화면에 보여줄 각 수도 이름 (첫 번째 = 대표, 힌트 기준) */
  multi?: string[];
}
