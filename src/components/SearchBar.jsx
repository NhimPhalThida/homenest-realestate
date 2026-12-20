import { Search } from "lucide-react";

export default function SearchBar({ filters, setFilters, onSearch }) {
  function update(key, value) {
    setFilters((old) => ({ ...old, [key]: value }));
  }
  return (
    <form
      className="search-panel"
      onSubmit={(e) => {
        e.preventDefault();
        onSearch();
      }}
    >
      <div className="flex gap-2 mb-5">
        {["Buy", "Rent"].map((mode) => (
          <button
            type="button"
            key={mode}
            className={filters.mode === mode ? "primary" : "secondary"}
            onClick={() => setFilters((old) => ({ ...old, mode, budget: "" }))}
          >
            {mode}
          </button>
        ))}
      </div>
      <div className="search-fields">
        <label>
          Location
          <select
            value={filters.location}
            onChange={(e) => update("location", e.target.value)}
          >
            <option value="">All locations</option>
            {["Sen Sok", "BKK1", "Chroy Changvar", "Toul Kork"].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <label>
          Property type
          <select
            value={filters.type}
            onChange={(e) => update("type", e.target.value)}
          >
            <option value="">All types</option>
            {["Villa", "Apartment", "House"].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <label>
          Maximum price
          <select
            value={filters.budget}
            onChange={(e) => update("budget", e.target.value)}
          >
            <option value="">Any price</option>
            {(filters.mode === "Buy"
              ? [200000, 300000, 400000]
              : [1000, 1500, 2000]
            ).map((x) => (
              <option key={x} value={x}>
                ${x.toLocaleString()}
              </option>
            ))}
          </select>
        </label>
        <button className="primary">
          <Search size={17} /> Search
        </button>
      </div>
    </form>
  );
}
