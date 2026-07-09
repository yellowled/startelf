import { describe, it, expect } from 'vitest';
import { createId } from './id';

describe('createId', () => {
  it('returns a non-empty string', () => {
    const id = createId();
    expect(typeof id).toBe('string');
    expect(id.length).toBeGreaterThan(0);
  });

  it('returns a different value on each call', () => {
    const ids = Array.from({ length: 20 }, () => createId());
    expect(new Set(ids).size).toBe(ids.length);
  });
});
