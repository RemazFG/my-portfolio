import { projects } from "../data/portfolioData";
import ProjectsCard from "./ProjectsCard";
import "./Projects.css";

export default function Projects() {
    return (
        <section id="projects" className="projects-section">
        <h2>Projects</h2>
        <div className="projects-grid">
            {projects.map((project) => (
            <ProjectsCard key={project.id} project={project} />
            ))}
        </div>
        </section>
    );
}