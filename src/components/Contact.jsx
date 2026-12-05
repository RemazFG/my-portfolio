import { useState } from "react";
import githubIcon from "../assets/icons/github.png";
import "./Contact.css";

export default function Contact() {
    const [copied, setCopied] = useState("");

    const handleCopy = (text, label) => {
        navigator.clipboard.writeText(text);
        setCopied(label);
        setTimeout(() => setCopied(""), 2000);
    };

    return (
        <section id="contact" className="contact-section">
        <div className="section-heading">
            <h2>Get in Touch</h2>
            <p>Feel free to reach out for collaborations, opportunities, or just a quick hello.</p>
        </div>

        <div className="contact-grid">
            {/* Email */}
            <div className="contact-card">
            <div className="contact-card-header">
                <div className="contact-icon contact-icon-text" aria-hidden="true">
                @
                </div>
                <span className="contact-label">Email</span>
            </div>
            <a href="mailto:RemazFG@outlook.com" className="contact-value">
                RemazFG@outlook.com
            </a>
            <button
                type="button"
                className="copy-btn"
                onClick={() => handleCopy("RemazFG@outlook.com", "email")}
            >
                {copied === "email" ? "Copied ✓" : "Copy Email"}
            </button>
            </div>

            {/* Phone */}
            <div className="contact-card">
            <div className="contact-card-header">
                <div className="contact-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                </div>
                <span className="contact-label">Phone</span>
            </div>
            <a href="tel:+966502229433" className="contact-value">
                +966 50 222 9433
            </a>
            <button
                type="button"
                className="copy-btn"
                onClick={() => handleCopy("+966502229433", "phone")}
            >
                {copied === "phone" ? "Copied ✓" : "Copy Number"}
            </button>
            </div>

            {/* LinkedIn */}
            <a
            href="https://www.linkedin.com/in/your-linkedin-username"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card contact-link-card"
            >
            <div className="contact-card-header">
                <div className="contact-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
                </div>
                <span className="contact-label">LinkedIn</span>
            </div>
            <span className="contact-value">Connect with me →</span>
            </a>

            {/* GitHub */}
            <a
            href="https://github.com/RemazFG"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card contact-link-card"
            >
            <div className="contact-card-header">
                <div className="contact-icon">
                <img src={githubIcon} alt="GitHub icon" />
                </div>
                <span className="contact-label">GitHub</span>
            </div>
            <span className="contact-value">github.com/RemazFG →</span>
            </a>
        </div>
        </section>
    );
}