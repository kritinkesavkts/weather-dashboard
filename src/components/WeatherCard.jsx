import React from 'react';
import { 
  Cloud, Sun, CloudRain, CloudSnow, CloudLightning, 
  Wind, Droplets, Thermometer, CloudDrizzle, CloudFog 
} from 'lucide-react';
import './WeatherCard.css';
import { getWeatherDescription } from '../services/api';

const getWeatherIcon = (code) => {
  if (code === 0 || code === 1) return <Sun className="w-icon animate-pulse" color="#fbbf24" />;
  if (code === 2 || code === 3) return <Cloud className="w-icon" color="#94a3b8" />;
  if (code >= 45 && code <= 48) return <CloudFog className="w-icon" color="#cbd5e1" />;
  if ((code >= 51 && code <= 55) || (code >= 80 && code <= 82)) return <CloudDrizzle className="w-icon pulse" color="#38bdf8" />;
  if (code >= 61 && code <= 65) return <CloudRain className="w-icon pulse" color="#3b82f6" />;
  if (code >= 71 && code <= 77) return <CloudSnow className="w-icon" color="#e2e8f0" />;
  if (code >= 95) return <CloudLightning className="w-icon" color="#f59e0b" />;
  return <Cloud className="w-icon" />;
};

export default function WeatherCard({ current, timezone }) {
  if (!current) return null;

  const desc = getWeatherDescription(current.weather_code);
  
  return (
    <div className="weather-card glass-panel animate-enter">
      <div className="wc-header">
        <h2 className="location-title">Current Weather</h2>
        <span className="timezone">{timezone}</span>
      </div>
      
      <div className="wc-main">
        <div className="icon-container">
          {getWeatherIcon(current.weather_code)}
        </div>
        <div className="temp-container">
          <div className="temperature">
            {Math.round(current.temperature_2m)}°
          </div>
          <div className="description">{desc}</div>
        </div>
      </div>
      
      <div className="wc-details">
        <div className="detail-item">
          <Thermometer className="detail-icon" />
          <div className="detail-info">
            <span className="detail-label">Feels Like</span>
            <span className="detail-val">{Math.round(current.apparent_temperature)}°</span>
          </div>
        </div>
        <div className="detail-item">
          <Droplets className="detail-icon" />
          <div className="detail-info">
            <span className="detail-label">Humidity</span>
            <span className="detail-val">{current.relative_humidity_2m}%</span>
          </div>
        </div>
        <div className="detail-item">
          <Wind className="detail-icon" />
          <div className="detail-info">
            <span className="detail-label">Wind</span>
            <span className="detail-val">{Math.round(current.wind_speed_10m)} km/h</span>
          </div>
        </div>
      </div>
    </div>
  );
}
