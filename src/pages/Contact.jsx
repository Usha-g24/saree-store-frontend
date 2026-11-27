import { useState } from "react";
import { Link } from "react-router-dom";
import { whatsappNumber } from "../data/store";
import "../styles/shared.css";
import "./Checkout.css";
import "./Contact.css";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    message: "",
  });

  const submit = (e) => {
    e.preventDefault();

    const text = `Hello Saree Store\nName: ${form.name}\nPhone: ${form.phone}\nMessage: ${form.message}`;
    const number = whatsappNumber;

    window.open(
      `https://wa.me/${number}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <main className="page-section container">
      <div className="page-heading">
        <span className="eyebrow">WE ARE HERE TO HELP</span>
        <h1>Contact us</h1>
        <p>Have a question about a saree? Send us a message.</p>
      </div>

      <div className="contact-layout">
        <div className="contact-info">
          <h2>Let's talk sarees.</h2>
          <p>For product details, availability, orders and general enquiries, contact us on WhatsApp.</p>
          <div className="contact-detail">
            <strong>WhatsApp enquiries</strong>
            <span>Message our store directly.</span>
          </div>
          <div className="contact-detail">
            <strong>Shopping assistance</strong>
            <span>Ask us about saree styles and details.</span>
          </div>

          <div className="contact-help">
            <h3>Helpful information</h3>
            <ul>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/policy/shipping">Shipping policy</Link></li>
              <li><Link to="/policy/returns">Returns &amp; refunds</Link></li>
              <li><Link to="/policy/privacy">Privacy policy</Link></li>
              <li><Link to="/policy/terms">Terms &amp; conditions</Link></li>
            </ul>
          </div>
        </div>

        <form className="checkout-form" onSubmit={submit}>
          <h2>Send an enquiry</h2>

          <label>Your name</label>
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />

          <label>Mobile number</label>
          <input
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            maxLength="10"
            required
          />

          <label>Your message</label>
          <textarea
            rows="5"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            required
          />

          <button className="btn btn-dark full-button" type="submit">
            Send on WhatsApp
          </button>
        </form>
      </div>
    </main>
  );
}