import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { projects } from "../data/portfolioData"; // Match your exact path
import "./ProjectDetail.css";

export default function ProjectDetail() {
    const { slug } = useParams();
    const project = projects.find((p) => p.slug === slug);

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

        {/* 1. Logo next to Main Picture + Title */}
        <section className="detail-hero">
            <div className="detail-visual-row">
            {project.logo && (
                <div className="detail-logo-box">
                <img src={project.logo} alt={`${project.projectName} logo`} />
                </div>
            )}
            {project.image && (
                <div className="detail-main-image">
                <img src={project.image} alt={`${project.projectName} preview`} />
                </div>
            )}
            </div>
            <h1 className="detail-title">{project.projectName}</h1>
        </section>

        {/* 2. Problem & Target */}
        <section className="detail-block">
            <h2>Problem &amp; Target</h2>
            <p className="detail-text">{project.problemAndTarget}</p>
        </section>

        {/* 3. Tools & How I Used Them */}
        <section className="detail-block">
            <h2>Tools &amp; How I Used Them</h2>
            <div className="tools-usage-list">
            {project.toolsUsed?.map((item) => (
                <div key={item.name} className="tool-usage-pill">
                <span className="tool-usage-name">{item.name}</span>
                <span className="tool-usage-desc">{item.usage}</span>
                </div>
            ))}
            </div>
        </section>

        {/* 4. Solution & Work Steps (3 cards side by side) */}
        <section className="detail-block">
            <h2>Solution &amp; Work Steps</h2>
            <div className="steps-grid">
            {project.solutionSteps?.map((item) => (
                <div key={item.step} className="step-card">
                <span className="step-number">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                </div>
            ))}
            </div>
        </section>
        
        {/* Gallery Images */}
        {/* Optional: Key Screens Gallery */}
        {project.gallery && project.gallery.length > 0 && (
            <section className="detail-block">
            <h2>Key Screens</h2>
            <div className="gallery-grid">
                {project.gallery.map((screen, index) => (
                <figure key={index} className="gallery-card">
                    <div className="gallery-img-wrapper">
                    <img src={screen.image} alt={screen.caption} />
                    </div>
                    {screen.caption && (
                    <figcaption className="gallery-caption">
                        {screen.caption}
                    </figcaption>
                    )}
                </figure>
                ))}
            </div>
            </section>
        )}

        {/* 5. Results (2 boxes side by side) */}
        <section className="detail-block">
            <h2>Results</h2>
            <div className="results-grid">
            {project.results?.map((res, index) => (
                <div key={index} className="result-box">
                <h3>{res.highlight}</h3>
                <p>{res.desc}</p>
                </div>
            ))}
            </div>
        </section>
        </article>
    );
}