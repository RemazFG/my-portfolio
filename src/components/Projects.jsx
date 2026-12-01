import { projects } from "../data/portfolioData";
import ProjectCard from "./ProjectCard";
import "./Projects.css";

export default function Projects() {
    return (
        <section id="projects" className="projects-section">
        <h2>Projects</h2>
        <div className="projects-grid">
            {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
            ))}
        </div>
        </section>
    );
}