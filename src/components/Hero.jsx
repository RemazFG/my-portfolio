import remazLogo from "../assets/remaz-logo.png";
import "./Hero.css";

export default function Hero() {
    return (
        <section id="home" className="hero-section">
        <div className="hero-container">
            <div className="hero-content">
            <p className="hero-greeting">Hi, my name is</p>
            <h1 className="hero-name">Remaz Alotaibi</h1>
            <h2 className="hero-role">Full-Stack &amp; Mobile Application Developer</h2>
            <p className="hero-summary">
                I design and build responsive web platforms and cross-platform mobile
                applications with clean architecture and intuitive user interfaces.
            </p>

            <div className="hero-actions">
                <a href="#projects" className="btn-primary">
                View Projects
                </a>
                <a href="#contact" className="btn-secondary">
                Get in Touch
                </a>
            </div>
            </div>

            <div className="hero-visual">
            <div className="hero-logo-frame">
                <img
                src={remazLogo}
                alt="Remaz Alotaibi Monogram Logo"
                className="hero-logo"
                />
            </div>
            </div>
        </div>
        </section>
    );
}