import "./Skills.css";

import html5Icon from "../assets/icons/html5.png";
import cssIcon from "../assets/icons/css.png";
import jsIcon from "../assets/icons/JS.png";
import reactIcon from "../assets/icons/React.png";
import nodejsIcon from "../assets/icons/nodejs.png";
import phpIcon from "../assets/icons/php.png";
import mysqlIcon from "../assets/icons/mysql.png";
import githubIcon from "../assets/icons/github.png";

const skillGroups = [
    {
        category: "Frontend",
        subtitle: "Building responsive, interactive interfaces",
        skills: [
        { name: "HTML5", tag: "Structure", icon: html5Icon },
        { name: "CSS", tag: "Styling & Layout", icon: cssIcon },
        { name: "JavaScript", tag: "Interactivity", icon: jsIcon },
        { name: "React", tag: "UI Framework", icon: reactIcon },
        ],
    },
    {
        category: "Backend & Database",
        subtitle: "Server-side logic and structured data",
        skills: [
        { name: "Node.js", tag: "Runtime", icon: nodejsIcon },
        { name: "PHP", tag: "Server Logic", icon: phpIcon },
        { name: "MySQL", tag: "Relational DB", icon: mysqlIcon },
        ],
    },
    {
        category: "Tools & Workflow",
        subtitle: "Version control and collaboration",
        skills: [
        { name: "Git & GitHub", tag: "Version Control", icon: githubIcon },
        ],
    },
    ];

    export default function Skills() {
    return (
        <section id="skills" className="skills-section">
        <div className="section-heading">
            <h2>Technical Skills</h2>
            <p>Technologies and tools I use to bring web applications to life.</p>
        </div>

        <div className="skills-bento">
            {skillGroups.map((group) => (
            <div key={group.category} className="skill-group-card">
                <div className="skill-group-header">
                <h3>{group.category}</h3>
                <span>{group.subtitle}</span>
                </div>

                <div className="skill-tiles">
                {group.skills.map((skill) => (
                    <div key={skill.name} className="skill-tile">
                    <div className="skill-icon">
                        <img src={skill.icon} alt={`${skill.name} icon`} />
                    </div>
                    <div className="skill-meta">
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-tag">{skill.tag}</span>
                    </div>
                    </div>
                ))}
                </div>
            </div>
            ))}
        </div>
        </section>
    );
}