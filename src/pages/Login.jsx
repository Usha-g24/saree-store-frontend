
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, ArrowRight } from "lucide-react";
import { useStore } from "../context/StoreContext";
import "./Login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { setUser } = useStore();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    setError("");
    setUser({ email });
    navigate("/");
  };

  return (
    <main className="login-page">
      <div className="login-card">
        <div className="login-heading">
          <span className="login-eyebrow">WELCOME BACK</span>
          <h1>Sign in</h1>
          <p>Welcome back to Saree Store.</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <label htmlFor="login-email">Email address</label>
          <div className="login-input-wrap">
            <Mail size={18} />
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </div>

          <label htmlFor="login-password">Password</label>
          <div className="login-input-wrap">
            <Lock size={18} />
            <input
              id="login-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />
          </div>

          {error && <p className="login-error">{error}</p>}

          <button type="submit" className="login-submit">
            Sign in <ArrowRight size={17} />
          </button>
        </form>

        <p className="login-register">
          New to Saree Store?
          <Link to="/register"> Create an account</Link>
        </p>

        <p className="login-demo">
          Demo sign-in only. Real authentication will be connected later.
        </p>
      </div>
    </main>
  );
}
