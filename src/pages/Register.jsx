import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import "../styles/shared.css";
import "./Register.css";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { setUser } = useStore();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || password.length < 6) {
      setError("Enter your name, a valid email and a password of at least 6 characters.");
      return;
    }

    setUser({ name, email });
    navigate("/");
  };

  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <span className="eyebrow">JOIN OUR COMMUNITY</span>
        <h1>Create account</h1>
        <p>Save your favourites and enjoy a lovely shopping experience.</p>

        <label>Full name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />

        <label>Email address</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />

        <label>Password</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 6 characters" />

        {error && <p className="form-error">{error}</p>}

        <button className="btn btn-dark full-button" type="submit">Create account</button>
        <p className="auth-switch">Already registered? <Link to="/login">Sign in</Link></p>
        <p className="demo-note">Demo registration only. Account details are not sent to a server.</p>
      </form>
    </main>
  );
}