import nodesphereImg from "../assets/nodesphere.png";
import nodespherLogo from "../assets/nodesphere-stackedLogo.png";
import socotechImg from "../assets/socotech.png";
import socotechLogo from "../assets/socoTech-stackedLogo.png";

import passwordGeneratorImg from "../assets/passwordGenerator.png"; 

export const projects = [
    {
        id: 1,
        projectName: "NodeSphere",
        logo: nodespherLogo,
        projectDesc: "Your description of NodeSphere...",
        image: nodesphereImg,
        tools: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
        githubUrl: "https://github.com/your-username/nodesphere",
        liveUrl: "",
        // Case study details for the dedicated page
        problem: "Describe the main problem this project solves.",
        target: "Describe the target users or audience.",
        solutionSteps: [
        "Step 1: Researched user needs and mapped out user flows.",
        "Step 2: Designed wireframes and UI prototypes in Figma.",
        "Step 3: Built and tested the responsive interface.",
        ],
    result: "Describe the final outcome, key achievements, or what you learned.",
    },
    {
        id: 2,
        projectName: "SocoTech",
        logo: socotechLogo,
        projectDesc: "Your description of SocoTech...",
        image: socotechImg,
        tools: ["HTML", "CSS", "JavaScript"],
        githubUrl: "https://github.com/your-username/socotech",
        liveUrl: "",
        // Case study details for the dedicated page
        problem: "Describe the main problem this project solves.",
        target: "Describe the target users or audience.",
        solutionSteps: [
        "Step 1: Researched user needs and mapped out user flows.",
        "Step 2: Designed wireframes and UI prototypes in Figma.",
        "Step 3: Built and tested the responsive interface.",
        ],
    result: "Describe the final outcome, key achievements, or what you learned.",
    },
    {
        id: 3,
        projectName: "Password Generator",
        logo: passwordGeneratorLogo,
        projectDesc:
        "Replace with your actual description of Password Generator.",
        image: passwordGeneratorImg,
        tools: ["HTML", "CSS", "JavaScript"], // Update to match your exact stack
        githubUrl: "https://github.com/RemazFG/Password-Generator",
        liveUrl: "",
        // Case study details for the dedicated page
        problem: "Describe the main problem this project solves.",
        target: "Describe the target users or audience.",
        solutionSteps: [
        "Step 1: Researched user needs and mapped out user flows.",
        "Step 2: Designed wireframes and UI prototypes in Figma.",
        "Step 3: Built and tested the responsive interface.",
        ],
        result: "Describe the final outcome, key achievements, or what you learned.",
    },
];