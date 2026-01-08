function SearchBar({ city, setCity, onSearch }) {
  return (
    <>
      <div>
        <input
          type="text"
          placeholder="Search city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button className="btn btn-warning" onClick={() => onSearch(city)}>
          Search City
        </button>
      </div>
    </>
  );
}
export default SearchBar;
