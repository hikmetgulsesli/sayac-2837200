import { useState, useCallback, useEffect } from 'react';
import type { CounterState, HistoryEntry } from '../types';
import { storage } from '../utils/storage';

export function useCounter() {
  const [state, setState] = useState<CounterState>(() => storage.getCounterState());

  useEffect(() => {
    storage.setCounterState(state);
  }, [state]);

  const increment = useCallback(() => {
    setState(prev => {
      const newEntry: HistoryEntry = {
        id: storage.generateId(),
        type: 'increment',
        value: 1,
        timestamp: Date.now(),
      };
      return {
        count: prev.count + 1,
        history: [newEntry, ...prev.history].slice(0, 10),
      };
    });
  }, []);

  const decrement = useCallback(() => {
    setState(prev => {
      const newEntry: HistoryEntry = {
        id: storage.generateId(),
        type: 'decrement',
        value: -1,
        timestamp: Date.now(),
      };
      return {
        count: prev.count - 1,
        history: [newEntry, ...prev.history].slice(0, 10),
      };
    });
  }, []);

  const reset = useCallback(() => {
    setState(prev => {
      const newEntry: HistoryEntry = {
        id: storage.generateId(),
        type: 'reset',
        value: 0,
        timestamp: Date.now(),
      };
      return {
        count: 0,
        history: [newEntry, ...prev.history].slice(0, 10),
      };
    });
  }, []);

  return {
    count: state.count,
    history: state.history,
    increment,
    decrement,
    reset,
  };
}