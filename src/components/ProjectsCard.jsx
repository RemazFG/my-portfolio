export default function ProjectsCard({ project }) {
    const { projectName, projectDesc, tools, githubUrl, liveUrl } = project;

    return (
        <article className="project-card">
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
        </article>
    );
}