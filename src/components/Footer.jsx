import { Link } from "react-router-dom";

export default function Footer() {
  const whatsappNumber = "919000000000";

  return (
    <footer className="footer">
      <div className="container footer-grid">

        <div className="footer-about">
          <Link to="/" className="brand footer-brand">
            <span className="brand-mark">S</span>
            <span>
              <strong>SAREE STORE</strong>
              <small>THE ART OF ELEGANCE</small>
            </span>
          </Link>

          <p>
            Discover timeless drapes, beautiful craftsmanship
            and a saree for every special moment.
          </p>

          <div className="social-links">
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              Instagram
            </a>

            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
          </div>
        </div>

        <div>
          <h4>Explore</h4>
          <Link to="/shop">Shop All</Link>
          <Link to="/shop?category=Pattu Sarees">Pattu Sarees</Link>
          <Link to="/shop?category=Silk Sarees">Silk Sarees</Link>
          <Link to="/shop?category=Cotton Sarees">Cotton Sarees</Link>
        </div>

        <div>
          <h4>Customer Care</h4>
          <Link to="/cart">Shopping Cart</Link>
          <Link to="/wishlist">Wishlist</Link>
          <Link to="/login">My Account</Link>
          <a href={`https://wa.me/${whatsappNumber}`}>
            Contact on WhatsApp
          </a>
        </div>

        <div>
          <h4>Our Promise</h4>
          <p>Thoughtful selections</p>
          <p>Beautiful traditional styles</p>
          <p>Personal shopping assistance</p>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Saree Store. All rights reserved.
      </div>
    </footer>
  );
}