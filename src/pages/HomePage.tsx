import { useState } from 'react';
import { useCounter } from '../hooks/useCounter';
import { useTheme } from '../hooks/useTheme';
import { formatDateTime } from '../utils/time';

export default function HomePage() {
  const { count, history, increment, decrement, reset } = useCounter();
  const { isDark, setTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<'counter' | 'history'>('counter');

  const toggleTheme = () => {
    setTheme(isDark ? 'light' : 'dark');
  };

  const getActionIcon = (type: string) => {
    switch (type) {
      case 'increment': return 'add';
      case 'decrement': return 'remove';
      case 'reset': return 'restart_alt';
      default: return 'history';
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-background font-body antialiased flex flex-col selection:bg-primary-container selection:text-on-primary-container">
      {/* Top App Bar - Desktop */}
      <header className="hidden md:flex justify-between items-center px-6 py-4 w-full sticky top-0 z-50 bg-slate-50/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-indigo-50 dark:border-indigo-900/20">
        <h1 className="text-2xl font-bold tracking-tight text-primary dark:text-indigo-400" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
          Sayaç
        </h1>
        <div className="flex gap-2">
          <button
            onClick={toggleTheme}
            aria-label="Tema değiştir"
            className="p-2 text-primary dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-full transition-all active:scale-95 duration-200 ease-out flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-2xl">{isDark ? 'light_mode' : 'dark_mode'}</span>
          </button>
          <button
            onClick={reset}
            aria-label="Sıfırla"
            className="p-2 text-primary dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-full transition-all active:scale-95 duration-200 ease-out flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-2xl">refresh</span>
          </button>
        </div>
      </header>

      {/* Main Content - Desktop Layout */}
      <main className="hidden md:flex flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 gap-8 md:gap-12">
        {/* Left Column: Counter Area */}
        <div className="flex-1 flex flex-col justify-center items-center">
          <div className="w-full max-w-md bg-dark-surface dark:bg-surface-container-lowest rounded-[24px] p-8 md:p-12 flex flex-col items-center justify-between min-h-[400px] relative overflow-hidden shadow-2xl shadow-black/10 dark:shadow-[0_20px_40px_rgba(17,28,45,0.08)]">
            <div className="absolute -top-20 -left-20 w-40 h-40 bg-primary/20 rounded-full mix-blend-screen filter blur-[80px] opacity-20 dark:opacity-30"></div>
            <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-secondary/20 rounded-full mix-blend-screen filter blur-[80px] opacity-20 dark:opacity-30"></div>
            
            <div className="text-center z-10 w-full mb-8">
              <p className="font-label font-medium text-on-surface-variant text-sm mb-2 uppercase tracking-widest">Günlük Sayaç</p>
              <div className="font-headline font-bold text-8xl md:text-9xl text-on-background tracking-[-0.04em] leading-none drop-shadow-sm">
                {count}
              </div>
            </div>
            
            <div className="flex flex-col w-full gap-4 z-10 mt-auto">
              <button
                onClick={increment}
                className="w-full bg-gradient-to-br from-primary to-primary-container text-white font-body font-semibold text-lg py-4 px-6 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-[0.98] shadow-lg shadow-primary/20 cursor-pointer hover:shadow-xl hover:shadow-primary/30"
              >
                <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>add</span>
                Artır
              </button>
              <button
                onClick={decrement}
                className="w-full bg-surface-container-highest text-primary hover:bg-surface-variant font-body font-medium text-lg py-4 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-2xl">remove</span>
                Azalt
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: History */}
        <div className="w-full md:w-1/3 max-w-md mx-auto flex flex-col">
          <h2 className="font-headline text-2xl font-bold text-on-background mb-6">Geçmiş</h2>
          {history.length === 0 ? (
            <div className="bg-surface-container-lowest rounded-2xl p-8 flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full bg-surface-container flex items-center justify-center mb-4">
                <span className="material-symbols-outlined text-4xl text-outline">history_toggle_off</span>
              </div>
              <h3 className="font-headline font-medium text-on-surface-variant text-xl mb-2">Geçmiş Boş</h3>
              <p className="font-body text-outline text-sm">Henüz işlem yapılmadı. Sayacı kullanmaya başladığınızda geçmiş burada görünecek.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {history.map((entry) => (
                <div key={entry.id} className="bg-surface-container-lowest rounded-xl p-5 flex items-center justify-between group">
                  <div className="flex flex-col">
                    <span className="font-body text-sm text-on-surface-variant mb-1">{formatDateTime(entry.timestamp)}</span>
                    <span className="font-headline text-lg font-bold text-on-background">
                      {entry.type === 'reset' ? 'Sıfırlandı' : `${entry.value > 0 ? '+' : ''}${entry.value} ${entry.type === 'increment' ? 'Eklendi' : 'Çıkarıldı'}`}
                    </span>
                  </div>
                  <div className="h-10 w-10 rounded-full bg-surface-container flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">{getActionIcon(entry.type)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Mobile Layout */}
      <main className="md:hidden flex-grow flex flex-col items-center px-4 pt-6 pb-24 w-full max-w-[320px] mx-auto">
        {/* Mobile Header */}
        <div className="w-full flex justify-between items-center mb-6 md:hidden">
          <h1 className="font-headline text-xl font-bold tracking-tight text-primary" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Günlük Sayaç
          </h1>
          <div className="flex gap-2">
            <button
              onClick={toggleTheme}
              aria-label="Tema değiştir"
              className="glass-effect rounded-full p-2 text-primary hover:bg-primary/10 transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-xl">{isDark ? 'light_mode' : 'dark_mode'}</span>
            </button>
            <button
              onClick={reset}
              aria-label="Sıfırla"
              className="glass-effect rounded-full p-2 text-primary hover:bg-primary/10 transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-xl">refresh</span>
            </button>
          </div>
        </div>

        {/* Counter Display */}
        <section className="w-full bg-surface-container-lowest rounded-[24px] pt-6 pb-10 px-6 flex flex-col items-center justify-center shadow-[0_20px_40px_rgba(17,28,45,0.04)] relative overflow-hidden mb-6">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-surface-container/30 pointer-events-none"></div>
          <p className="font-label text-sm text-on-surface-variant font-medium mb-2 uppercase tracking-widest z-10">Mevcut Değer</p>
          <h2 className="font-headline text-[80px] leading-none font-bold text-on-background tracking-[-0.02em] z-10">
            {count}
          </h2>
        </section>

        {/* Actions */}
        <section className="w-full flex flex-col gap-3 mb-6 z-10 relative">
          <button
            onClick={increment}
            className="hero-gradient w-full rounded-xl py-[18px] px-[32px] text-white font-body font-semibold text-lg tracking-wide transition-all duration-200 active:scale-98 shadow-[0_20px_40px_rgba(70,72,212,0.2)] flex items-center justify-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined font-bold" style={{ fontVariationSettings: "'FILL' 1" }}>add</span>
            Artır
          </button>
          <button
            onClick={decrement}
            className="w-full bg-surface-container-highest text-primary font-body font-medium rounded-lg py-4 px-6 transition-all duration-200 active:scale-98 hover:bg-surface-container-high flex items-center justify-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined">remove</span>
            Azalt
          </button>
        </section>

        {/* History List - Tab Content */}
        {activeTab === 'history' && (
          <section className="w-full bg-surface-container rounded-[20px] p-1 flex-grow">
            <div className="bg-surface-container-lowest rounded-xl h-full p-5 flex flex-col gap-4">
              <h3 className="font-headline text-lg font-semibold text-on-background mb-2">Geçmiş</h3>
              {history.length === 0 ? (
                <div className="flex flex-col items-center text-center py-8">
                  <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center mb-4">
                    <span className="material-symbols-outlined text-3xl text-outline">history_toggle_off</span>
                  </div>
                  <p className="font-body text-outline text-sm">Henüz işlem yapılmadı</p>
                </div>
              ) : (
                history.map((entry) => (
                  <div key={entry.id} className="flex justify-between items-center py-2 border-b border-surface-container last:border-0">
                    <span className="font-label text-sm text-on-surface-variant">{formatDateTime(entry.timestamp)}</span>
                    <span className="font-headline text-lg font-bold text-primary">
                      {entry.type === 'reset' ? '0' : `${entry.value > 0 ? '+' : ''}${entry.value}`}
                    </span>
                  </div>
                ))
              )}
            </div>
          </section>
        )}
      </main>

      {/* Bottom Navigation - Mobile Only */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-evenly items-center px-4 pb-6 pt-3 bg-white/90 dark:bg-slate-950/90 backdrop-blur-2xl border-t border-indigo-50 dark:border-indigo-900/20 shadow-[0_-10px_40px_rgba(99,102,241,0.08)] rounded-t-[2.5rem]">
        <button
          onClick={() => setActiveTab('counter')}
          className={`flex flex-col items-center justify-center rounded-[1.5rem] px-6 py-2.5 transition-all duration-300 cursor-pointer ${
            activeTab === 'counter'
              ? 'bg-indigo-50 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-200'
              : 'text-slate-400 dark:text-slate-500'
          }`}
        >
          <span className="material-symbols-outlined mb-1 text-xl">add_circle</span>
          <span className="font-label text-[11px] font-semibold uppercase tracking-wider">Sayaç</span>
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`flex flex-col items-center justify-center rounded-[1.5rem] px-6 py-2.5 transition-all duration-300 cursor-pointer ${
            activeTab === 'history'
              ? 'bg-indigo-50 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-200'
              : 'text-slate-400 dark:text-slate-500'
          }`}
        >
          <span className="material-symbols-outlined mb-1 text-xl">history</span>
          <span className="font-label text-[11px] font-semibold uppercase tracking-wider">Geçmiş</span>
        </button>
      </nav>

      <style>{`
        .glass-effect {
          background: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(12px);
        }
        .dark .glass-effect {
          background: rgba(30, 41, 59, 0.5);
        }
        .hero-gradient {
          background: linear-gradient(135deg, #4648d4, #6063ee);
        }
        .dark .hero-gradient {
          background: linear-gradient(135deg, #818CF8, #6366f1);
        }
      `}</style>
    </div>
  );
}