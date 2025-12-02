import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-dark bg-gradient" data-bs-theme="dark">
      <div className="container-fluid">
        <div className="navbar-brand">
         My Online Store
        </div>
        <div className="navbar-menu">
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link to={"/"} className="nav-link">Home</Link>
            </li>

            <li className="nav-item">
              <Link to={"/catalog"} className="nav-link">Catalog</Link>
            </li>

            <li className="nav-item">
              <Link to={"/about"} className="nav-link">About</Link>
            </li>
            <li className="nav-item">
              <Link to="/contact" className="nav-link">Contact</Link>
                
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
