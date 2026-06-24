import { useCallback, useEffect, useRef, useState } from 'react'
import aspireLogo from '/Aspire.png'
import './App.css'
import {
  formatTranslation,
  getInitialLanguage,
  getLanguageOption,
  getSupportedLanguageOptions,
  getTranslations,
  LANGUAGE_STORAGE_KEY,
  type Language,
  translateWeatherSummary,
} from './localization'

interface WeatherForecast {
  date: string
  temperatureC: number
  temperatureF: number
  summary: string
}

export const TEMP_UNIT_STORAGE_KEY = 'weather.temperatureUnit'
export const THEME_STORAGE_KEY = 'weather.theme'

type Theme = 'light' | 'dark'

const GENERIC_FETCH_ERROR = 'weather-load-failed'

const getInitialUseCelsius = () => {
  const storedUnit = window.localStorage.getItem(TEMP_UNIT_STORAGE_KEY)

  if (storedUnit === 'fahrenheit') {
    return false
  }

  if (storedUnit === 'celsius') {
    return true
  }

  return true
}

const getInitialTheme = (): Theme => {
  const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY)

  return storedTheme === 'dark' ? 'dark' : 'light'
}

function App() {
  const [weatherData, setWeatherData] = useState<WeatherForecast[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [useCelsius, setUseCelsius] = useState(getInitialUseCelsius)
  const [theme, setTheme] = useState<Theme>(getInitialTheme)
  const [language, setLanguage] = useState<Language>(getInitialLanguage)
  const [isLanguageMenuOpen, setIsLanguageMenuOpen] = useState(false)
  const languageMenuRef = useRef<HTMLDivElement | null>(null)
  const translations = getTranslations(language)
  const languageOptions = getSupportedLanguageOptions()
  const selectedLanguage = getLanguageOption(language)

  const fetchWeatherForecast = useCallback(async () => {
    setLoading(true)
    setError(null)
    
    try {
      const response = await fetch('/api/weatherforecast')
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      const data: WeatherForecast[] = await response.json()
      setWeatherData(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : GENERIC_FETCH_ERROR)
      console.error('Error fetching weather forecast:', err)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchWeatherForecast()
  }, [fetchWeatherForecast])

  useEffect(() => {
    window.localStorage.setItem(TEMP_UNIT_STORAGE_KEY, useCelsius ? 'celsius' : 'fahrenheit')
  }, [useCelsius])

  useEffect(() => {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme)
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
  }, [theme])

  useEffect(() => {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
    document.documentElement.lang = selectedLanguage.locale
  }, [language, selectedLanguage.locale])

  useEffect(() => {
    if (!isLanguageMenuOpen) {
      return undefined
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (languageMenuRef.current && !languageMenuRef.current.contains(event.target as Node)) {
        setIsLanguageMenuOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsLanguageMenuOpen(false)
      }
    }

    window.addEventListener('pointerdown', handlePointerDown)
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isLanguageMenuOpen])

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString(selectedLanguage.locale, {
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    })
  }

  const setNextLanguage = (nextLanguage: Language) => {
    setLanguage(nextLanguage)
    setIsLanguageMenuOpen(false)
  }

  return (
    <div className="app-container" data-theme={theme}>
      <header className="app-header">
        <div className="app-shell-toolbar">
          <div className="toolbar-group toolbar-group-start">
            <span className="toolbar-label">{translations.controls.theme}</span>
            <fieldset className="toggle-switch theme-switch" aria-label={translations.controls.theme}>
              <legend className="visually-hidden">{translations.controls.theme}</legend>
              <button
                className={`toggle-option ${theme === 'light' ? 'active' : ''}`}
                onClick={() => setTheme('light')}
                aria-pressed={theme === 'light'}
                type="button"
              >
                {translations.controls.light}
              </button>
              <button
                className={`toggle-option ${theme === 'dark' ? 'active' : ''}`}
                onClick={() => setTheme('dark')}
                aria-pressed={theme === 'dark'}
                type="button"
              >
                {translations.controls.dark}
              </button>
            </fieldset>
          </div>

          <div className="toolbar-group toolbar-group-end" ref={languageMenuRef}>
            <span className="toolbar-label">{translations.controls.language}</span>
            <div className="language-flyout">
              <button
                aria-controls="language-menu"
                aria-expanded={isLanguageMenuOpen}
                aria-haspopup="menu"
                aria-label={translations.controls.openLanguageMenu}
                className="language-trigger"
                onClick={() => setIsLanguageMenuOpen((current) => !current)}
                type="button"
              >
                <span className="language-trigger-text">{selectedLanguage.label}</span>
                <svg
                  aria-hidden="true"
                  className={`language-trigger-icon ${isLanguageMenuOpen ? 'open' : ''}`}
                  viewBox="0 0 20 20"
                  focusable="false"
                >
                  <path d="M5.5 7.5 10 12l4.5-4.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
                </svg>
              </button>

              {isLanguageMenuOpen && (
                <div
                  aria-label={translations.controls.chooseLanguage}
                  className="language-menu"
                  id="language-menu"
                  role="menu"
                >
                  {languageOptions.map((option) => (
                    <button
                      aria-checked={language === option.code}
                      className={`language-option ${language === option.code ? 'active' : ''}`}
                      key={option.code}
                      onClick={() => setNextLanguage(option.code)}
                      role="menuitemradio"
                      type="button"
                    >
                      <span>{option.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="app-header-content">
          <a 
            href="https://aspire.dev" 
            target="_blank" 
            rel="noopener noreferrer"
            aria-label={translations.hero.visitAspire}
            className="logo-link"
          >
            <img src={aspireLogo} className="logo" alt="Aspire logo" />
          </a>
          <h1 className="app-title">{translations.hero.title}</h1>
          <p className="app-subtitle">{translations.hero.subtitle}</p>
        </div>
      </header>

      <main className="main-content">
        <section className="weather-section" aria-labelledby="weather-heading">
          <div className="card">
            <div className="section-header">
              <h2 id="weather-heading" className="section-title">{translations.weather.title}</h2>
              <div className="header-actions">
                <fieldset className="toggle-switch" aria-label={translations.controls.temperatureUnit}>
                  <legend className="visually-hidden">{translations.controls.temperatureUnit}</legend>
                  <button 
                    className={`toggle-option ${!useCelsius ? 'active' : ''}`}
                    onClick={() => setUseCelsius(false)}
                    aria-pressed={!useCelsius}
                    type="button"
                  >
                    <span aria-hidden="true">°F</span>
                    <span className="visually-hidden">{translations.controls.fahrenheit}</span>
                  </button>
                  <button 
                    className={`toggle-option ${useCelsius ? 'active' : ''}`}
                    onClick={() => setUseCelsius(true)}
                    aria-pressed={useCelsius}
                    type="button"
                  >
                    <span aria-hidden="true">°C</span>
                    <span className="visually-hidden">{translations.controls.celsius}</span>
                  </button>
                </fieldset>
                <button 
                  className="refresh-button"
                  onClick={fetchWeatherForecast} 
                  disabled={loading}
                  aria-label={loading ? translations.weather.loadingAria : translations.weather.refreshAria}
                  type="button"
                >
                  <svg 
                    className={`refresh-icon ${loading ? 'spinning' : ''}`}
                    width="20" 
                    height="20" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2"/>
                  </svg>
                  <span>{loading ? translations.controls.loading : translations.controls.refresh}</span>
                </button>
              </div>
            </div>
            
            {error && (
              <div className="error-message" role="alert" aria-live="polite">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="12" y1="8" x2="12" y2="12"/>
                  <line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
                <span>{error === GENERIC_FETCH_ERROR ? translations.errors.weatherLoadFailed : error}</span>
              </div>
            )}
            
            {loading && weatherData.length === 0 && (
              <div className="loading-skeleton" role="status" aria-live="polite" aria-label={translations.weather.loadingLabel}>
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="skeleton-row" aria-hidden="true" />
                ))}
                <span className="visually-hidden">{translations.weather.loadingMessage}</span>
              </div>
            )}
            
            {weatherData.length > 0 && (
              <div className="weather-grid">
                {weatherData.map((forecast, index) => (
                  <article
                    key={index}
                    className="weather-card"
                    aria-label={formatTranslation(translations.weather.cardLabel, { date: formatDate(forecast.date) })}
                  >
                    <h3 className="weather-date">
                      <time dateTime={forecast.date}>{formatDate(forecast.date)}</time>
                    </h3>
                    <p className="weather-summary">{translateWeatherSummary(forecast.summary, language)}</p>
                    <div
                      className="weather-temps"
                      aria-label={formatTranslation(translations.weather.temperatureAria, {
                        value: useCelsius ? forecast.temperatureC : forecast.temperatureF,
                        unit: useCelsius
                          ? translations.weather.unitLabel.celsius
                          : translations.weather.unitLabel.fahrenheit,
                      })}
                    >
                      <div className="temp-group">
                        <span className="temp-value" aria-hidden="true">
                          {useCelsius ? forecast.temperatureC : forecast.temperatureF}°
                        </span>
                        <span className="temp-unit" aria-hidden="true">
                          {useCelsius ? translations.weather.unitLabel.celsius : translations.weather.unitLabel.fahrenheit}
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <footer className="app-footer">
        <nav aria-label={translations.footer.navigation}>
          <a href="https://aspire.dev" target="_blank" rel="noopener noreferrer">
            {translations.footer.learnMore}<span className="visually-hidden"> {translations.footer.opensInNewTab}</span>
          </a>
          <a 
            href="https://github.com/dotnet/aspire" 
            target="_blank" 
            rel="noopener noreferrer"
            className="github-link"
            aria-label={translations.footer.viewOnGitHub}
          >
            <img src="/github.svg" alt="" width="24" height="24" aria-hidden="true" />
            <span className="visually-hidden">{translations.footer.github}</span>
          </a>
        </nav>
      </footer>
    </div>
  )
}

export default App
