import { Link } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import "./OrderSuccess.css";

export default function OrderSuccess() {
  let order = null;

  try {
    order = JSON.parse(sessionStorage.getItem("last-saree-order") || "null");
  } catch {
    order = null;
  }

  return (
    <main className="page-section container empty-page">
      <CheckCircle size={55} className="success-icon" />
      <span className="eyebrow">THANK YOU</span>
      <h1>Your enquiry is ready!</h1>
      <p>
        Your order details have been saved in this browser.
        Please send the WhatsApp message to contact the store.
      </p>

      {order && (
        <div className="success-order-card">
          <span>Order reference</span>
          <strong>{order.id}</strong>
        </div>
      )}

      <div className="success-actions">
        <Link to="/shop" className="btn btn-dark">Continue shopping</Link>
        <Link to="/account" className="btn btn-outline">View my orders</Link>
      </div>
    </main>
  );
}