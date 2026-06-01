import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo">
          HR<span>Vico</span>
        </Link>
        <div className="navbar-links">
          <a href="#jobs">Open Positions</a>
          <a href="#about">About Us</a>
          <a href="#contact">Contact</a>
          <Link to="/" className="btn-primary">
            Explore Careers
          </Link>
        </div>
      </div>
    </nav>
  );
}
