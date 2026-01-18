// src/components/ForecastWeather.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './ForecastWeather.css';

const ForecastWeather = ({ city }) => {
  const [forecastData, setForecastData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!city) return;

    const fetchForecast = async () => {
      setLoading(true);
      setError(null);
      try {
       const response = await axios.get(
  `https://api.openweathermap.org/data/2.5/weather`
);

        setForecastData(response.data);
      } catch (err) {
        setError('Failed to fetch forecast data');
      } finally {
        setLoading(false);
      }
    };

    fetchForecast();
  }, [city]);

  if (loading) return <div>Loading forecast...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div className="forecast-weather">
      <h2>Weather Forecast for the Next 5 Days</h2>
      {forecastData.list.map((forecast, index) => (
        <div key={index} className="forecast-item">
          <h3>{new Date(forecast.dt * 1000).toLocaleString()}</h3>
          <p className="temperature">Temperature: {forecast.main.temp}°C</p>
          <p className="weather-description">Weather: {forecast.weather[0].description}</p>
        </div>
      ))}
    </div>
  );
};

export default ForecastWeather;
