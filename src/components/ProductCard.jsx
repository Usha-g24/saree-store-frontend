import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingBag, Check } from "lucide-react";
import { useStore } from "../context/StoreContext";
import { formatPrice } from "../data/products";
import "../styles/shared.css";
import "./ProductCard.css";

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [added, setAdded] = useState(false);
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <article className="product-card">
      <div className="product-image-placeholder">
        <span className="image-placeholder-icon">✧</span>
        <span>Product image</span>
        {product.tag && <span className="product-tag">{product.tag}</span>}
        <button
          type="button"
          className={`wishlist-button ${wishlisted ? "active" : ""}`}
          onClick={() => toggleWishlist(product)}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={wishlisted}
        >
          <Heart size={19} fill={wishlisted ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <Link to={`/product/${product.id}`} className="product-name">
          {product.name}
        </Link>
        <div className="product-prices">
          <strong>{formatPrice(product.price)}</strong>
          <del>{formatPrice(product.oldPrice)}</del>
        </div>
        <button
          type="button"
          className={`add-cart-button ${added ? "added" : ""}`}
          onClick={handleAddToCart}
        >
          {added ? <Check size={16} /> : <ShoppingBag size={16} />}
          {added ? "Added to cart" : "Add to Cart"}
        </button>
      </div>
    </article>
  );
}
