import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Heart,
  BedDouble,
  Bath,
  Maximize,
  MapPin,
} from "lucide-react";
import { properties, formatPrice } from "../data/properties";

export default function PropertyDetails({ favorites, toggleFavorite }) {
  const { id } = useParams();
  const p = properties.find((item) => item.id === Number(id));
  if (!p)
    return (
      <section className="shell section">
        <h2>Property not found</h2>
        <Link to="/properties">Back to properties</Link>
      </section>
    );
  return (
    <section className="shell section">
      <Link className="secondary mb-6" to="/properties">
        <ArrowLeft size={16} /> All properties
      </Link>
      <img
        className="detail-image"
        src={p.image}
        alt={`Illustrative photograph for ${p.name}`}
      />
      <div className="section-heading mt-8">
        <div>
          <p className="eyebrow">
            {p.type} · For {p.mode === "Buy" ? "sale" : "rent"}
          </p>
          <h2>{p.name}</h2>
          <p className="muted flex items-center gap-2 mt-2">
            <MapPin size={16} />
            {p.location}, Phnom Penh
          </p>
        </div>
        <p className="price text-2xl">{formatPrice(p)}</p>
      </div>
      <div className="property-meta">
        <span>
          <BedDouble /> {p.beds} bedrooms
        </span>
        <span>
          <Bath /> {p.baths} bathrooms
        </span>
        <span>
          <Maximize /> {p.area} m²
        </span>
      </div>
      <h3 className="mt-8">About this property</h3>
      <p className="muted my-4 max-w-2xl leading-relaxed">
        A thoughtfully designed home concept with spacious living areas, natural
        light and contemporary finishes. This fictional listing demonstrates the
        HomeNest browsing experience.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link className="primary" to={`/contact?property=${p.id}`}>
          Request information
        </Link>
        <button className="secondary" onClick={() => toggleFavorite(p.id)}>
          <Heart
            size={18}
            fill={favorites.includes(p.id) ? "currentColor" : "none"}
          />
          {favorites.includes(p.id) ? "Saved" : "Save property"}
        </button>
      </div>
    </section>
  );
}
