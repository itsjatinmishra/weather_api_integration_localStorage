export default function Favorites({ onCityClick }) {
  const favorites = JSON.parse(localStorage.getItem("favorites") || "[]");

  return (
    <>
      <h3>Favorites</h3>

      {favorites.map((city, index) => (
        <button key={index} onClick={() => onCityClick(city)}>
          ⭐ {city}
        </button>
      ))}
    </>
  );
}
