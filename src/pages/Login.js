import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  return (
    <div className="auth">
      <h1>Welcome back</h1>
      <form className="panel form" onSubmit={(e) => { e.preventDefault(); navigate("/dashboard"); }}>
        <label>Email<input type="email" placeholder="you@example.com" required /></label>
        <label>Password<input type="password" placeholder="Your password" required /></label>
        <button className="btn" type="submit">Log in</button>
      </form>
      <p className="muted">New here? <Link to="/signup">Create an account</Link></p>
    </div>
  );
}
