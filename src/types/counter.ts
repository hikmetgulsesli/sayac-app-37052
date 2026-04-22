export interface CounterState {
  value: number;
  history: CounterHistoryItem[];
  theme: 'light' | 'dark';
}

export interface CounterHistoryItem {
  id: string;
  action: 'increment' | 'decrement' | 'reset';
  previousValue: number;
  currentValue: number;
  timestamp: number;
}

export type Theme = 'light' | 'dark';

export interface StorageAdapter {
  getItem<T>(key: string): T | null;
  setItem<T>(key: string, value: T): void;
  removeItem(key: string): void;
}
