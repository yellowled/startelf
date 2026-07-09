import { createId } from './id';
import { POSITIONS } from '../data/positions';

export const DEFAULT_ROSTER_SIZE = 22;

export function createEmptyPlayer() {
  return {
    id: createId(),
    name: '',
    number: '',
    mainPosition: POSITIONS[0].code,
    backupPosition: POSITIONS[0].code,
    thirdPosition: POSITIONS[0].code,
  };
}

export function createDefaultRoster() {
  return Array.from({ length: DEFAULT_ROSTER_SIZE }, () => createEmptyPlayer());
}
