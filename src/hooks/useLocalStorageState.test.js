import { describe, it, expect } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import { useLocalStorageState } from './useLocalStorageState';

describe('useLocalStorageState', () => {
  it('initializes from the default value when nothing is stored yet', () => {
    const { result } = renderHook(() => useLocalStorageState('test.key', 'default'));
    expect(result.current[0]).toBe('default');
  });

  it('initializes from an existing localStorage value, ignoring the default', () => {
    localStorage.setItem('test.key', JSON.stringify('stored value'));
    const { result } = renderHook(() => useLocalStorageState('test.key', 'default'));
    expect(result.current[0]).toBe('stored value');
  });

  it('persists updates to localStorage as JSON', () => {
    const { result } = renderHook(() => useLocalStorageState('test.key', { count: 0 }));

    act(() => {
      result.current[1]({ count: 5 });
    });

    expect(result.current[0]).toEqual({ count: 5 });
    expect(JSON.parse(localStorage.getItem('test.key'))).toEqual({ count: 5 });
  });

  it('keeps separate keys independent', () => {
    const { result: a } = renderHook(() => useLocalStorageState('test.a', 'a-default'));
    const { result: b } = renderHook(() => useLocalStorageState('test.b', 'b-default'));

    act(() => {
      a.current[1]('a-updated');
    });

    expect(a.current[0]).toBe('a-updated');
    expect(b.current[0]).toBe('b-default');
  });
});
