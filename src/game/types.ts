export type Tier = 1 | 2 | 3 | 4;

export interface Country {
  code: string;
  nameKo: string;
  nameEn: string;
  capitalKo: string[];
  capitalEn: string[];
  tier: Tier;
}
