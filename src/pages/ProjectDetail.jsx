import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { projects } from "../data/portfolioData";
import "./ProjectDetail.css";

export default function ProjectDetail() {
    const { slug } = useParams();
    const project = projects.find((p) => p.slug === slug);

    // Scroll to top when opening a project page
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [slug]);

    if (!project) {
        return (
        <section className="detail-section">
            <h2>Project not found</h2>
            <Link to="/" className="back-link">← Back to Portfolio</Link>
        </section>
        );
    }

    return (
        <article className="detail-section">
        <Link to="/" className="back-link">← Back to Projects</Link>

        {/* Title & Logo */}
        <header className="detail-header">
            {project.logo && (
            <img
                src={project.logo}
                alt={`${project.projectName} logo`}
                className="detail-logo"
            />
            )}
            <h1>{project.projectName}</h1>
        </header>

        {/* Main Picture */}
        {project.image && (
            <div className="detail-hero-image">
            <img src={project.image} alt={`${project.projectName} preview`} />
            </div>
        )}

        {/* Problem & Target */}
        <div className="detail-grid">
            <section className="detail-box">
            <h2>The Problem</h2>
            <p>{project.problem}</p>
            </section>

            <section className="detail-box">
            <h2>Target Audience</h2>
            <p>{project.target}</p>
            </section>
        </div>

        {/* Tools Used */}
        <section className="detail-block">
            <h2>Tools I Used</h2>
            <div className="tools-list">
            {project.tools.map((tool) => (
                <span key={tool} className="tool-badge">
                {tool}
                </span>
            ))}
            </div>
        </section>

        {/* Solution & Work Steps */}
        <section className="detail-block">
            <h2>Solution &amp; Work Steps</h2>
            <ol className="steps-list">
            {project.solutionSteps.map((step, index) => (
                <li key={index}>{step}</li>
            ))}
            </ol>
        </section>

        {/* Result */}
        <section className="detail-block detail-result">
            <h2>Result</h2>
            <p>{project.result}</p>
        </section>
        </article>
    );
}