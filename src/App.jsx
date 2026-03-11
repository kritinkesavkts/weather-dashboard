import React, { useState, useEffect } from 'react';
import { Search, MapPin, Loader2, AlertCircle } from 'lucide-react';
import WeatherCard from './components/WeatherCard';
import ForecastList from './components/ForecastList';
import { fetchWeather, searchLocation } from './services/api';
import './App.css';

function App() {
  const [query, setQuery] = useState('');
  const [locationName, setLocationName] = useState('London');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Default coordinates (London)
  const [coords, setCoords] = useState({ lat: 51.5085, lon: -0.1257 });

  useEffect(() => {
    loadWeatherData(coords.lat, coords.lon);
  }, [coords]);

  const loadWeatherData = async (lat, lon) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchWeather(lat, lon);
      setWeatherData(data);
    } catch (err) {
      setError('Failed to load weather data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    setLoading(true);
    setError(null);
    try {
      const results = await searchLocation(query);
      if (results && results.length > 0) {
        const { latitude, longitude, name, country } = results[0];
        setCoords({ lat: latitude, lon: longitude });
        setLocationName(`${name}${country ? `, ${country}` : ''}`);
        setQuery('');
      } else {
        setError(`Location "${query}" not found.`);
        setLoading(false);
      }
    } catch (err) {
      setError('Search failed. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header animate-enter">
        <h1 className="app-title">
          <MapPin size={32} color="var(--accent-color)" />
          {locationName}
        </h1>
        
        <form className="search-container" onSubmit={handleSearch}>
          <input
            type="text"
            className="search-input"
            placeholder="Search for a city..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit" className="search-button">
            <Search size={20} />
          </button>
        </form>
      </header>

      {loading && !weatherData && (
        <div className="loading-state animate-enter">
          <Loader2 size={48} className="animate-pulse" color="var(--accent-color)" />
          <p>Fetching weather data...</p>
        </div>
      )}

      {error && (
        <div className="error-state animate-enter">
          <AlertCircle size={48} />
          <p>{error}</p>
          <button className="search-button" onClick={() => loadWeatherData(coords.lat, coords.lon)} style={{ marginTop: '1rem' }}>
            Try Again
          </button>
        </div>
      )}

      {!loading && weatherData && (
        <main className="weather-dashboard">
          <WeatherCard current={weatherData.current} timezone={weatherData.timezone} />
          <ForecastList daily={weatherData.daily} />
        </main>
      )}
    </div>
  );
}

export default App;
