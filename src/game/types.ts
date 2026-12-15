export type Tier = 1 | 2 | 3 | 4;

/** 게임 모드: 수도 맞히기 / 나라(국기) 맞히기 */
export type Mode = 'capital' | 'country';

export interface Country {
  code: string;
  nameKo: string;
  nameEn: string;
  capitalKo: string[];
  capitalEn: string[];
  tier: Tier;
  /** 수도가 여러 곳인 나라: 화면에 보여줄 각 수도 이름 (첫 번째 = 대표, 힌트 기준) */
  multi?: string[];
  /** 나라 맞히기 정답으로 인정하는 이름들 (다른 표기, 국기가 거의 같은 나라 포함) */
  nameAnswers?: string[];
}
