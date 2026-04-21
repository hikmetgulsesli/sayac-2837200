import type { AppSettings, CounterState } from '../types';

const STORAGE_KEYS = {
  COUNTER_STATE: 'sayac_counter_state',
  APP_SETTINGS: 'sayac_app_settings',
} as const;

function isJsonString(str: string | null): boolean {
  if (!str) return false;
  try {
    JSON.parse(str);
    return true;
  } catch {
    return false;
  }
}

export const storage = {
  getCounterState(): CounterState {
    const stored = localStorage.getItem(STORAGE_KEYS.COUNTER_STATE);
    if (stored && isJsonString(stored)) {
      try {
        return JSON.parse(stored) as CounterState;
      } catch {
        return { count: 0, history: [] };
      }
    }
    return { count: 0, history: [] };
  },

  setCounterState(state: CounterState): void {
    try {
      localStorage.setItem(STORAGE_KEYS.COUNTER_STATE, JSON.stringify(state));
    } catch (e) {
      console.error('Failed to save counter state:', e);
    }
  },

  getAppSettings(): AppSettings {
    const stored = localStorage.getItem(STORAGE_KEYS.APP_SETTINGS);
    if (stored && isJsonString(stored)) {
      try {
        return JSON.parse(stored) as AppSettings;
      } catch {
        return { theme: 'system' };
      }
    }
    return { theme: 'system' };
  },

  setAppSettings(settings: AppSettings): void {
    try {
      localStorage.setItem(STORAGE_KEYS.APP_SETTINGS, JSON.stringify(settings));
    } catch (e) {
      console.error('Failed to save app settings:', e);
    }
  },

  generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
  },
};