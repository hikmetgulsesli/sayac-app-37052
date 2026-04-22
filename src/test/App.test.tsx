import { render, screen, fireEvent } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import App from '../App'
import { storage } from '../utils/storage'

// Mock storage
vi.mock('../utils/storage', () => ({
  storage: {
    getItem: vi.fn(),
    setItem: vi.fn(),
  },
  STORAGE_KEYS: {
    COUNTER_STATE: 'sayac-counter-state',
    THEME: 'sayac-theme',
  },
}))

describe('App', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    ;(storage.getItem as ReturnType<typeof vi.fn>).mockReturnValue(null)
  })

  it('renders counter page by default', () => {
    render(
      <BrowserRouter>
        <App />
      </BrowserRouter>
    )
    expect(screen.getByText('Sayac-app-37052')).toBeInTheDocument()
    expect(screen.getByText('0')).toBeInTheDocument()
  })

  it('increments counter when add button is clicked', () => {
    render(
      <BrowserRouter>
        <App />
      </BrowserRouter>
    )
    const incrementButton = screen.getByLabelText('Arttır')
    fireEvent.click(incrementButton)
    expect(screen.getByText('1')).toBeInTheDocument()
  })

  it('decrements counter when remove button is clicked', () => {
    render(
      <BrowserRouter>
        <App />
      </BrowserRouter>
    )
    const incrementButton = screen.getByLabelText('Arttır')
    fireEvent.click(incrementButton)
    fireEvent.click(incrementButton)
    
    const decrementButton = screen.getByLabelText('Azalt')
    fireEvent.click(decrementButton)
    expect(screen.getByText('1')).toBeInTheDocument()
  })

  it('resets counter when reset button is clicked', () => {
    render(
      <BrowserRouter>
        <App />
      </BrowserRouter>
    )
    const incrementButton = screen.getByLabelText('Arttır')
    fireEvent.click(incrementButton)
    fireEvent.click(incrementButton)
    
    const resetButton = screen.getByLabelText('Sıfırla')
    fireEvent.click(resetButton)
    expect(screen.getByText('0')).toBeInTheDocument()
  })

  it('toggles theme when dark mode button is clicked', () => {
    render(
      <BrowserRouter>
        <App />
      </BrowserRouter>
    )
    const themeButton = screen.getByLabelText('Karanlık temaya geç')
    fireEvent.click(themeButton)
    expect(document.documentElement.classList.contains('dark')).toBe(true)
  })
})
