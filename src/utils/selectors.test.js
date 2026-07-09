import { describe, it, expect } from 'vitest';
import { playerCanPlay, getEligiblePlayers } from './selectors';

function makePlayer(overrides) {
  return {
    id: 'p-default',
    name: 'Player',
    number: '1',
    mainPosition: 'TW',
    backupPosition: 'TW',
    thirdPosition: 'TW',
    ...overrides,
  };
}

describe('playerCanPlay', () => {
  it('matches on main position', () => {
    const player = makePlayer({ mainPosition: 'IV', backupPosition: 'ZM', thirdPosition: 'ZM' });
    expect(playerCanPlay(player, 'IV')).toBe(true);
  });

  it('matches on backup position', () => {
    const player = makePlayer({ mainPosition: 'IV', backupPosition: 'DM', thirdPosition: 'DM' });
    expect(playerCanPlay(player, 'DM')).toBe(true);
  });

  it('matches on third position', () => {
    const player = makePlayer({ mainPosition: 'MS', backupPosition: 'MS', thirdPosition: 'LV' });
    expect(playerCanPlay(player, 'LV')).toBe(true);
    // LV/RV are equivalent, so the third position also opens up RV slots
    expect(playerCanPlay(player, 'RV')).toBe(true);
  });

  it('returns false when no position field matches (directly or via equivalence)', () => {
    const player = makePlayer({ mainPosition: 'MS', backupPosition: 'ZM', thirdPosition: 'OM' });
    expect(playerCanPlay(player, 'TW')).toBe(false);
    expect(playerCanPlay(player, 'IV')).toBe(false);
  });
});

describe('getEligiblePlayers', () => {
  const slotIV = { id: 'slot-iv', position: 'IV', x: 50, y: 70 };
  const slotLV = { id: 'slot-lv', position: 'LV', x: 10, y: 70 };
  const slotRV = { id: 'slot-rv', position: 'RV', x: 90, y: 70 };

  const roster = [
    makePlayer({
      id: 'p1',
      name: 'IV Player',
      mainPosition: 'IV',
      backupPosition: 'IV',
      thirdPosition: 'IV',
    }),
    makePlayer({
      id: 'p2',
      name: 'LV Player',
      mainPosition: 'LV',
      backupPosition: 'LA',
      thirdPosition: 'LA',
    }),
    makePlayer({
      id: 'p3',
      name: 'MS Player',
      mainPosition: 'MS',
      backupPosition: 'MS',
      thirdPosition: 'MS',
    }),
  ];

  it('only returns players whose positions match the slot', () => {
    const eligible = getEligiblePlayers(roster, {}, slotIV);
    expect(eligible.map((p) => p.id)).toEqual(['p1']);
  });

  it('excludes a player already assigned to a different slot', () => {
    const assignments = { [slotLV.id]: 'p2' };
    const eligibleForRV = getEligiblePlayers(roster, assignments, slotRV);
    // p2 plays LV, equivalent to RV, but is already sitting in the LV slot
    expect(eligibleForRV.map((p) => p.id)).not.toContain('p2');
  });

  it('keeps a player in the dropdown of the slot they are currently assigned to', () => {
    const assignments = { [slotLV.id]: 'p2' };
    const eligibleForLV = getEligiblePlayers(roster, assignments, slotLV);
    expect(eligibleForLV.map((p) => p.id)).toContain('p2');
  });

  it('never returns a player assigned to more than one visible slot at once', () => {
    const assignments = { [slotLV.id]: 'p2', [slotIV.id]: 'p1' };
    const eligibleForRV = getEligiblePlayers(roster, assignments, slotRV);
    expect(eligibleForRV).toEqual([]);
  });
});
