import { NavLink } from "react-router";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./Navbar.css";

function Navbar() {
  const { quantity } = useContext(CartContext);

  return (
    <header className="navbar">
      <div className="navbar-container">
        <div className="logo">🍔 Swiggy</div>

        <nav className="nav-links">
          <NavLink to="/" end>
            Home
          </NavLink>

          <NavLink to="/restaurant">
            Restaurant
          </NavLink>

          <NavLink to="/cart">
            Cart ({quantity})
          </NavLink>

          <NavLink to="/profile">
            Profile
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;