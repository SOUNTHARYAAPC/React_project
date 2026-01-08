import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2>⚡ Estate</h2>
      <div className="nav-links">
        <NavLink to="/" className="nav-item">Home</NavLink>
        <NavLink to="/about" className="nav-item">About</NavLink>
        <NavLink to="/projects" className="nav-item">Projects</NavLink>
        <NavLink to="/testimonials" className="nav-item">Testimonials</NavLink>
        <NavLink to="/contact" className="nav-item">Contact</NavLink>
      </div>
    </nav>
  );
}
