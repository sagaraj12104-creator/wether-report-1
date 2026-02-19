import React, { useState } from 'react';
import Modal from './Modal';

const WeatherCard = ({ weatherData }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const formatTime = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <>
      <div
        className="weather-card clickable-card"
        onClick={() => setIsModalOpen(true)}
        title="Click for details"
      >
        <h2>{weatherData.name}, {weatherData.sys.country}</h2>
        <div className="weather-info">
          <img
            src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
            alt={weatherData.weather[0].description}
            className="weather-icon"
          />
          <div className="temp-container">
            <p className="temperature">{Math.round(weatherData.main.temp)}°C</p>
            <p className="description">{weatherData.weather[0].description}</p>
          </div>
        </div>
        <div className="details">
          <div className="detail-item">
            <span>Humidity</span>
            <span>{weatherData.main.humidity}%</span>
          </div>
          <div className="detail-item">
            <span>Wind Speed</span>
            <span>{weatherData.wind.speed} m/s</span>
          </div>
        </div>
        <p className="click-hint">(Click for detailed weather)</p>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={`Weather Details: ${weatherData.name}`}
      >
        <div className="weather-details-grid">
          <div className="detail-row">
            <span className="label">Feels Like:</span>
            <span className="value">{Math.round(weatherData.main.feels_like)}°C</span>
          </div>
          <div className="detail-row">
            <span className="label">Min Temp:</span>
            <span className="value">{Math.round(weatherData.main.temp_min)}°C</span>
          </div>
          <div className="detail-row">
            <span className="label">Max Temp:</span>
            <span className="value">{Math.round(weatherData.main.temp_max)}°C</span>
          </div>
          <div className="detail-row">
            <span className="label">Pressure:</span>
            <span className="value">{weatherData.main.pressure} hPa</span>
          </div>
          <div className="detail-row">
            <span className="label">Visibility:</span>
            <span className="value">{weatherData.visibility / 1000} km</span>
          </div>
          <div className="detail-row">
            <span className="label">Sunrise:</span>
            <span className="value">{formatTime(weatherData.sys.sunrise)}</span>
          </div>
          <div className="detail-row">
            <span className="label">Sunset:</span>
            <span className="value">{formatTime(weatherData.sys.sunset)}</span>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default WeatherCard;
