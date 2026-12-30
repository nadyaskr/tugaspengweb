export default function FoodSearch({ query, onQueryChange }) {
  return (
    <div className="search-box">
      <input
        type="text"
        placeholder="Cari nama makanan... (contoh: Nasi Ayam Bakar)"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
      />
      {query && (
        <button type="button" onClick={() => onQueryChange("")}>
          Reset
        </button>
      )}
    </div>
  );
}