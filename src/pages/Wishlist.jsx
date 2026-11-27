import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import ProductGrid from "../components/ProductGrid";
import "./Wishlist.css";

export default function Wishlist() {
  const { wishlist } = useStore();

  return (
    <main className="page-section container">
      <div className="page-heading">
        <span className="eyebrow">SAVED WITH LOVE</span>
        <h1>Your wishlist</h1>
        <p>Your favourite sarees, all in one place.</p>
      </div>

      {wishlist.length ? (
        <ProductGrid products={wishlist} />
      ) : (
        <div className="empty-page">
          <span className="empty-icon">♡</span>
          <h2>Your wishlist is empty</h2>
          <p>Tap the heart on a saree to save it here.</p>
          <Link to="/shop" className="btn btn-dark">Explore sarees</Link>
        </div>
      )}
    </main>
  );
}