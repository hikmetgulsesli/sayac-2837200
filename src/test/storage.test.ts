import { describe, it, expect, beforeEach } from 'vitest';
import { storage } from '../utils/storage';
import type { CounterState, AppSettings } from '../types';

describe('Depolama Yardımcı Fonksiyonları', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe('getCounterState / setCounterState', () => {
    it('varsayılan değerlerle döndürür', () => {
      const state = storage.getCounterState();
      expect(state.count).toBe(0);
      expect(state.history).toEqual([]);
    });

    it('kaydedilen durumu döndürür', () => {
      const mockState: CounterState = {
        count: 5,
        history: [
          { id: 'test-1', type: 'increment', value: 1, timestamp: Date.now() }
        ]
      };
      storage.setCounterState(mockState);
      const retrieved = storage.getCounterState();
      expect(retrieved.count).toBe(5);
      expect(retrieved.history.length).toBe(1);
    });

    it('bozuk veri durumunda varsayılan değer döndürür', () => {
      localStorage.setItem('sayac_counter_state', 'not valid json');
      const state = storage.getCounterState();
      expect(state.count).toBe(0);
    });
  });

  describe('getAppSettings / setAppSettings', () => {
    it('varsayılan tema ile döndürür', () => {
      const settings = storage.getAppSettings();
      expect(settings.theme).toBe('system');
    });

    it('ayar kaydetme ve okuma', () => {
      const settings: AppSettings = { theme: 'dark' };
      storage.setAppSettings(settings);
      const retrieved = storage.getAppSettings();
      expect(retrieved.theme).toBe('dark');
    });
  });

  describe('generateId', () => {
    it('benzersiz id oluşturur', () => {
      const id1 = storage.generateId();
      const id2 = storage.generateId();
      expect(id1).not.toBe(id2);
    });

    it('id string formatındadır', () => {
      const id = storage.generateId();
      expect(typeof id).toBe('string');
      expect(id.length).toBeGreaterThan(0);
    });
  });
});