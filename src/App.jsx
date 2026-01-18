// src/App.jsx
import React, { Suspense, useState } from 'react';

// Lazy load the components
const CurrentWeather = React.lazy(() => import('./components/CurrentWeather'));
const ForecastWeather = React.lazy(() => import('./components/ForecastWeather'));

const App = () => {
  const [city, setCity] = useState('London');

  return (
    <div className="App">
      <h1>Weather App</h1>
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city"
      />

      {/* Lazy-loaded current weather */}
      <Suspense fallback={<div>Loading current weather...</div>}>
        <CurrentWeather city={city} />
      </Suspense>

      {/* Lazy-loaded forecast */}
      <Suspense fallback={<div>Loading forecast...</div>}>
        <ForecastWeather city={city} />
      </Suspense>
    </div>
  );
};

export default App;
