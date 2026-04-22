import { Link } from 'react-router-dom';
import type { Theme } from '@/types/counter';

interface SettingsPageProps {
  theme: Theme;
  onToggleTheme: () => void;
  onClearHistory: () => void;
  historyCount: number;
}

export default function SettingsPage({
  theme,
  onToggleTheme,
  onClearHistory,
  historyCount,
}: SettingsPageProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface font-body antialiased selection:bg-primary-container selection:text-on-primary-container overflow-x-hidden">
      {/* TopAppBar */}
      <header className="bg-indigo-50/50 backdrop-blur-xl docked full-width top-0 bg-opacity-80 flex justify-between items-center w-full px-6 py-4 sticky z-40 text-indigo-600">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold tracking-tighter text-indigo-600 font-['Space_Grotesk']">Ayarlar</h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? 'Karanlık temaya geç' : 'Açık temaya geç'}
            className="p-2 rounded-full hover:bg-indigo-100/50 transition-colors scale-95 active:scale-90 duration-200 text-indigo-600 focus:outline-none focus:ring-2 focus:ring-outline"
          >
            <span className="material-symbols-outlined" data-icon="light_mode">light_mode</span>
          </button>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 pt-20 pb-32 px-6 max-w-4xl mx-auto w-full">
        <div className="space-y-6">
          {/* Theme Toggle */}
          <div className="bg-surface-container-low rounded-[1.5rem] p-6 flex items-center justify-between" style={{ outline: '1px solid rgba(162, 173, 196, 0.15)' }}>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center">
                <span className="material-symbols-outlined">{theme === 'light' ? 'light_mode' : 'dark_mode'}</span>
              </div>
              <div>
                <p className="font-label text-sm font-semibold text-on-surface">Tema</p>
                <p className="font-label text-xs text-on-surface-variant">{theme === 'light' ? 'Açık Tema' : 'Karanlık Tema'}</p>
              </div>
            </div>
            <button
              onClick={onToggleTheme}
              className="px-4 py-2 rounded-full bg-primary text-on-primary font-label text-sm font-medium hover:opacity-90 transition-opacity active:scale-95"
            >
              Değiştir
            </button>
          </div>

          {/* History Clear */}
          <div className="bg-surface-container-low rounded-[1.5rem] p-6 flex items-center justify-between" style={{ outline: '1px solid rgba(162, 173, 196, 0.15)' }}>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-error-container text-on-error-container flex items-center justify-center">
                <span className="material-symbols-outlined">delete</span>
              </div>
              <div>
                <p className="font-label text-sm font-semibold text-on-surface">İşlem Geçmişi</p>
                <p className="font-label text-xs text-on-surface-variant">{historyCount} kayıtlı işlem</p>
              </div>
            </div>
            <button
              onClick={onClearHistory}
              disabled={historyCount === 0}
              className="px-4 py-2 rounded-full bg-error text-on-error font-label text-sm font-medium hover:opacity-90 transition-opacity active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Temizle
            </button>
          </div>

          {/* About */}
          <div className="bg-surface-container-low rounded-[1.5rem] p-6" style={{ outline: '1px solid rgba(162, 173, 196, 0.15)' }}>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center">
                <span className="material-symbols-outlined">info</span>
              </div>
              <div>
                <p className="font-label text-sm font-semibold text-on-surface">Sayaç Uygulaması</p>
                <p className="font-label text-xs text-on-surface-variant">v1.0.0</p>
              </div>
            </div>
          </div>
        </div>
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
        {/* Inactive Tab: Geçmiş */}
        <Link
          to="/history"
          aria-label="Geçmiş"
          className="flex flex-col items-center justify-center text-indigo-300 px-4 py-2 hover:text-indigo-500 transition-all duration-300 ease-out focus:outline-none"
        >
          <span className="material-symbols-outlined" data-icon="history">history</span>
          <span className="font-['Inter'] text-[11px] font-semibold uppercase tracking-wider mt-1">Gecmis</span>
        </Link>
        {/* Active Tab: Ayarlar */}
        <Link
          to="/settings"
          aria-label="Ayarlar"
          className="flex flex-col items-center justify-center bg-indigo-600 text-white rounded-2xl px-6 py-2 scale-110 -translate-y-2 shadow-lg shadow-indigo-500/40 transition-all duration-300 ease-out focus:outline-none"
        >
          <span className="material-symbols-outlined" data-icon="tune" data-weight="fill" style={{ fontVariationSettings: "'FILL' 1" }}>tune</span>
          <span className="font-['Inter'] text-[11px] font-semibold uppercase tracking-wider mt-1">Ayarlar</span>
        </Link>
      </nav>
    </div>
  );
}
