import React from 'react';

const ForecastCard = ({ forecastData }) => {
    if (!forecastData) return null;

    // Filter to get one forecast per day (e.g., around 12:00 PM)
    const dailyForecast = forecastData.list.filter(item => item.dt_txt.includes("12:00:00"));

    return (
        <div className="forecast-container">
            <h3>5-Day Forecast</h3>
            <div className="forecast-grid">
                {dailyForecast.map((day) => (
                    <div key={day.dt} className="forecast-item">
                        <p className="day-name">{new Date(day.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' })}</p>
                        <img
                            src={`https://openweathermap.org/img/wn/${day.weather[0].icon}.png`}
                            alt={day.weather[0].description}
                            className="forecast-icon"
                        />
                        <p className="forecast-temp">{Math.round(day.main.temp)}°C</p>
                        <p className="forecast-desc">{day.weather[0].description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ForecastCard;
