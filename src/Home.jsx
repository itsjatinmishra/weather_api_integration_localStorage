import { useEffect, useState } from "react";
import axios from "axios";
import SearchBar from "./SearchBar";
import WeatherCard from "./WeatherCard";
import Favorites from "./Favorites";
import HistoryComponent from "./HistoryComponent";

const API_KEY = "96fb6dedca034748b29161355260701";

function Home() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [history, setHistory] = useState([]);

  const fetchWeather = async (cityName) => {
    try {
      const res = await axios.get(
        `https://api.weatherapi.com/v1/forecast.json`,
        {
          params: {
            key: API_KEY,
            q: cityName,
            days: 7,
          },
        }
      );

      setWeather(res.data);
      saveSearchHistory(cityName);
    } catch (error) {
      alert("City not found");
    }
  };

  const saveSearchHistory = (city) => {
    const history = JSON.parse(localStorage.getItem("history") || "[]");
    if (!history.includes(city)) {
      localStorage.setItem("history", JSON.stringify([...history, city]));
    }
  };

  return (
    <>
      <SearchBar city={city} setCity={setCity} onSearch={fetchWeather} />

      {weather && <WeatherCard weather={weather} />}

      <HistoryComponent onCityClick={fetchWeather} />

      <Favorites onCityClick={fetchWeather} />
    </>
  );
}

export default Home;
