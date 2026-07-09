import { describe, it, expect } from 'vitest';
import { POSITIONS } from './positions';
import { FORMATIONS, FORMATION_NAMES, DEFAULT_FORMATION } from './formations';

const VALID_CODES = new Set(POSITIONS.map((p) => p.code));

describe('FORMATIONS', () => {
  it.each(FORMATION_NAMES)('formation %s has exactly 11 slots', (name) => {
    expect(FORMATIONS[name]).toHaveLength(11);
  });

  it.each(FORMATION_NAMES)('formation %s has exactly one TW (goalkeeper) slot', (name) => {
    const twSlots = FORMATIONS[name].filter((slot) => slot.position === 'TW');
    expect(twSlots).toHaveLength(1);
  });

  it.each(FORMATION_NAMES)('formation %s has unique slot ids', (name) => {
    const ids = FORMATIONS[name].map((slot) => slot.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(FORMATION_NAMES)('formation %s only uses known position codes', (name) => {
    for (const slot of FORMATIONS[name]) {
      expect(VALID_CODES.has(slot.position)).toBe(true);
    }
  });

  it.each(FORMATION_NAMES)(
    'formation %s places every slot within the 0-100 pitch bounds',
    (name) => {
      for (const slot of FORMATIONS[name]) {
        expect(slot.x).toBeGreaterThanOrEqual(0);
        expect(slot.x).toBeLessThanOrEqual(100);
        expect(slot.y).toBeGreaterThanOrEqual(0);
        expect(slot.y).toBeLessThanOrEqual(100);
      }
    }
  );
});

describe('FORMATION_NAMES / DEFAULT_FORMATION', () => {
  it('includes the 8 expected presets', () => {
    expect(FORMATION_NAMES).toEqual([
      '4-4-2',
      '4-3-3',
      '4-2-3-1',
      '4-1-4-1',
      '3-5-2',
      '3-4-3',
      '5-3-2',
      '4-4-1-1',
    ]);
  });

  it('defaults to the first formation in the list', () => {
    expect(DEFAULT_FORMATION).toBe(FORMATION_NAMES[0]);
    expect(FORMATIONS[DEFAULT_FORMATION]).toBeDefined();
  });
});
