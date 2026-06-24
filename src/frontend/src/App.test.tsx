import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('/Aspire.png', () => ({
  default: '/Aspire.png',
}))

import App, { TEMP_UNIT_STORAGE_KEY } from './App'
import { THEME_STORAGE_KEY } from './App'

const weatherResponse = [
  {
    date: '2026-06-23',
    temperatureC: 10,
    temperatureF: 50,
    summary: 'Cool',
  },
]

describe('App temperature unit defaults', () => {
  beforeEach(() => {
    window.localStorage.clear()
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => weatherResponse,
    } as Response)
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('shows Celsius by default for new users', async () => {
    render(<App />)

    expect(await screen.findByText('10°')).toBeInTheDocument()
    expect(screen.queryByText('50°')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: /celsius/i })).toHaveAttribute('aria-pressed', 'true')
  })

  it('respects existing Fahrenheit preference', async () => {
    window.localStorage.setItem(TEMP_UNIT_STORAGE_KEY, 'fahrenheit')

    render(<App />)

    expect(await screen.findByText('50°')).toBeInTheDocument()
    expect(screen.queryByText('10°')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: /fahrenheit/i })).toHaveAttribute('aria-pressed', 'true')
  })

  it('allows switching units and persists selection', async () => {
    const user = userEvent.setup()
    render(<App />)

    expect(await screen.findByText('10°')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /fahrenheit/i }))

    expect(await screen.findByText('50°')).toBeInTheDocument()
    await waitFor(() => {
      expect(window.localStorage.getItem(TEMP_UNIT_STORAGE_KEY)).toBe('fahrenheit')
    })

    await user.click(screen.getByRole('button', { name: /celsius/i }))

    expect(await screen.findByText('10°')).toBeInTheDocument()
    await waitFor(() => {
      expect(window.localStorage.getItem(TEMP_UNIT_STORAGE_KEY)).toBe('celsius')
    })
  })
})

describe('App theme preferences', () => {
  beforeEach(() => {
    window.localStorage.clear()
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => weatherResponse,
    } as Response)
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('uses light mode by default for new users', async () => {
    render(<App />)

    await screen.findByText('10°')

    expect(document.documentElement).toHaveAttribute('data-theme', 'light')
    expect(screen.getByRole('button', { name: 'Light' })).toHaveAttribute('aria-pressed', 'true')
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('light')
  })

  it('restores a saved dark theme preference', async () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, 'dark')

    render(<App />)

    await screen.findByText('10°')

    expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
    expect(screen.getByRole('button', { name: 'Dark' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('updates the theme immediately and persists the selection', async () => {
    const user = userEvent.setup()
    render(<App />)

    await screen.findByText('10°')

    await user.click(screen.getByRole('button', { name: 'Dark' }))

    expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
    expect(screen.getByRole('button', { name: 'Dark' })).toHaveAttribute('aria-pressed', 'true')
    await waitFor(() => {
      expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark')
    })

    await user.click(screen.getByRole('button', { name: 'Light' }))

    expect(document.documentElement).toHaveAttribute('data-theme', 'light')
    expect(screen.getByRole('button', { name: 'Light' })).toHaveAttribute('aria-pressed', 'true')
    await waitFor(() => {
      expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('light')
    })
  })
})
