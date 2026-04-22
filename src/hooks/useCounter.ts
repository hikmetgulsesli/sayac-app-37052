import { useState, useCallback } from 'react';
import type { CounterHistoryItem } from '@/types/counter';
import { generateId } from '@/utils/design-tokens';

interface UseCounterReturn {
  value: number;
  history: CounterHistoryItem[];
  increment: () => void;
  decrement: () => void;
  reset: () => void;
}

export function useCounter(initialValue: number = 0): UseCounterReturn {
  const [value, setValue] = useState(initialValue);
  const [history, setHistory] = useState<CounterHistoryItem[]>([]);

  const addToHistory = useCallback((action: 'increment' | 'decrement' | 'reset', previousValue: number, currentValue: number) => {
    const newItem: CounterHistoryItem = {
      id: generateId(),
      action,
      previousValue,
      currentValue,
      timestamp: Date.now(),
    };
    setHistory(prev => [...prev, newItem]);
  }, []);

  const increment = useCallback(() => {
    setValue(prev => {
      const newValue = prev + 1;
      addToHistory('increment', prev, newValue);
      return newValue;
    });
  }, [addToHistory]);

  const decrement = useCallback(() => {
    setValue(prev => {
      const newValue = prev - 1;
      addToHistory('decrement', prev, newValue);
      return newValue;
    });
  }, [addToHistory]);

  const reset = useCallback(() => {
    setValue(prev => {
      addToHistory('reset', prev, 0);
      return 0;
    });
  }, [addToHistory]);

  return {
    value,
    history,
    increment,
    decrement,
    reset,
  };
}
