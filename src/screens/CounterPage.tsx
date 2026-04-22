import { Link } from 'react-router-dom';
import type { Theme } from '@/types/counter';

interface CounterPageProps {
  value: number;
  theme: Theme;
  onIncrement: () => void;
  onDecrement: () => void;
  onReset: () => void;
  onToggleTheme: () => void;
}

export default function CounterPage({
  value,
  theme,
  onIncrement,
  onDecrement,
  onReset,
  onToggleTheme,
}: CounterPageProps) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-slate-50/70 dark:bg-slate-950/70 backdrop-blur-2xl">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <h1 className="text-xl font-semibold text-[#242f41] dark:text-[#f4f6ff] font-heading">
            Sayaç
          </h1>
          <button
            onClick={onToggleTheme}
            className="w-12 h-12 flex items-center justify-center rounded-full text-[#4647d3] dark:text-[#8083ff] hover:opacity-80 transition-opacity active:scale-95 transition-all duration-200"
            aria-label={theme === 'light' ? 'Karanlık temaya geç' : 'Açık temaya geç'}
          >
            <span className="material-symbols-outlined">dark_mode</span>
          </button>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 gap-12 pt-24 pb-32">
        {/* Counter Display */}
        <div className="text-center">
          <div className="text-8xl font-bold text-[#4647d3] dark:text-[#8083ff] font-display tracking-tight">
            {value}
          </div>
          <p className="mt-4 text-[#6c778c] dark:text-[#929db4] font-body text-lg">
            Mevcut Değer
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-6">
          <button
            onClick={onDecrement}
            className="w-16 h-16 rounded-full bg-[#dac9ff] dark:bg-[#5517bf] text-[#5517bf] dark:text-[#f8f0ff] flex items-center justify-center hover:bg-[#ceb9ff] active:scale-95 transition-all"
            aria-label="Azalt"
          >
            <span className="material-symbols-outlined text-2xl">remove</span>
          </button>

          <button
            onClick={onIncrement}
            className="w-20 h-20 rounded-full bg-gradient-to-b from-[#4647d3] to-[#3939c7] text-[#f4f1ff] flex items-center justify-center shadow-[0_8px_24px_rgba(70,71,211,0.25)] hover:opacity-90 active:scale-95 transition-all"
            aria-label="Arttır"
          >
            <span className="material-symbols-outlined text-3xl">add</span>
          </button>
        </div>

        {/* Reset Button */}
        <button
          onClick={onReset}
          className="flex items-center gap-2 px-6 py-3 bg-[#ecf1ff] dark:bg-[#0a1525] text-[#242f41] dark:text-[#f4f6ff] rounded-xl hover:bg-[#dee8ff] dark:hover:bg-[#111c2d] active:scale-95 transition-all shadow-[0_4px_12px_rgba(36,47,65,0.03)]"
          aria-label="Sıfırla"
        >
          <span className="material-symbols-outlined">restart_alt</span>
          <span className="text-sm font-medium tracking-wide uppercase">Sıfırla</span>
        </button>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-8 pt-4 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl rounded-t-[3rem] shadow-[0_-1px_0_0_rgba(0,0,0,0.05)]">
        <Link
          to="/"
          className="flex flex-col items-center justify-center bg-[#e1e0ff] dark:bg-[#3939c7] text-[#4647d3] dark:text-[#8083ff] rounded-full px-6 py-2 scale-110 transition-transform active:scale-90 transition-transform duration-150 ease-out"
        >
          <span className="material-symbols-outlined">add_circle</span>
          <span className="text-[11px] font-medium uppercase tracking-widest font-label">Counter</span>
        </Link>
        <Link
          to="/history"
          className="flex flex-col items-center justify-center text-[#6c778c] dark:text-[#929db4] px-6 py-2 hover:text-[#4647d3] dark:hover:text-[#8083ff] active:scale-90 transition-transform duration-150 ease-out"
        >
          <span className="material-symbols-outlined">history</span>
          <span className="text-[11px] font-medium uppercase tracking-widest font-label">History</span>
        </Link>
      </nav>
    </div>
  );
}
