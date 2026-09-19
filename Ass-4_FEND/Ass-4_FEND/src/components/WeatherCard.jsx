function WeatherCard({ weather }) {
  const sunrise = new Date(
    weather.sys.sunrise * 1000
  ).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });

  const sunset = new Date(
    weather.sys.sunset * 1000
  ).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });

  return (
    <div className="weather-card">

      <div className="weather-main">

        <h2>
          {weather.name}, {weather.sys.country}
        </h2>

        <img
          src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
          alt={weather.weather[0].description}
        />

        <h1>
          {Math.round(weather.main.temp)}°C
        </h1>

        <p className="description">
          {weather.weather[0].description}
        </p>

      </div>

      <div className="weather-info">

        <div className="info-box">
          <span>💧</span>
          <h3>Humidity</h3>
          <p>{weather.main.humidity}%</p>
        </div>

        <div className="info-box">
          <span>💨</span>
          <h3>Wind Speed</h3>
          <p>{weather.wind.speed} m/s</p>
        </div>

        <div className="info-box">
          <span>🌅</span>
          <h3>Sunrise</h3>
          <p>{sunrise}</p>
        </div>

        <div className="info-box">
          <span>🌇</span>
          <h3>Sunset</h3>
          <p>{sunset}</p>
        </div>

      </div>

    </div>
  );
}

export default WeatherCard;