import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { House, Heart, Moon, Sun, Menu, X } from "lucide-react";

export default function Navbar({ dark, toggleTheme, count }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav shell">
      <Link to="/" className="logo">
        <House size={27} /> HomeNest<span>.</span>
      </Link>
      <nav
        className={open ? "navlinks open" : "navlinks"}
        aria-label="Main navigation"
      >
        {[
          ["/", "Home"],
          ["/properties", "Properties"],
          ["/about", "About"],
          ["/contact", "Contact"],
        ].map(([path, name]) => (
          <NavLink end key={path} to={path} onClick={() => setOpen(false)}>
            {name}
          </NavLink>
        ))}
      </nav>
      <div className="flex items-center gap-2">
        <button
          className="icon-button"
          onClick={toggleTheme}
          aria-label="Toggle color theme"
        >
          {dark ? <Sun size={19} /> : <Moon size={19} />}
        </button>
        <Link
          className="icon-button"
          to="/favorites"
          aria-label={`Saved properties: ${count}`}
        >
          <Heart size={19} />
          <span>{count}</span>
        </Link>
        <button
          className="icon-button mobile-menu"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
