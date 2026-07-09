export const POSITIONS = [
  { code: 'TW', label: 'Torwart' },
  { code: 'IV', label: 'Innenverteidiger' },
  { code: 'LV', label: 'Linker Verteidiger' },
  { code: 'RV', label: 'Rechter Verteidiger' },
  { code: 'DM', label: 'Defensives Mittelfeld' },
  { code: 'ZM', label: 'Zentrales Mittelfeld' },
  { code: 'OM', label: 'Offensives Mittelfeld' },
  { code: 'LA', label: 'Linksaußen' },
  { code: 'RA', label: 'Rechtsaußen' },
  { code: 'MS', label: 'Mittelstürmer' },
];

export const PLAYER_POSITION_FIELDS = ['mainPosition', 'backupPosition', 'thirdPosition'];

const POSITION_EQUIVALENTS = {
  LV: ['LV', 'RV'],
  RV: ['LV', 'RV'],
  LA: ['LA', 'RA'],
  RA: ['LA', 'RA'],
};

export function getPositionLabel(code) {
  return POSITIONS.find((p) => p.code === code)?.label ?? code;
}

export function positionMatches(playerPosition, slotPosition) {
  if (playerPosition === slotPosition) return true;
  return (POSITION_EQUIVALENTS[playerPosition] ?? []).includes(slotPosition);
}
