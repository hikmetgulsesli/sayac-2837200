import type { CounterState, HistoryEntry } from '../types';

export const createMockEntry = (overrides: Partial<HistoryEntry> = {}): HistoryEntry => ({
  id: `test-${Math.random().toString(36).substring(7)}`,
  type: 'increment',
  value: 1,
  timestamp: Date.now(),
  ...overrides,
});

export const createMockCounterState = (overrides: Partial<CounterState> = {}): CounterState => ({
  count: 0,
  history: [],
  ...overrides,
});

export const waitFor = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));