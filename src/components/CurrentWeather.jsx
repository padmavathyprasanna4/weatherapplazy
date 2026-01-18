// src/components/CurrentWeather.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './CurrentWeather.css';

const CurrentWeather = ({ city }) => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!city) return;

    const fetchWeather = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(
  `https://api.openweathermap.org/data/2.5/weather`
);

        setWeatherData(response.data);
      } catch (err) {
        setError('Failed to fetch weather data');
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [city]);

  if (loading) return <div>Loading current weather...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div className="current-weather">
      <h2>Current Weather in {weatherData.name}</h2>
      <p className="temperature">Temperature: {weatherData.main.temp}°C</p>
      <p className="weather-description">Weather: {weatherData.weather[0].description}</p>
      <p>Humidity: {weatherData.main.humidity}%</p>
      <p>Wind Speed: {weatherData.wind.speed} m/s</p>
    </div>
  );
};

export default CurrentWeather;
