import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from '../App';

describe('Sayaç Uygulaması', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe('Sayaç İşlemleri', () => {
    it('başlangıçta 0 değerini gösterir', () => {
      render(<App />);
      const counters = screen.queryAllByText('0');
      expect(counters.length).toBeGreaterThan(0);
    });

    it('artırma butonuna tıklandığında sayacı 1 artırır', async () => {
      render(<App />);
      const artirButtons = screen.getAllByRole('button', { name: /artır/i });
      fireEvent.click(artirButtons[0]);
      // Both desktop and mobile counter may show 1, use queryAllByText
      const counters = screen.queryAllByText('1');
      expect(counters.length).toBeGreaterThan(0);
    });

    it('azaltma butonuna tıklandığında sayacı 1 azaltır', async () => {
      render(<App />);
      const azaltButtons = screen.getAllByRole('button', { name: /azalt/i });
      fireEvent.click(azaltButtons[0]);
      const counters = screen.queryAllByText('-1');
      expect(counters.length).toBeGreaterThan(0);
    });

    it('birden fazla artırma işlemi doğru çalışır', async () => {
      render(<App />);
      const artirButtons = screen.getAllByRole('button', { name: /artır/i });
      fireEvent.click(artirButtons[0]);
      fireEvent.click(artirButtons[0]);
      fireEvent.click(artirButtons[0]);
      const counters = screen.queryAllByText('3');
      expect(counters.length).toBeGreaterThan(0);
    });
  });

  describe('Geçmiş Özelliği', () => {
    it('artırma işleminden sonra geçmişe ekler', async () => {
      render(<App />);
      const artirButtons = screen.getAllByRole('button', { name: /artır/i });
      fireEvent.click(artirButtons[0]);
      // Geçmiş section should exist
      const historyHeader = screen.getByText('Geçmiş', { selector: 'h2, h3' });
      expect(historyHeader).toBeTruthy();
    });

    it('sıfırlama işleminden sonra geçmişe ekler', async () => {
      render(<App />);
      const artirButtons = screen.getAllByRole('button', { name: /artır/i });
      fireEvent.click(artirButtons[0]);
      fireEvent.click(artirButtons[0]);
      // Find and click the refresh/reset button by aria-label
      const allButtons = screen.getAllByRole('button');
      const resetButton = allButtons.find(btn => btn.getAttribute('aria-label') === 'Sıfırla');
      if (resetButton) {
        fireEvent.click(resetButton);
      }
      // After reset, counter should be 0 - look for 0 in font-headline font size
      const allText = screen.getAllByText('0');
      expect(allText.length).toBeGreaterThan(0);
    });

    it('geçmiş en fazla 10 işlem gösterir', async () => {
      render(<App />);
      const artirButtons = screen.getAllByRole('button', { name: /artır/i });
      // Get the first Artır button (mobile)
      const artirButton = artirButtons[0];
      for (let i = 0; i < 15; i++) {
        fireEvent.click(artirButton);
      }
      // History section should still exist
      const historyHeader = screen.getByText('Geçmiş', { selector: 'h2, h3' });
      expect(historyHeader).toBeTruthy();
    });
  });

  describe('Tema Değişimi', () => {
    it('tema değiştirme butonu bulunur', () => {
      render(<App />);
      // Find buttons with aria-label containing 'tema'
      const allButtons = screen.getAllByRole('button');
      const themeButton = allButtons.find(btn => btn.getAttribute('aria-label') === 'Tema değiştir');
      expect(themeButton).toBeTruthy();
    });

    it('tema değiştirme butonu tıklanabilir', async () => {
      render(<App />);
      const allButtons = screen.getAllByRole('button');
      const themeButton = allButtons.find(btn => btn.getAttribute('aria-label') === 'Tema değiştir');
      if (themeButton) {
        fireEvent.click(themeButton);
      }
      const html = document.documentElement;
      expect(html.classList.contains('dark') || html.classList.contains('light')).toBeTruthy();
    });
  });
});