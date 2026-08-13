import { useState } from 'react'
import './WeatherApp.css'

// The API key comes from the .env file (never hardcoded here).
// Vite exposes any variable starting with VITE_ via import.meta.env.
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather'

function WeatherApp() {
  // What the user is typing in the search box
  const [city, setCity] = useState('')

  // The fetched weather data (null until a successful search)
  const [weatherData, setWeatherData] = useState(null)

  // Tracks whether a request is currently in progress
  const [isLoading, setIsLoading] = useState(false)

  // Holds an error message, if any (empty string = no error)
  const [errorMessage, setErrorMessage] = useState('')

  // Tracks whether the user has searched at least once,
  // so we know whether to show the "initial state" message.
  const [hasSearched, setHasSearched] = useState(false)

  const handleSearch = async (e) => {
    e.preventDefault()

    const trimmedCity = city.trim()
    if (trimmedCity === '') return // ignore empty searches

    setIsLoading(true)
    setErrorMessage('')
    setHasSearched(true)

    try {
      // "units=metric" gives temperature in Celsius
      const response = await fetch(
        `${BASE_URL}?q=${encodeURIComponent(trimmedCity)}&appid=${API_KEY}&units=metric`
      )

      if (!response.ok) {
        // OpenWeatherMap returns 404 for a city it can't find
        throw new Error(
          response.status === 404
            ? 'City not found. Please check the spelling and try again.'
            : 'Something went wrong while fetching the weather.'
        )
      }

      const data = await response.json()
      setWeatherData(data)
    } catch (error) {
      setWeatherData(null)
      setErrorMessage(error.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="weather-app">
      <h2>Weather App</h2>
      <p className="weather-subtitle">Live weather, powered by OpenWeatherMap</p>

      <form className="search-form" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Enter a city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {/* Initial state: shown before the user has searched at all */}
      {!hasSearched && (
        <p className="state-message">🌍 Search for a city to see the weather.</p>
      )}

      {/* Loading state */}
      {isLoading && <p className="state-message">Loading weather data...</p>}

      {/* Error state */}
      {!isLoading && errorMessage && (
        <p className="state-message error-message">⚠️ {errorMessage}</p>
      )}

      {/* Success state: weather card */}
      {!isLoading && !errorMessage && weatherData && (
        <div className="weather-card">
          <h3>
            {weatherData.name}, {weatherData.sys.country}
          </h3>

          <img
            className="weather-icon"
            src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
            alt={weatherData.weather[0].description}
          />

          <p className="temperature">{Math.round(weatherData.main.temp)}°C</p>
          <p className="condition">{weatherData.weather[0].description}</p>

          <div className="weather-details">
            <div className="detail-item">
              <span className="detail-label">Humidity</span>
              <span className="detail-value">{weatherData.main.humidity}%</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Wind Speed</span>
              <span className="detail-value">{weatherData.wind.speed} m/s</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default WeatherApp