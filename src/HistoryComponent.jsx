import { useEffect, useState } from "react";

export default function HistoryComponent({ onCityClick }) {
  const [history] = useState(
    JSON.parse(localStorage.getItem("history") || "[]")
  );

  const [favoriteState, setFavoriteState] = useState(
    JSON.parse(localStorage.getItem("favorites") || "[]")
  );

  const addFavorite = (city) => {
    if (!favoriteState.includes(city)) {
      setFavoriteState([...favoriteState, city]);
    }
  };

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favoriteState));
  }, [favoriteState]);

  return (
    <>
      <h3>Search History</h3>

      {history.length === 0 && <p>No search history</p>}

      {history.map((city, index) => (
        <div key={index}>
          <button onClick={() => onCityClick(city)}>{city}</button>

          <button onClick={() => addFavorite(city)}>⭐</button>
        </div>
      ))}
    </>
  );
}
