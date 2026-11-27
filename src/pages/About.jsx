import { Link } from "react-router-dom";
import "./About.css";

export default function About() {
  return (
    <main className="info-page">
      <section className="info-hero">
        <span className="eyebrow">OUR STORY</span>
        <h1>Tradition, woven with love.</h1>
        <p>Celebrating the beauty, grace and timeless charm of sarees.</p>
      </section>

      <section className="container info-content">
        <div>
          <span className="eyebrow">ABOUT SAREE STORE</span>
          <h2>Every saree tells a story.</h2>
          <p>
            Saree Store is a saree boutique created to bring beautiful
            traditional and contemporary saree styles together in one place.
          </p>
          <p>
            From everyday cotton sarees to elegant silk and wedding collections,
            our goal is to help every customer find a drape that makes her feel
            confident and special.
          </p>
          <p>
            We believe sarees are more than clothing. They are memories,
            celebrations, culture and personal expression.
          </p>
          <Link to="/shop" className="btn btn-dark">Explore our collection</Link>
        </div>

        <div className="info-art">
          <span>✧</span>
          <strong>THE ART OF ELEGANCE</strong>
          <small>Tradition in every drape</small>
        </div>
      </section>
    </main>
  );
}