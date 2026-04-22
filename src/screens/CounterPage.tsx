import { Link } from 'react-router-dom';
import type { CounterHistoryItem, Theme } from '@/types/counter';
import { formatTimestamp } from '@/utils/design-tokens';

interface CounterPageProps {
  value: number;
  theme: Theme;
  history: CounterHistoryItem[];
  onIncrement: () => void;
  onDecrement: () => void;
  onReset: () => void;
  onToggleTheme: () => void;
}

export default function CounterPage({
  value,
  theme,
  history,
  onIncrement,
  onDecrement,
  onReset,
  onToggleTheme,
}: CounterPageProps) {
  const recentHistory = history.slice(-5).reverse();

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'increment':
        return 'add';
      case 'decrement':
        return 'remove';
      case 'reset':
        return 'refresh';
      default:
        return 'help';
    }
  };

  const getActionLabel = (action: string) => {
    switch (action) {
      case 'increment':
        return 'Artırıldı';
      case 'decrement':
        return 'Azaltıldı';
      case 'reset':
        return 'Sıfırlandı';
      default:
        return action;
    }
  };

  const getActionIconBg = (action: string) => {
    switch (action) {
      case 'increment':
        return 'bg-primary-container text-on-primary-container';
      case 'decrement':
        return 'bg-error-container text-on-error-container';
      case 'reset':
        return 'bg-secondary-container text-on-secondary-container';
      default:
        return 'bg-surface-container text-on-surface';
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface font-body antialiased selection:bg-primary-container selection:text-on-primary-container overflow-x-hidden">
      {/* TopAppBar */}
      <header className="bg-indigo-50/50 backdrop-blur-xl docked full-width top-0 bg-opacity-80 flex justify-between items-center w-full px-6 py-4 sticky z-40 text-indigo-600">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold tracking-tighter text-indigo-600 font-['Space_Grotesk']">Sayac-app-37052</h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? 'Karanlık temaya geç' : 'Açık temaya geç'}
            className="p-2 rounded-full hover:bg-indigo-100/50 transition-colors scale-95 active:scale-90 duration-200 text-indigo-600 focus:outline-none focus:ring-2 focus:ring-outline"
          >
            <span className="material-symbols-outlined" data-icon="light_mode">light_mode</span>
          </button>
          <Link
            to="/settings"
            aria-label="Ayarlar"
            className="p-2 rounded-full hover:bg-indigo-100/50 transition-colors scale-95 active:scale-90 duration-200 text-indigo-600 focus:outline-none focus:ring-2 focus:ring-outline"
          >
            <span className="material-symbols-outlined" data-icon="settings">settings</span>
          </Link>
        </div>
      </header>

      {/* Main Canvas */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 md:px-8 py-8 md:py-16 pb-32 flex flex-col lg:flex-row gap-12 lg:gap-24 relative">
        {/* Counter Area */}
        <section className="flex-1 flex flex-col justify-center items-center relative min-h-[512px] lg:min-h-0">
          {/* Decorative Glow Background */}
          <div className="absolute w-64 h-64 bg-primary-container rounded-full blur-[100px] opacity-40 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 -z-10 pointer-events-none"></div>
          {/* Counter Display */}
          <div className="bg-surface-container-lowest rounded-[2rem] p-12 lg:p-20 flex flex-col items-center justify-center relative w-full max-w-md" style={{ boxShadow: '0px 20px 40px rgba(36, 47, 65, 0.06)' }}>
            <h2 className="sr-only">Güncel Sayaç Değeri</h2>
            {/* The Hero Number */}
            <div aria-live="polite" className="font-display font-bold text-[8rem] lg:text-[10rem] leading-none tracking-[-0.04em] text-primary tabular-nums select-all relative z-10">
              {value}
            </div>
            <p className="font-label text-on-surface-variant text-sm mt-4 tracking-wider uppercase">Toplam Sayı</p>
            {/* Primary Controls */}
            <div className="flex items-center justify-center gap-6 mt-12 w-full">
              <button
                onClick={onDecrement}
                aria-label="Azalt"
                className="w-16 h-16 rounded-[1rem] bg-surface-container-low text-on-surface hover:bg-surface-container-highest transition-all duration-200 active:scale-95 flex items-center justify-center group focus:outline-none focus:ring-2 focus:ring-outline focus:ring-offset-2 focus:ring-offset-surface-container-lowest"
              >
                <span className="material-symbols-outlined text-3xl group-hover:text-error transition-colors" data-icon="remove">remove</span>
              </button>
              <button
                onClick={onIncrement}
                aria-label="Arttır"
                className="w-20 h-20 rounded-[1.25rem] bg-gradient-to-br from-primary to-primary-container text-on-primary hover:opacity-90 transition-all duration-200 active:scale-95 flex items-center justify-center shadow-[0_20px_40px_rgba(70,71,211,0.2)] focus:outline-none focus:ring-2 focus:ring-outline focus:ring-offset-2 focus:ring-offset-surface-container-lowest"
              >
                <span className="material-symbols-outlined text-4xl" data-icon="add">add</span>
              </button>
            </div>
            {/* Secondary Control */}
            <button
              onClick={onReset}
              aria-label="Sıfırla"
              className="mt-10 px-6 py-3 rounded-full bg-surface text-secondary hover:bg-secondary-container transition-all duration-200 active:scale-95 flex items-center gap-2 font-label font-medium text-sm focus:outline-none focus:ring-2 focus:ring-outline"
            >
              <span className="material-symbols-outlined text-xl" data-icon="refresh">refresh</span>
              <span>Sıfırla</span>
            </button>
          </div>
        </section>

        {/* History Sidebar */}
        <aside className="w-full lg:w-96 flex flex-col gap-6">
          <div className="flex items-center justify-between px-2">
            <h3 className="font-headline text-2xl font-semibold text-on-surface tracking-tight">İşlem Geçmişi</h3>
            <span className="material-symbols-outlined text-on-surface-variant" data-icon="history">history</span>
          </div>
          {/* History List Container */}
          <div className="bg-surface-container-low rounded-[1.5rem] p-4 flex flex-col gap-3 relative overflow-hidden" style={{ outline: '1px solid rgba(162, 173, 196, 0.15)' }}>
            <div className="absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-surface-container-low to-transparent pointer-events-none z-10"></div>
            {/* History Items */}
            <div className="flex flex-col gap-3 max-h-[500px] overflow-y-auto pt-2 pb-4 px-2 scrollbar-hide">
              {recentHistory.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-on-surface-variant">
                  <span className="material-symbols-outlined text-5xl mb-3">history_toggle_off</span>
                  <p className="font-label text-sm">Henüz işlem yapılmadı</p>
                </div>
              ) : (
                recentHistory.map((item, index) => (
                  <div
                    key={item.id}
                    className={`rounded-xl p-4 flex items-center justify-between transition-transform hover:-translate-y-0.5 duration-200 ${
                      index % 2 === 0 ? 'bg-surface-container-lowest' : 'bg-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${getActionIconBg(item.action)}`}>
                        <span className="material-symbols-outlined text-lg" data-icon={getActionIcon(item.action)}>{getActionIcon(item.action)}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="font-label text-sm font-semibold text-on-surface">
                          {getActionLabel(item.action)}: {item.previousValue} → {item.currentValue}
                        </span>
                        <span className="font-label text-xs text-on-surface-variant">{formatTimestamp(item.timestamp)}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
            <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-surface-container-low to-transparent pointer-events-none z-10"></div>
          </div>
          <Link
            to="/history"
            className="w-full py-3 rounded-xl bg-transparent text-primary hover:bg-primary-container/50 transition-colors font-label text-sm font-medium focus:outline-none focus:ring-2 focus:ring-outline text-center block"
          >
            Tüm Geçmişi Gör
          </Link>
        </aside>
      </main>

      {/* BottomNavBar (Mobile Only) */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full rounded-t-[32px] shadow-[0_-10px_40px_rgba(0,0,0,0.04)] fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3" style={{ backgroundColor: 'var(--color-surface-container-low)' }}>
        {/* Active Tab: Sayaç */}
        <Link
          to="/"
          aria-label="Sayaç"
          className="flex flex-col items-center justify-center bg-indigo-600 text-white rounded-2xl px-6 py-2 scale-110 -translate-y-2 shadow-lg shadow-indigo-500/40 transition-all duration-300 ease-out focus:outline-none"
        >
          <span className="material-symbols-outlined" data-icon="add_circle" data-weight="fill" style={{ fontVariationSettings: "'FILL' 1" }}>add_circle</span>
          <span className="font-['Inter'] text-[11px] font-semibold uppercase tracking-wider mt-1">Sayac</span>
        </Link>
        {/* Inactive Tab: Geçmiş */}
        <Link
          to="/history"
          aria-label="Geçmiş"
          className="flex flex-col items-center justify-center text-indigo-300 px-4 py-2 hover:text-indigo-500 transition-all duration-300 ease-out focus:outline-none"
        >
          <span className="material-symbols-outlined" data-icon="history">history</span>
          <span className="font-['Inter'] text-[11px] font-semibold uppercase tracking-wider mt-1">Gecmis</span>
        </Link>
        {/* Inactive Tab: Ayarlar */}
        <Link
          to="/settings"
          aria-label="Ayarlar"
          className="flex flex-col items-center justify-center text-indigo-300 px-4 py-2 hover:text-indigo-500 transition-all duration-300 ease-out focus:outline-none"
        >
          <span className="material-symbols-outlined" data-icon="tune">tune</span>
          <span className="font-['Inter'] text-[11px] font-semibold uppercase tracking-wider mt-1">Ayarlar</span>
        </Link>
      </nav>
    </div>
  );
}
