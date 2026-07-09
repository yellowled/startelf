import { positionMatches, PLAYER_POSITION_FIELDS } from '../data/positions';

export function playerCanPlay(player, slotPosition) {
  return PLAYER_POSITION_FIELDS.some((field) => positionMatches(player[field], slotPosition));
}

export function getEligiblePlayers(roster, assignments, slot) {
  const assignedElsewhere = new Set(
    Object.entries(assignments)
      .filter(([slotId, playerId]) => slotId !== slot.id && playerId)
      .map(([, playerId]) => playerId)
  );

  return roster.filter(
    (player) => !assignedElsewhere.has(player.id) && playerCanPlay(player, slot.position)
  );
}
