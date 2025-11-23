export default function SearchBar({ onSearch }) {
  return (
    <input
      className="search-input"
      placeholder="Search posts..."
      onChange={(e) => onSearch(e.target.value)}
    />
  );
}
