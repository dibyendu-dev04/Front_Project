function SearchBar({ city, setCity, onSearch }) {
  const handleSubmit = (e) => {
    e.preventDefault();

    if (city.trim() !== "") {
      onSearch();
    }
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city name..."
      />

      <button type="submit">
        Search
      </button>
    </form>
  );
}

export default SearchBar;