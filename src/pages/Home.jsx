import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SearchBar from "../components/SearchBar";
import PropertyCard from "../components/PropertyCard";
import { properties } from "../data/properties";

export default function Home({
  filters,
  setFilters,
  favorites,
  toggleFavorite,
}) {
  const navigate = useNavigate();
  return (
    <>
      <div
        className="hero"
        style={{
          backgroundImage: `linear-gradient(90deg, #102b23ed, #102b2333), url(${properties[0].image})`,
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="eyebrow">A better place to belong</p>
          <h1>
            Find a place
            <br />
            to call <em>home.</em>
          </h1>
          <p className="hero-copy">
            Discover thoughtfully selected homes in Phnom Penh.
            <br />
            Beautiful spaces for the life you imagine.
          </p>
          <Link className="hero-button" to="/properties">
            Explore properties <ArrowUpRight size={17} />
          </Link>
        </motion.div>
      </div>
      <div className="home-search">
        <SearchBar
          filters={filters}
          setFilters={setFilters}
          onSearch={() => navigate("/properties")}
        />
      </div>
      <div className="stats shell">
        {[
          ["6", "Sample listings"],
          ["4", "Neighborhoods"],
          ["3", "Property types"],
        ].map(([n, t]) => (
          <div key={t}>
            <strong>{n}</strong>
            <p className="muted">{t}</p>
          </div>
        ))}
      </div>
      <section className="shell section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Handpicked for you</p>
            <h2>Featured properties</h2>
          </div>
          <Link className="secondary" to="/properties">
            View all <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="property-grid">
          {properties.slice(0, 3).map((p) => (
            <PropertyCard
              key={p.id}
              property={p}
              saved={favorites.includes(p.id)}
              toggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      </section>
      <section className="cta">
        <p className="eyebrow">Your next chapter</p>
        <h2>Home is where your story begins.</h2>
        <p>Explore spaces that feel uniquely yours.</p>
        <Link className="hero-button" to="/contact">
          Get in touch <ArrowUpRight size={16} />
        </Link>
      </section>
    </>
  );
}
