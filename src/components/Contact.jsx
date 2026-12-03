import { useState } from "react";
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
            <span className="contact-label">Email</span>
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
            <span className="contact-label">Phone</span>
            <a href="tel:+966500000000" className="contact-value">
                +966 5X XXX XXXX
            </a>
            <button
                type="button"
                className="copy-btn"
                onClick={() => handleCopy("+966500000000", "phone")}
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
            <span className="contact-label">LinkedIn</span>
            <span className="contact-value">Connect with me →</span>
            </a>

            {/* GitHub */}
            <a
            href="https://github.com/RemazFG"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card contact-link-card"
            >
            <span className="contact-label">GitHub</span>
            <span className="contact-value">github.com/RemazFG →</span>
            </a>
        </div>
        </section>
    );
}