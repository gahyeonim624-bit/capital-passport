import { describe, expect, it } from 'vitest';
import { buildDeck, reshuffle } from './deck';
import type { Country, Tier } from './types';

const mk = (code: string, tier: Tier): Country => ({
  code, nameKo: code, nameEn: code, capitalKo: [code], capitalEn: [code], tier,
});
const list = [mk('aa', 4), mk('bb', 1), mk('cc', 3), mk('dd', 2), mk('ee', 1), mk('ff', 4)];

describe('buildDeck', () => {
  it('contains every country once, ordered by non-decreasing tier', () => {
    const deck = buildDeck(list);
    expect(deck.map((c) => c.code).sort()).toEqual(list.map((c) => c.code).sort());
    for (let i = 1; i < deck.length; i++) {
      expect(deck[i].tier).toBeGreaterThanOrEqual(deck[i - 1].tier);
    }
  });
  it('does not mutate input', () => {
    const copy = [...list];
    buildDeck(list);
    expect(list).toEqual(copy);
  });
});

describe('reshuffle', () => {
  it('contains every country once', () => {
    expect(reshuffle(list).map((c) => c.code).sort()).toEqual(list.map((c) => c.code).sort());
  });
});
