import { describe, it, expect } from 'vitest';
import { POSITIONS } from '../data/positions';
import { createEmptyPlayer, createDefaultRoster, DEFAULT_ROSTER_SIZE } from './roster';

describe('createEmptyPlayer', () => {
  it('creates a player with blank name/number and the first position as default', () => {
    const player = createEmptyPlayer();
    expect(player.name).toBe('');
    expect(player.number).toBe('');
    expect(player.mainPosition).toBe(POSITIONS[0].code);
    expect(player.backupPosition).toBe(POSITIONS[0].code);
    expect(player.thirdPosition).toBe(POSITIONS[0].code);
    expect(player.id).toBeTruthy();
  });

  it('gives each created player a unique id', () => {
    const a = createEmptyPlayer();
    const b = createEmptyPlayer();
    expect(a.id).not.toBe(b.id);
  });
});

describe('createDefaultRoster', () => {
  it(`creates ${DEFAULT_ROSTER_SIZE} players by default`, () => {
    expect(createDefaultRoster()).toHaveLength(DEFAULT_ROSTER_SIZE);
  });

  it('gives every seeded player a unique id', () => {
    const roster = createDefaultRoster();
    const ids = roster.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
