import { Link } from "react-router-dom";
import { ArrowRight, Truck, ShieldCheck, Headphones } from "lucide-react";
import { categories, products } from "../data/products";
import ProductGrid from "../components/ProductGrid";
import "./Home.css";

const categoryDescriptions = {
  "Pattu Sarees": "Rich traditions, timeless beauty",
  "Silk Sarees": "Grace in every thread",
  "Cotton Sarees": "Comfort meets elegance",
  "Fancy Sarees": "Make every moment special",
  "Wedding Sarees": "For your most cherished day",
  "Designer Sarees": "A modern touch of artistry",
};

export default function Home() {
  return (
    <>
      <section className="hero-section">
        <div className="container hero-content">
          <div className="hero-copy">
            <span className="eyebrow">CELEBRATE EVERY MOMENT</span>
            <h1>Elegance woven<br />into <em>every drape.</em></h1>
            <p>
              Discover beautiful sarees that celebrate tradition,
              craftsmanship and the beauty of you.
            </p>
            <div className="hero-buttons">
              <Link to="/shop" className="btn btn-dark">
                Explore Collection <ArrowRight size={17} />
              </Link>
              <Link to="/shop?category=Wedding Sarees" className="text-link">
                Wedding Edit
              </Link>
            </div>
          </div>
          <div className="hero-art">
            <div className="hero-art-inner">
              <span className="art-sparkle">✧</span>
              <span className="art-label">YOUR NEXT<br />FAVOURITE DRAPE</span>
              <span className="art-bottom">A celebration of timeless style</span>
            </div>
          </div>
        </div>
        <div className="hero-bottom container">
          <span>TIMELESS TRADITION</span>
          <span>✧</span>
          <span>MODERN ELEGANCE</span>
          <span>✧</span>
          <span>MADE TO BE CHERISHED</span>
        </div>
      </section>

      <section className="section container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">FIND YOUR STYLE</span>
            <h2>Shop by category</h2>
          </div>
          <Link to="/shop" className="text-link">View all <ArrowRight size={16} /></Link>
        </div>

        <div className="category-grid">
          {categories.map((category, index) => (
            <Link
              to={`/shop?category=${encodeURIComponent(category)}`}
              className={`category-card category-tone-${index + 1}`}
              key={category}
            >
              <span className="category-number">0{index + 1}</span>
              <span className="category-symbol">✧</span>
              <div>
                <h3>{category}</h3>
                <p>{categoryDescriptions[category]}</p>
                <span className="category-explore">Explore collection <ArrowRight size={15} /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section featured-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">HANDPICKED FOR YOU</span>
              <h2>Customer favourites</h2>
              <p className="section-subtitle">Beautiful drapes to fall in love with.</p>
            </div>
            <Link to="/shop" className="text-link">Shop all sarees <ArrowRight size={16} /></Link>
          </div>
          <ProductGrid products={products.slice(0, 4)} />
        </div>
      </section>

      <section className="story-section">
        <div className="container story-content">
          <span className="eyebrow">THE SAREE STORE EXPERIENCE</span>
          <h2>Tradition has a way<br />of making us <em>feel beautiful.</em></h2>
          <p>
            From everyday elegance to unforgettable celebrations,
            find a drape that feels like it was made just for you.
          </p>
          <Link to="/shop" className="btn btn-dark">Discover the collection <ArrowRight size={17} /></Link>
        </div>
      </section>

      <section className="benefits container">
        <div><Truck /><strong>Delivery options</strong><span>Convenient order support</span></div>
        <div><ShieldCheck /><strong>Carefully selected</strong><span>Styles for every occasion</span></div>
        <div><Headphones /><strong>Personal assistance</strong><span>We're happy to help</span></div>
      </section>
    </>
  );
}