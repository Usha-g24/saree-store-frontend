import { Link } from "react-router-dom";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useStore } from "../context/StoreContext";
import { formatPrice } from "../data/products";
import "../styles/shared.css";
import "./Cart.css";

export default function Cart() {
  const { cart, cartTotal, updateQuantity, removeFromCart } = useStore();

  if (!cart.length) {
    return (
      <main className="page-section container empty-page">
        <ShoppingBag size={42} />
        <h1>Your cart is waiting</h1>
        <p>You haven't added any sarees yet.</p>
        <Link to="/shop" className="btn btn-dark">Explore sarees</Link>
      </main>
    );
  }

  return (
    <main className="page-section container">
      <div className="page-heading">
        <span className="eyebrow">YOUR SELECTION</span>
        <h1>Shopping cart</h1>
      </div>

      <div className="cart-layout">
        <div className="cart-items">
          {cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <div className="cart-thumb">✧</div>

              <div className="cart-item-info">
                <span className="product-category">{item.category}</span>
                <h3>{item.name}</h3>
                <p>{item.color} · {item.fabric || "Saree"}</p>
                <strong>{formatPrice(item.price)}</strong>

                <div className="quantity-control">
                  <button type="button" aria-label="Decrease quantity" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                    <Minus size={14} />
                  </button>
                  <span>{item.quantity}</span>
                  <button type="button" aria-label="Increase quantity" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              <div className="cart-item-end">
                <strong>{formatPrice(item.price * item.quantity)}</strong>
                <button
                  type="button"
                  className="remove-button"
                  onClick={() => removeFromCart(item.id)}
                >
                  <Trash2 size={16} /> Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <aside className="order-summary">
          <h2>Order summary</h2>
          <div><span>Items</span><strong>{cart.reduce((sum, item) => sum + item.quantity, 0)}</strong></div>
          <div><span>Subtotal</span><strong>{formatPrice(cartTotal)}</strong></div>
          <div><span>Shipping</span><span>Confirmed by store</span></div>
          <div className="summary-total"><span>Estimated total</span><strong>{formatPrice(cartTotal)}</strong></div>

          <p className="summary-note">Shipping charges, availability and final order details will be confirmed by the store.</p>

          <Link to="/checkout" className="btn btn-dark full-button">
            Proceed to checkout
          </Link>
          <Link to="/shop" className="continue-link">Continue shopping</Link>
        </aside>
      </div>
    </main>
  );
}