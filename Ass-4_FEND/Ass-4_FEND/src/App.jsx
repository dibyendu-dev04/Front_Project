import { useEffect, useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import Loading from "./components/Loading";
import "./App.css";

function App() {
  const [city, setCity] = useState("Kolkata");
  const [searchCity, setSearchCity] = useState("Kolkata");

  const [weather, setWeather] = useState(null);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

  const fetchWeather = async () => {
    if (!API_KEY) {
      setError(
        "API key is missing. Please add VITE_WEATHER_API_KEY to your .env file."
      );
      return;
    }

    try {
      setLoading(true);
      setError("");
      setWeather(null);

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${searchCity}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        throw new Error(
          "City not found. Please enter a valid city name."
        );
      }

      const data = await response.json();

      setWeather(data);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  const handleSearch = () => {
    setSearchCity(city);
  };

  useEffect(() => {
    if (searchCity) {
      fetchWeather();
    }
  }, [searchCity]);

  return (
    <div className="app">

      <header className="header">
        <h1>Weather Dashboard</h1>
        <p>Check current weather information by city</p>
      </header>

      <main className="container">

        <SearchBar
          city={city}
          setCity={setCity}
          onSearch={handleSearch}
        />

        {loading && <Loading />}

        {error && (
          <div className="error">
            <h3>Error</h3>
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && weather && (
          <WeatherCard weather={weather} />
        )}

      </main>

    </div>
  );
}

export default App;