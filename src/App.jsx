import { useEffect, useState } from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Properties from "./pages/Properties";
import PropertyDetails from "./pages/PropertyDetails";
import Favorites from "./pages/Favorites";
import About from "./pages/About";
import Contact from "./pages/Contact";
import { defaultFilters } from "./data/properties";

function readStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}
export default function App() {
  const [dark, setDark] = useState(() => readStorage("homenest-theme", false));
  const [favorites, setFavorites] = useState(() =>
    readStorage("homenest-favorites", [])
  );
  const [filters, setFilters] = useState({ ...defaultFilters });
  const { pathname } = useLocation();
  useEffect(() => {
    localStorage.setItem("homenest-theme", JSON.stringify(dark));
  }, [dark]);
  useEffect(() => {
    localStorage.setItem("homenest-favorites", JSON.stringify(favorites));
  }, [favorites]);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  function toggleFavorite(id) {
    setFavorites((old) =>
      old.includes(id) ? old.filter((x) => x !== id) : [...old, id]
    );
  }
  const shared = { favorites, toggleFavorite, filters, setFilters };
  return (
    <div className={`site ${dark ? "dark-theme" : ""}`}>
      <Navbar
        dark={dark}
        toggleTheme={() => setDark((old) => !old)}
        count={favorites.length}
      />
      <main>
        <Routes>
          <Route path="/" element={<Home {...shared} />} />
          <Route path="/properties" element={<Properties {...shared} />} />
          <Route
            path="/properties/:id"
            element={<PropertyDetails {...shared} />}
          />
          <Route path="/favorites" element={<Favorites {...shared} />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="*"
            element={
              <section className="shell section">
                <h2>Page not found</h2>
                <Link to="/">Return home</Link>
              </section>
            }
          />
        </Routes>
      </main>
      <footer className="shell footer">
        <Link className="logo" to="/">
          HomeNest<span>.</span>
        </Link>
        <span>Designed for better living.</span>
        <span>Portfolio concept · Fictional listings</span>
      </footer>
    </div>
  );
}
