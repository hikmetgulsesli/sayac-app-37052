import { Link } from 'react-router-dom';
import type { CounterHistoryItem, Theme } from '@/types/counter';
import { formatTimestamp } from '@/utils/design-tokens';

interface HistoryPageProps {
  history: CounterHistoryItem[];
  theme: Theme;
  onToggleTheme: () => void;
}

export default function HistoryPage({ history, theme, onToggleTheme }: HistoryPageProps) {
  const reversedHistory = [...history].reverse();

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
          <h1 className="text-xl font-bold tracking-tighter text-indigo-600 font-['Space_Grotesk']">İşlem Geçmişi</h1>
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

      {/* Main */}
      <main className="flex-1 pt-20 pb-32 px-6 max-w-4xl mx-auto w-full">
        {reversedHistory.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-on-surface-variant">
            <span className="material-symbols-outlined text-6xl mb-4">history_toggle_off</span>
            <p className="text-lg font-body">Henüz işlem yapılmadı</p>
            <p className="text-sm mt-2">Sayaç üzerinde işlem yaptığınızda burada görünecek</p>
          </div>
        ) : (
          <div className="space-y-4">
            {reversedHistory.map((item, index) => (
              <div
                key={item.id}
                className={`rounded-xl p-4 flex items-center justify-between transition-transform hover:-translate-y-0.5 duration-200 ${
                  index % 2 === 0 ? 'bg-surface-container-lowest' : 'bg-transparent'
                }`}
                style={index % 2 === 0 ? { outline: '1px solid rgba(162, 173, 196, 0.15)' } : {}}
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
            ))}
          </div>
        )}
      </main>

      {/* BottomNavBar (Mobile Only) */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full rounded-t-[32px] shadow-[0_-10px_40px_rgba(0,0,0,0.04)] fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3" style={{ backgroundColor: 'var(--color-surface-container-low)' }}>
        {/* Inactive Tab: Sayaç */}
        <Link
          to="/"
          aria-label="Sayaç"
          className="flex flex-col items-center justify-center text-indigo-300 px-4 py-2 hover:text-indigo-500 transition-all duration-300 ease-out focus:outline-none"
        >
          <span className="material-symbols-outlined" data-icon="add_circle">add_circle</span>
          <span className="font-['Inter'] text-[11px] font-semibold uppercase tracking-wider mt-1">Sayac</span>
        </Link>
        {/* Active Tab: Geçmiş */}
        <Link
          to="/history"
          aria-label="Geçmiş"
          className="flex flex-col items-center justify-center bg-indigo-600 text-white rounded-2xl px-6 py-2 scale-110 -translate-y-2 shadow-lg shadow-indigo-500/40 transition-all duration-300 ease-out focus:outline-none"
        >
          <span className="material-symbols-outlined" data-icon="history" data-weight="fill" style={{ fontVariationSettings: "'FILL' 1" }}>history</span>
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
