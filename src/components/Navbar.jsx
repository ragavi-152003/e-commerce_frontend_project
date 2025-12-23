import { Link } from "react-router-dom";
import { useState } from "react";
import "../styles/Navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        E-Shop
      </Link>

      <div className="hamburger" onClick={() => setOpen(!open)}>
        ☰
      </div>

      <div className={`nav-links ${open ? "active" : ""}`}>
        <Link to="/" onClick={() => setOpen(false)}>Home</Link>

        {/* ✅ FIXED HERE */}
        <Link to="/products" onClick={() => setOpen(false)}>Products</Link>

        <Link to="/orders" onClick={() => setOpen(false)}>My Orders</Link>
        <Link to="/cart" onClick={() => setOpen(false)}>Cart</Link>
      </div>
    </nav>
  );
}
