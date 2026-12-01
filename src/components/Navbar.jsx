import { useState } from "react";
import "./Navbar.css";

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    return (
        <header className="navbar">
        <div className="navbar-container">
            <a href="#home" className="navbar-logo" onClick={closeMenu}>
            Remaz<span>.</span>
            </a>

            <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            >
            {menuOpen ? "✕" : "☰"}
            </button>

            <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#skills" onClick={closeMenu}>Skills</a>
            <a href="#projects" onClick={closeMenu}>Projects</a>
            <a href="#contact" onClick={closeMenu} className="nav-cta">
                Contact
            </a>
            </nav>
        </div>
        </header>
    );
}