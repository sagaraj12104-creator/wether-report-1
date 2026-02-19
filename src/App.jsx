import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'
import WeatherCard from './components/WeatherCard'
import ForecastCard from './components/ForecastCard'
import AirQuality from './components/AirQuality'
import Clock from './components/Clock'
import MapCard from './components/MapCard'

function App() {
  const [city, setCity] = useState('')
  const [weatherData, setWeatherData] = useState(null)
  const [forecastData, setForecastData] = useState(null)
  const [aqiData, setAqiData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const API_KEY = '6274eb064b7e047d8222c70687bb5a3a'

  const fetchWeather = async () => {
    if (!city) return;

    setLoading(true)
    setError(null)
    setWeatherData(null)
    setForecastData(null)
    setAqiData(null)

    try {
      const weatherRes = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      )
      setWeatherData(weatherRes.data)

      const { lat, lon } = weatherRes.data.coord;

      const forecastRes = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
      )
      setForecastData(forecastRes.data)

      const aqiRes = await axios.get(
        `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`
      )
      setAqiData(aqiRes.data)

    } catch (err) {
      console.error(err)
      if (err.response && err.response.status === 404) {
        setError('City not found. Please check the spelling.')
      } else if (err.response && err.response.status === 401) {
        setError('Invalid API Key. Please check your API key.')
      } else {
        setError('An error occurred. Please try again later.')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      fetchWeather()
    }
  }

  return (
    <div className="app-container">
      <div className="header-container">
        <h1 className="app-title">Weather Forecast</h1>
        <Clock />
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button onClick={fetchWeather}>Search</button>
      </div>

      {loading && <p className="loading">Loading...</p>}
      {error && <p className="error">{error}</p>}

      {weatherData && (
        <div className="content-grid">
          <div className="main-weather-section">
            <WeatherCard weatherData={weatherData} />
            {aqiData && <AirQuality aqiData={aqiData} />}
            <MapCard lat={weatherData.coord.lat} lon={weatherData.coord.lon} />
          </div>
          {forecastData && <ForecastCard forecastData={forecastData} />}
        </div>
      )}
    </div>
  )
}

export default App
