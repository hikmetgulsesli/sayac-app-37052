import { Link } from 'react-router-dom';
import ThemeToggle from '@/components/ThemeToggle';
import type { Theme } from '@/types/counter';

interface KaranlikTemaGorunumuProps {
  theme: Theme;
  onToggleTheme: () => void;
}

export default function KaranlikTemaGorunumu({ theme, onToggleTheme }: KaranlikTemaGorunumuProps) {
  return (
    <div className="min-h-screen flex flex-col bg-[#040e1f] text-[#f4f6ff]">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-[#040e1f]/70 backdrop-blur-2xl">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <h1 className="text-xl font-semibold text-[#f4f6ff] font-heading">
            Tema Ayarları
          </h1>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 gap-8 pt-24 pb-32">
        <div className="text-center">
          <span className="material-symbols-outlined text-6xl text-[#8083ff]">palette</span>
          <h2 className="mt-4 text-2xl font-bold text-[#f4f6ff] font-display">
            Karanlık Mod Aktif
          </h2>
          <p className="mt-2 text-[#929db4] font-body">
            Gözlerinizi rahatlatmak için karanlık tema kullanıyorsunuz.
          </p>
        </div>

        <div className="flex flex-col gap-4 w-full max-w-sm">
          <button
            onClick={onToggleTheme}
            className="flex items-center justify-center gap-3 px-6 py-4 bg-[#3939c7] text-[#f4f1ff] rounded-2xl hover:bg-[#4647d3] active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined">light_mode</span>
            <span className="font-medium">Açık Tema</span>
          </button>

          <button
            className="flex items-center justify-center gap-3 px-6 py-4 bg-[#111c2d] text-[#f4f6ff] rounded-2xl border border-[#1a2744]"
          >
            <span className="material-symbols-outlined">dark_mode</span>
            <span className="font-medium">Karanlık Tema</span>
          </button>
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-8 pt-4 bg-[#040e1f]/80 backdrop-blur-xl rounded-t-[3rem] shadow-[0_-1px_0_0_rgba(255,255,255,0.05)]">
        <Link
          to="/"
          className="flex flex-col items-center justify-center text-[#929db4] px-6 py-2 hover:text-[#8083ff] active:scale-90 transition-transform duration-150 ease-out"
        >
          <span className="material-symbols-outlined">add_circle</span>
          <span className="text-[11px] font-medium uppercase tracking-widest font-label">Counter</span>
        </Link>
        <Link
          to="/history"
          className="flex flex-col items-center justify-center text-[#929db4] px-6 py-2 hover:text-[#8083ff] active:scale-90 transition-transform duration-150 ease-out"
        >
          <span className="material-symbols-outlined">history</span>
          <span className="text-[11px] font-medium uppercase tracking-widest font-label">History</span>
        </Link>
        <Link
          to="/settings"
          className="flex flex-col items-center justify-center bg-[#3939c7] text-[#8083ff] rounded-full px-6 py-2 scale-110 transition-transform active:scale-90 transition-transform duration-150 ease-out"
        >
          <span className="material-symbols-outlined">settings</span>
          <span className="text-[11px] font-medium uppercase tracking-widest font-label">Settings</span>
        </Link>
      </nav>
    </div>
  );
}
