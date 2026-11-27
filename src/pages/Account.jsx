import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { formatPrice } from "../data/products";
import "./Account.css";

export default function Account() {
  const { user, setUser, logout, orders } = useStore();
  const navigate = useNavigate();

  const [profile, setProfile] = useState(user || {});

  function saveProfile(e) {
    e.preventDefault();
    setUser(profile);
    alert("Profile saved in this browser.");
  }

  function handleLogout() {
    logout();
    navigate("/");
  }

  if (!user) {
    return (
      <main className="page-section container empty-page">
        <h1>Please sign in</h1>
        <p>Sign in to view your account and order history.</p>
        <Link to="/login" className="btn btn-dark">Sign in</Link>
      </main>
    );
  }

  return (
    <main className="page-section container">
      <div className="page-heading">
        <span className="eyebrow">YOUR SPACE</span>
        <h1>My account</h1>
        <p>Manage your details and view your order enquiries.</p>
      </div>

      <div className="account-layout">
        <section className="account-panel">
          <h2>Profile details</h2>

          <form onSubmit={saveProfile}>
            <label>Name</label>
            <input
              value={profile.name || ""}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              required
            />

            <label>Email address</label>
            <input
              type="email"
              value={profile.email || ""}
              onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              required
            />

            <button className="btn btn-dark" type="submit">Save profile</button>
          </form>

          <button className="btn btn-outline logout-button" onClick={handleLogout}>
            Sign out
          </button>
        </section>

        <section className="account-panel">
          <h2>Order history</h2>

          {!orders.length ? (
            <div className="account-empty">
              <p>You haven't placed any order enquiries yet.</p>
              <Link to="/shop" className="text-link">Explore sarees</Link>
            </div>
          ) : (
            <div className="account-orders">
              {orders.map((order) => (
                <article className="account-order" key={order.id}>
                  <div className="account-order-top">
                    <div>
                      <strong>{order.id}</strong>
                      <span>{order.date}</span>
                      <span>{order.status}</span>
                    </div>
                    <strong>{formatPrice(order.total)}</strong>
                  </div>

                  <details>
                    <summary>View items and details</summary>
                    {order.items.map((item) => (
                      <p key={item.id}>
                        {item.name} × {item.quantity}
                      </p>
                    ))}
                    <p>
                      <strong>Payment preference:</strong>{" "}
                      {order.details.payment === "cod" ? "Cash on Delivery" : "Online Payment"}
                    </p>
                  </details>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}