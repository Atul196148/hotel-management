import { Link } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h1 className="logo">StayFinder</h1>

      <ul className="nav-links">
        <li>
          <Link to="/">Hotels</Link>
        </li>

        <li>Wishlist</li>

        <li>
          <Link to="/contact">Contact</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;