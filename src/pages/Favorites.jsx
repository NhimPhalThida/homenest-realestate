import { Link } from "react-router-dom";
import PropertyCard from "../components/PropertyCard";
import { properties } from "../data/properties";
export default function Favorites({ favorites, toggleFavorite }) {
  const saved = properties.filter((p) => favorites.includes(p.id));
  return (
    <section className="shell section">
      <p className="eyebrow">Your collection</p>
      <h2>Saved properties</h2>
      <p className="muted mt-3 mb-8">Keep your favorite homes in one place.</p>
      <div className="property-grid">
        {saved.map((p) => (
          <PropertyCard
            key={p.id}
            property={p}
            saved
            toggleFavorite={toggleFavorite}
          />
        ))}
      </div>
      {!saved.length && (
        <div className="empty">
          <p className="mb-5">No saved properties yet.</p>
          <Link className="primary" to="/properties">
            Explore properties
          </Link>
        </div>
      )}
    </section>
  );
}
