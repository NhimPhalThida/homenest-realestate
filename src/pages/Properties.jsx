import { useState } from "react";
import SearchBar from "../components/SearchBar";
import PropertyCard from "../components/PropertyCard";
import { properties, defaultFilters } from "../data/properties";

export default function Properties({
  filters,
  setFilters,
  favorites,
  toggleFavorite,
}) {
  const [applied, setApplied] = useState(filters);
  const [sort, setSort] = useState("default");
  const results = properties.filter(
    (p) =>
      p.mode === applied.mode &&
      (!applied.location || p.location === applied.location) &&
      (!applied.type || p.type === applied.type) &&
      (!applied.budget || p.price <= Number(applied.budget))
  );
  if (sort !== "default")
    results.sort((a, b) =>
      sort === "low" ? a.price - b.price : b.price - a.price
    );
  return (
    <section className="shell section">
      <p className="eyebrow">Discover your next home</p>
      <h2>Explore properties</h2>
      <p className="muted mt-3 mb-7">Find a space that suits your lifestyle.</p>
      <SearchBar
        filters={filters}
        setFilters={setFilters}
        onSearch={() => setApplied({ ...filters })}
      />
      <div className="results-bar">
        <span>{results.length} properties found</span>
        <div className="flex flex-wrap gap-2">
          <select
            aria-label="Sort properties"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="default">Recommended</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
          <button
            className="secondary"
            onClick={() => {
              setFilters({ ...defaultFilters });
              setApplied({ ...defaultFilters });
              setSort("default");
            }}
          >
            Reset filters
          </button>
        </div>
      </div>
      <div className="property-grid">
        {results.map((p) => (
          <PropertyCard
            key={p.id}
            property={p}
            saved={favorites.includes(p.id)}
            toggleFavorite={toggleFavorite}
          />
        ))}
      </div>
      {!results.length && (
        <p className="empty">No matching properties. Try different filters.</p>
      )}
    </section>
  );
}
