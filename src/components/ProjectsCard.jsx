import { useNavigate } from "react-router-dom";

export default function ProjectCard({ project }) {
    const navigate = useNavigate();
    const { slug, projectName, logo, projectDesc, image, tools, githubUrl, liveUrl } = project;

    return (
        <article
        className="project-card clickable"
        onClick={() => navigate(`/project/${slug}`)}
        >
        {image && (
            <div className="project-image-wrapper">
            <img src={image} alt={`${projectName} preview`} />
            </div>
        )}

        <div className="project-info">
            <div className="project-header">
            {logo && (
                <img src={logo} alt={`${projectName} logo`} className="project-logo" />
            )}
            <h3>{projectName}</h3>
            </div>

            <p className="project-desc">{projectDesc}</p>

            <div className="tools-list">
            {tools.map((tool) => (
                <span key={tool} className="tool-badge">
                {tool}
                </span>
            ))}
            </div>

            <div className="project-links">
            <span className="view-case-study">View Details →</span>
            {githubUrl && (
                <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                >
                GitHub
                </a>
            )}
            {liveUrl && (
                <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                >
                Live Demo
                </a>
            )}
            </div>
        </div>
        </article>
    );
}