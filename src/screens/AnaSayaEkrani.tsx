import { Link } from 'react-router-dom';
import CounterDisplay from '@/components/CounterDisplay';
import ActionButtons from '@/components/ActionButtons';
import { useCounter } from '@/hooks/useCounter';
import type { Theme } from '@/types/counter';

interface AnaSayaEkraniProps {
  theme: Theme;
  onToggleTheme: () => void;
}

export default function AnaSayaEkrani({ theme, onToggleTheme }: AnaSayaEkraniProps) {
  const { value, increment, decrement, reset } = useCounter(0);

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
        <CounterDisplay value={value} />
        <ActionButtons
          onIncrement={increment}
          onDecrement={decrement}
          onReset={reset}
        />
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
