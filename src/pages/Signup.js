import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();
  return (
    <div className="auth">
      <h1>Start your first streak</h1>
      <form className="panel form" onSubmit={(e) => { e.preventDefault(); navigate("/login"); }}>
        <label>Name<input placeholder="Your name" required /></label>
        <label>Email<input type="email" placeholder="you@example.com" required /></label>
        <label>Password<input type="password" placeholder="At least 8 characters" minLength={8} required /></label>
        <button className="btn" type="submit">Create account</button>
      </form>
      <p className="muted">Already registered? <Link to="/login">Log in</Link></p>
    </div>
  );
}
