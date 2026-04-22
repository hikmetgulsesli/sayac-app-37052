import type { Theme } from '@/types/counter';

interface ThemeToggleProps {
  theme: Theme;
  onToggle: () => void;
}

export default function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  return (
    <button
      onClick={onToggle}
      className="text-indigo-600 dark:text-indigo-400 scale-95 active:scale-90 duration-200 hover:bg-indigo-100/50 dark:hover:bg-indigo-900/30 transition-colors rounded-full p-2 flex items-center justify-center"
      aria-label={theme === 'light' ? 'Karanlık temaya geç' : 'Açık temaya geç'}
    >
      <span className="material-symbols-outlined">
        {theme === 'light' ? 'light_mode' : 'dark_mode'}
      </span>
    </button>
  );
}
