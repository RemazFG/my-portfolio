import { useState } from "react";
import { Link } from "react-router-dom";
import remazLogo from "../assets/remaz-logo.png"; // Match your exact filename
import "./Navbar.css";

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    return (
        <header className="navbar">
        <div className="navbar-container">
            <Link to="/" className="navbar-logo" onClick={closeMenu}>
            <img
                src={remazLogo}
                alt="Remaz Alotaibi Logo"
                className="navbar-logo-img"
            />
            </Link>

            <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            >
            {menuOpen ? "✕" : "☰"}
            </button>

            <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
            <a href="/#home" onClick={closeMenu}>About</a>
            <a href="/#projects" onClick={closeMenu}>Projects</a>
            <a href="/#skills" onClick={closeMenu}>Skills</a>
            <a href="/#contact" onClick={closeMenu} className="nav-cta">
                Contact
            </a>
            </nav>
        </div>
        </header>
    );
}