import { describe, it, expect } from 'vitest';
import { formatTime, formatRelativeDate, formatDateTime } from '../utils/time';

describe('Zaman Yardımcı Fonksiyonları', () => {
  describe('formatTime', () => {
    it('saat ve dakikayı doğru biçimlendirir', () => {
      const date = new Date('2024-01-15T14:32:00');
      const result = formatTime(date.getTime());
      expect(result).toBe('14:32');
    });

    it('tek haneli saat ve dakika için sıfır ekler', () => {
      const date = new Date('2024-01-15T09:05:00');
      const result = formatTime(date.getTime());
      expect(result).toBe('09:05');
    });
  });

  describe('formatRelativeDate', () => {
    it('bugün için "Bugün" döndürür', () => {
      const now = Date.now();
      const result = formatRelativeDate(now);
      expect(result).toBe('Bugün');
    });

    it('dün için "Dün" döndürür', () => {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const result = formatRelativeDate(yesterday.getTime());
      expect(result).toBe('Dün');
    });

    it('geçmiş tarih için gün ve ay adını döndürür', () => {
      const oldDate = new Date('2024-10-20T18:45:00');
      const result = formatRelativeDate(oldDate.getTime());
      expect(result).toBe('20 Eki');
    });
  });

  describe('formatDateTime', () => {
    it('tarih ve saati birleştirir', () => {
      const now = new Date();
      const result = formatDateTime(now.getTime());
      expect(result).toContain('Bugün');
      expect(result).toMatch(/\d{2}:\d{2}/);
    });
  });
});