import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createTranslationCatalog, ENGLISH_TRANSLATIONS, LANGUAGE_STORAGE_KEY } from './localization'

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

describe('App language preferences', () => {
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

  it('uses English by default and exposes the supported languages in the flyout', async () => {
    const user = userEvent.setup()
    render(<App />)

    expect(await screen.findByRole('heading', { name: 'Weather Forecast' })).toBeInTheDocument()
    expect(screen.getByText('Cool')).toBeInTheDocument()
    expect(window.localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe('en')

    await user.click(screen.getByRole('button', { name: 'Open language menu' }))

    expect(screen.getByRole('menu', { name: 'Choose language' })).toBeInTheDocument()
    expect(screen.getByRole('menuitemradio', { name: 'English' })).toHaveAttribute('aria-checked', 'true')
    expect(screen.getByRole('menuitemradio', { name: 'Dansk' })).toBeInTheDocument()
    expect(screen.getByRole('menuitemradio', { name: 'Norsk' })).toBeInTheDocument()
    expect(screen.getByRole('menuitemradio', { name: 'Suomi' })).toBeInTheDocument()
    expect(screen.getByRole('menuitemradio', { name: 'Svenska' })).toBeInTheDocument()
  })

  it('restores a saved language preference on load', async () => {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, 'da')

    render(<App />)

    expect(await screen.findByRole('heading', { name: 'Vejrudsigt' })).toBeInTheDocument()
    expect(screen.getByText('Svalt')).toBeInTheDocument()
    expect(document.documentElement.lang).toBe('da-DK')
  })

  it('updates UI text immediately and persists the selected language', async () => {
    const user = userEvent.setup()
    render(<App />)

    await screen.findByRole('heading', { name: 'Weather Forecast' })

    await user.click(screen.getByRole('button', { name: 'Open language menu' }))
    await user.click(screen.getByRole('menuitemradio', { name: 'Svenska' }))

    expect(await screen.findByRole('heading', { name: 'Vaderprognos' })).toBeInTheDocument()
    expect(screen.getByText('Svalt')).toBeInTheDocument()
    await waitFor(() => {
      expect(window.localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe('sv')
    })
  })
})

describe('localization fallback behavior', () => {
  it('falls back to English when a translation override is missing', () => {
    const catalog = createTranslationCatalog(ENGLISH_TRANSLATIONS, {
      controls: {
        language: 'Sprak',
      },
      weather: {
        summaries: {
          cool: 'Svalt',
        },
      },
    })

    expect(catalog.controls.language).toBe('Sprak')
    expect(catalog.hero.title).toBe('Aspire Starter')
    expect(catalog.weather.summaries.cool).toBe('Svalt')
    expect(catalog.weather.summaries.scorching).toBe('Scorching')
  })
})
