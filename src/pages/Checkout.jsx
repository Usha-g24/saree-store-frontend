import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { formatPrice } from "../data/products";
import { whatsappNumber } from "../data/store";
import "../styles/shared.css";
import "./Checkout.css";

export default function Checkout() {
  const { cart, cartTotal, placeOrder, user } = useStore();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
    payment: "cod",
  });

  const [error, setError] = useState("");

  const change = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submitOrder = (e) => {
    e.preventDefault();
    setError("");

    if (!cart.length) {
      setError("Your cart is empty.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (!/^\d{6}$/.test(form.pincode)) {
      setError("Please enter a valid 6-digit PIN code.");
      return;
    }

    const order = placeOrder(form);

    const message = [
      `Hello Saree Store, I would like to enquire about this order.`,
      `Order ID: ${order.id}`,
      ...order.items.map(
        (item) => `${item.name} x ${item.quantity} - ${formatPrice(item.price * item.quantity)}`
      ),
      `Total: ${formatPrice(order.total)}`,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Address: ${form.address}, ${form.city} - ${form.pincode}`,
      `Payment preference: ${form.payment === "cod" ? "Cash on Delivery" : "Online Payment"}`,
    ].join("\n");

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    sessionStorage.setItem("last-saree-order", JSON.stringify(order));
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    navigate("/order-success");
  };

  if (!cart.length) {
    return (
      <main className="page-section container empty-page">
        <h1>Your cart is empty</h1>
        <Link to="/shop" className="btn btn-dark">Shop sarees</Link>
      </main>
    );
  }

  return (
    <main className="page-section container">
      <div className="page-heading">
        <span className="eyebrow">ALMOST YOURS</span>
        <h1>Checkout</h1>
        <p>Enter your delivery details and send your order enquiry.</p>
      </div>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={submitOrder}>
          <h2>Delivery details</h2>

          <div className="form-two-columns">
            <div>
              <label>Full name</label>
              <input name="name" value={form.name} onChange={change} required />
            </div>
            <div>
              <label>Email address</label>
              <input type="email" name="email" value={form.email} onChange={change} required />
            </div>
          </div>

          <label>Mobile number</label>
          <input name="phone" value={form.phone} onChange={change} maxLength="10" placeholder="10-digit mobile number" required />

          <label>Full address</label>
          <textarea name="address" value={form.address} onChange={change} rows="3" required placeholder="House number, street, area..." />

          <div className="form-two-columns">
            <div>
              <label>City</label>
              <input name="city" value={form.city} onChange={change} required />
            </div>
            <div>
              <label>PIN code</label>
              <input name="pincode" value={form.pincode} onChange={change} maxLength="6" required />
            </div>
          </div>

          <h2 className="payment-heading">Payment preference</h2>

          <label className="payment-option">
            <input type="radio" name="payment" value="cod" checked={form.payment === "cod"} onChange={change} />
            <span>
              <strong>Cash on Delivery</strong>
              <small>Subject to store confirmation.</small>
            </span>
          </label>

          <label className="payment-option">
            <input type="radio" name="payment" value="online" checked={form.payment === "online"} onChange={change} />
            <span>
              <strong>Online Payment</strong>
              <small>Payment link or gateway will be arranged by the store.</small>
            </span>
          </label>

          {error && <p className="form-error">{error}</p>}

          <button type="submit" className="btn btn-dark full-button">
            Place order enquiry
          </button>

          <p className="demo-note">
            This creates a demo order record in this browser and opens WhatsApp.
            It does not charge your payment method or confirm delivery.
          </p>
        </form>

        <aside className="order-summary">
          <h2>Your order</h2>
          {cart.map((item) => (
            <div className="checkout-item" key={item.id}>
              <span>{item.name} × {item.quantity}</span>
              <strong>{formatPrice(item.price * item.quantity)}</strong>
            </div>
          ))}
          <div className="summary-total">
            <span>Total</span>
            <strong>{formatPrice(cartTotal)}</strong>
          </div>
        </aside>
      </div>
    </main>
  );
}