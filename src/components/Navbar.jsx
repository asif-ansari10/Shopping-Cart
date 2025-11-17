import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Navbar.css";

export default function Navbar() {
  const { totalQty } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <nav className="nav">
      <div className="nav-left">
        <Link to="/" className="logo">ShopMate</Link>
      </div>

      {/* Hamburger for mobile */}
      <button className="hamburger" onClick={() => setOpen(!open)}>
  <span className={open ? "bar rotate1" : "bar"}></span>
  <span className={open ? "bar hide" : "bar"}></span>
  <span className={open ? "bar rotate2" : "bar"}></span>
</button>


      {/* Desktop Menu */}
      <div className="nav-links desktop">
        <Link to="/">Home</Link>
        <Link to="/cart" className="cart-link">
          Cart <span className="count">{totalQty}</span>
        </Link>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${open ? "show" : ""}`}>
        <Link onClick={() => setOpen(false)} to="/">Home</Link>
        <Link onClick={() => setOpen(false)} to="/cart" className="cart-link">
          Cart <span className="count">{totalQty}</span>
        </Link>
      </div>
    </nav>
  );
}
