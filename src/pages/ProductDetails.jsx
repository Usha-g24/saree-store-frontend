import { Link, useParams } from "react-router-dom";
import { useState } from "react";
import { Heart, ShoppingBag, MessageCircle, Minus, Plus } from "lucide-react";
import { products, formatPrice } from "../data/products";
import { useStore } from "../context/StoreContext";
import { whatsappNumber } from "../data/store";
import "../styles/shared.css";
import "./ProductDetails.css";

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find((item) => item.id === Number(id));
  const [quantity, setQuantity] = useState(1);
  const { addToCart, toggleWishlist, isWishlisted } = useStore();

  if (!product) {
    return <main className="page-section container empty-state">Product not found. <Link to="/shop">Back to shop</Link></main>;
  }

  const whatsappMessage = encodeURIComponent(
    `Hello, I am interested in ${product.name}. Please share more details.`
  );

  return (
    <main className="page-section container">
      <div className="breadcrumb"><Link to="/">Home</Link> / <Link to="/shop">Shop</Link> / {product.name}</div>

      <div className="product-detail">
        <div className="detail-image-placeholder">
          <span>✧</span>
          <p>Product image placeholder</p>
          <small>Product photo will be added here</small>
        </div>

        <div className="detail-info">
          <span className="eyebrow">{product.category}</span>
          <h1>{product.name}</h1>
          <div className="detail-price">
            <strong>{formatPrice(product.price)}</strong>
            <del>{formatPrice(product.oldPrice)}</del>
          </div>
          <p className="detail-description">
            {product.description} Contact us for product availability and assistance.
          </p>

          <div className="detail-meta">
            <p><strong>Colour:</strong> {product.color}</p>
            <p><strong>Fabric:</strong> {product.fabric}</p>
            <p><strong>Collection:</strong> {product.category}</p>
            <p><strong>Availability:</strong> Enquire with our store</p>
          </div>

          <div className="quantity-control">
            <button type="button" aria-label="Decrease quantity" onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus size={16} /></button>
            <span>{quantity}</span>
            <button type="button" aria-label="Increase quantity" onClick={() => setQuantity(quantity + 1)}><Plus size={16} /></button>
          </div>

          <button
            type="button"
            className="btn btn-dark detail-add"
            onClick={() => {
              for (let i = 0; i < quantity; i++) addToCart(product);
            }}
          >
            <ShoppingBag size={18} /> Add to Cart
          </button>

          <button type="button" className="btn btn-outline detail-add" onClick={() => toggleWishlist(product)}>
            <Heart size={18} fill={isWishlisted(product.id) ? "currentColor" : "none"} />
            {isWishlisted(product.id) ? "Remove from Wishlist" : "Add to Wishlist"}
          </button>

          <a
            className="btn btn-whatsapp detail-add"
            href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={18} /> Enquire on WhatsApp
          </a>
        </div>
      </div>
    </main>
  );
}