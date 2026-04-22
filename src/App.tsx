import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import CounterPage from './screens/AnaSayaEkrani';
import HistoryPage from './screens/BosGecmisDurumu';
import SettingsPage from './screens/KaranlikTemaGorunumu';
import { storage, STORAGE_KEYS } from './utils/storage';
import type { CounterState, Theme } from './types/counter';

const initialState: CounterState = {
  value: 0,
  history: [],
  theme: 'light',
};

function App() {
  const [state, setState] = useState<CounterState>(() => {
    const saved = storage.getItem<CounterState>(STORAGE_KEYS.COUNTER_STATE);
    return saved || initialState;
  });

  const [theme, setTheme] = useState<Theme>(() => {
    const saved = storage.getItem<Theme>(STORAGE_KEYS.THEME);
    return saved || 'light';
  });

  useEffect(() => {
    storage.setItem(STORAGE_KEYS.COUNTER_STATE, state);
  }, [state]);

  useEffect(() => {
    storage.setItem(STORAGE_KEYS.THEME, theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const increment = () => {
    setState(prev => ({
      ...prev,
      value: prev.value + 1,
      history: [
        ...prev.history,
        {
          id: `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
          action: 'increment',
          previousValue: prev.value,
          currentValue: prev.value + 1,
          timestamp: Date.now(),
        },
      ],
    }));
  };

  const decrement = () => {
    setState(prev => ({
      ...prev,
      value: prev.value - 1,
      history: [
        ...prev.history,
        {
          id: `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
          action: 'decrement',
          previousValue: prev.value,
          currentValue: prev.value - 1,
          timestamp: Date.now(),
        },
      ],
    }));
  };

  const reset = () => {
    setState(prev => ({
      ...prev,
      value: 0,
      history: [
        ...prev.history,
        {
          id: `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
          action: 'reset',
          previousValue: prev.value,
          currentValue: 0,
          timestamp: Date.now(),
        },
      ],
    }));
  };

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const clearHistory = () => {
    setState(prev => ({
      ...prev,
      history: [],
    }));
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${theme === 'dark' ? 'dark bg-[#040e1f]' : 'bg-[#f4f6ff]'}`}>
      <Routes>
        <Route
          path="/"
          element={
            <CounterPage
              value={state.value}
              theme={theme}
              history={state.history}
              onIncrement={increment}
              onDecrement={decrement}
              onReset={reset}
              onToggleTheme={toggleTheme}
            />
          }
        />
        <Route
          path="/history"
          element={
            <HistoryPage
              history={state.history}
              theme={theme}
              onToggleTheme={toggleTheme}
            />
          }
        />
        <Route
          path="/settings"
          element={
            <SettingsPage
              theme={theme}
              onToggleTheme={toggleTheme}
              onClearHistory={clearHistory}
              historyCount={state.history.length}
            />
          }
        />
      </Routes>
    </div>
  );
}

export default App;
