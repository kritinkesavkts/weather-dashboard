import React from 'react';
import { 
  Cloud, Sun, CloudRain, CloudSnow, CloudLightning, 
  CloudDrizzle, CloudFog 
} from 'lucide-react';
import './ForecastList.css';

const getSmallIcon = (code) => {
  if (code === 0 || code === 1) return <Sun size={24} color="#fbbf24" />;
  if (code === 2 || code === 3) return <Cloud size={24} color="#94a3b8" />;
  if (code >= 45 && code <= 48) return <CloudFog size={24} color="#cbd5e1" />;
  if ((code >= 51 && code <= 55) || (code >= 80 && code <= 82)) return <CloudDrizzle size={24} color="#38bdf8" />;
  if (code >= 61 && code <= 65) return <CloudRain size={24} color="#3b82f6" />;
  if (code >= 71 && code <= 77) return <CloudSnow size={24} color="#e2e8f0" />;
  if (code >= 95) return <CloudLightning size={24} color="#f59e0b" />;
  return <Cloud size={24} />;
};

export default function ForecastList({ daily }) {
  if (!daily || !daily.time) return null;

  // Skip the first day (today) and take the next 5 days
  const forecastDays = daily.time.slice(1, 6).map((time, index) => {
    const rawDate = new Date(time);
    
    // Formatting date safely without getDay timezone issues simply using weekday string
    const dateStr = rawDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    
    return {
      date: dateStr,
      maxTemp: Math.round(daily.temperature_2m_max[index + 1]),
      minTemp: Math.round(daily.temperature_2m_min[index + 1]),
      weatherCode: daily.weather_code[index + 1],
      uv: daily.uv_index_max[index + 1]
    };
  });

  return (
    <div className="forecast-container glass-panel animate-enter" style={{ animationDelay: '0.1s' }}>
      <h3 className="forecast-title">5-Day Forecast</h3>
      
      <div className="forecast-list">
        {forecastDays.map((day, i) => (
          <div key={i} className="forecast-item" style={{ animationDelay: `${0.2 + i * 0.1}s` }}>
            <div className="f-date">{day.date}</div>
            <div className="f-icon">
              {getSmallIcon(day.weatherCode)}
            </div>
            <div className="f-temps">
              <span className="t-max">{day.maxTemp}°</span>
              <span className="t-min">{day.minTemp}°</span>
            </div>
            <div className="f-uv">
              <span className="uv-label">UV</span> {Math.round(day.uv)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
