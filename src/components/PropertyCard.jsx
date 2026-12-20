import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, MapPin, BedDouble, Bath, Maximize } from "lucide-react";
import { formatPrice } from "../data/properties";

export default function PropertyCard({ property, saved, toggleFavorite }) {
  const p = property;
  return (
    <motion.article
      className="property-card"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
    >
      <div className="property-photo">
        <Link to={`/properties/${p.id}`}>
          <img
            loading="lazy"
            src={p.image}
            alt={`Illustrative ${p.type.toLowerCase()} photograph`}
          />
        </Link>
        <span className="listing-label">
          For {p.mode === "Buy" ? "Sale" : "Rent"}
        </span>
        <button
          className="favorite"
          aria-label={saved ? "Remove favorite" : "Save property"}
          aria-pressed={saved}
          onClick={() => toggleFavorite(p.id)}
        >
          <Heart size={19} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="p-5">
        <p className="price">{formatPrice(p)}</p>
        <Link to={`/properties/${p.id}`}>
          <h3 className="mt-2">{p.name}</h3>
        </Link>
        <p className="muted flex items-center gap-1 mt-2 text-sm">
          <MapPin size={14} /> {p.location}, Phnom Penh
        </p>
        <div className="property-meta">
          <span>
            <BedDouble size={16} /> {p.beds} beds
          </span>
          <span>
            <Bath size={16} /> {p.baths} baths
          </span>
          <span>
            <Maximize size={16} /> {p.area} m²
          </span>
        </div>
      </div>
    </motion.article>
  );
}
