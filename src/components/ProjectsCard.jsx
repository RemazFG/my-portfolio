export default function ProjectCard({ project }) {
    const { projectName, projectDesc, image, tools, githubUrl, liveUrl } = project;

    return (
        <article className="project-card">
        {image && (
            <div className="project-image-wrapper">
            <img src={image} alt={`${projectName} preview`} />
            </div>
        )}

        <div className="project-info">
            <h3>{projectName}</h3>
            <p className="project-desc">{projectDesc}</p>

            <div className="tools-list">
            {tools.map((tool) => (
                <span key={tool} className="tool-badge">
                {tool}
                </span>
            ))}
            </div>

            <div className="project-links">
            {githubUrl && (
                <a href={githubUrl} target="_blank" rel="noopener noreferrer">
                GitHub
                </a>
            )}
            {liveUrl && (
                <a href={liveUrl} target="_blank" rel="noopener noreferrer">
                Live Demo
                </a>
            )}
            </div>
        </div>
        </article>
    );
}