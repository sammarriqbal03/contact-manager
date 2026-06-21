export default function SearchBar({ value, onChange }) {
  return (
    <div className="search">
      <span className="search-icon">🔍</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by name, email or phone..."
      />
    </div>
  );
}
