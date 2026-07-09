import { describe, it, expect } from 'vitest';
import { POSITIONS, PLAYER_POSITION_FIELDS, getPositionLabel, positionMatches } from './positions';

describe('POSITIONS', () => {
  it('has unique codes', () => {
    const codes = POSITIONS.map((p) => p.code);
    expect(new Set(codes).size).toBe(codes.length);
  });

  it('gives every position a non-empty German label', () => {
    for (const position of POSITIONS) {
      expect(position.label).toBeTruthy();
    }
  });
});

describe('getPositionLabel', () => {
  it('returns the German label for a known code', () => {
    expect(getPositionLabel('TW')).toBe('Torwart');
    expect(getPositionLabel('MS')).toBe('Mittelstürmer');
  });

  it('falls back to the code itself for an unknown code', () => {
    expect(getPositionLabel('XX')).toBe('XX');
  });
});

describe('positionMatches', () => {
  it('matches identical codes', () => {
    for (const { code } of POSITIONS) {
      expect(positionMatches(code, code)).toBe(true);
    }
  });

  it('treats LV and RV as equivalent in both directions', () => {
    expect(positionMatches('LV', 'RV')).toBe(true);
    expect(positionMatches('RV', 'LV')).toBe(true);
  });

  it('treats LA and RA as equivalent in both directions', () => {
    expect(positionMatches('LA', 'RA')).toBe(true);
    expect(positionMatches('RA', 'LA')).toBe(true);
  });

  it('does not cross-match unrelated equivalence groups', () => {
    expect(positionMatches('LV', 'LA')).toBe(false);
    expect(positionMatches('LA', 'LV')).toBe(false);
  });

  it('does not equate positions without a configured equivalence', () => {
    expect(positionMatches('IV', 'ZM')).toBe(false);
    expect(positionMatches('DM', 'OM')).toBe(false);
  });
});

describe('PLAYER_POSITION_FIELDS', () => {
  it('lists exactly the three position fields used by a player', () => {
    expect(PLAYER_POSITION_FIELDS).toEqual(['mainPosition', 'backupPosition', 'thirdPosition']);
  });
});
