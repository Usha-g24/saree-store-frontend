import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Search,
  ShoppingBag,
  Heart,
  Menu,
  X,
  UserRound,
} from "lucide-react";
import { useState } from "react";
import { useStore } from "../context/StoreContext";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");

  const { cartCount, wishlist, user } = useStore();
  const navigate = useNavigate();

  const submitSearch = (event) => {
    event.preventDefault();
    if (search.trim()) {
      navigate(`/shop?search=${encodeURIComponent(search)}`);
      setSearchOpen(false);
      setSearch("");
    }
  };

  const navLinks = [
    ["Home", "/"],
    ["Shop All", "/shop"],
    ["Pattu", "/shop?category=Pattu Sarees"],
    ["Silk", "/shop?category=Silk Sarees"],
    ["Cotton", "/shop?category=Cotton Sarees"],
    ["Wedding", "/shop?category=Wedding Sarees"],
    ["About", "/about"],
    ["Contact", "/contact"],
  ];

  return (
    <header className="site-header">
      <div className="announcement">
        A little elegance in every drape · Welcome to Saree Store
      </div>

      <div className="navbar container">
        <button
          className="icon-button mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <Link to="/" className="brand">
          <span className="brand-mark">S</span>
          <span>
            <strong>SAREE STORE</strong>
            <small>THE ART OF ELEGANCE</small>
          </span>
        </Link>

        <nav className={`nav-links ${menuOpen ? "show-menu" : ""}`}>
          {navLinks.map(([label, path]) => (
            <NavLink
              key={label}
              to={path}
              onClick={() => setMenuOpen(false)}
              end={path === "/"}
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className="icon-button"
            onClick={() => setSearchOpen(!searchOpen)}
            aria-label="Search"
          >
            <Search />
          </button>

          <Link to="/wishlist" className="icon-button count-link" aria-label="Wishlist">
            <Heart />
            <span>{wishlist.length}</span>
          </Link>

          <Link
            to={user ? "/account" : "/login"}
            className="icon-button"
            aria-label="Account"
          >
            <UserRound />
          </Link>

          <Link to="/cart" className="icon-button count-link" aria-label="Cart">
            <ShoppingBag />
            <span>{cartCount}</span>
          </Link>
        </div>
      </div>

      {searchOpen && (
        <form className="search-bar container" onSubmit={submitSearch}>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search sarees, styles, colours..."
            autoFocus
          />
          <button className="btn btn-dark" type="submit">Search</button>
        </form>
      )}
    </header>
  );
}