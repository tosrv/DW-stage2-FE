import { useEffect, useState } from "react";
import { useDebounce } from "../hooks/debounce";
import { fetchWeather } from "../api/weather";

export function WeatherApp() {
  const [city, setCity] = useState("");

  const [weather, setWeather] = useState<{
    city: string;
    temperature: number;
  } | null>(null);

  const [loading, setLoading] = useState(false);

  const debounceCity = useDebounce(city, 500);

  useEffect(() => {
    if (debounceCity) {
      setLoading(true);
      fetchWeather(debounceCity)
        .then((data) => setWeather(data))
        .finally(() => setLoading(false));
    }
  }, [debounceCity]);

  return (
    <>
      <h1>Weather</h1>
      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      {loading && <p>Loading...</p>}

      {weather && !loading && (
        <>
          <h2>{weather.city}</h2>
          <h2>{weather.temperature}°C</h2>
        </>
      )}
    </>
  );
}
