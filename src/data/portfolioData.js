import nodesphereImg from "../assets/nodesphere.png";
import nodesphereLogo from "../assets/nodesphere-logo.png";
import socotechImg from "../assets/socotech.png";
import socotechLogo from "../assets/socoTech-logo.png";
import passwordGeneratorImg from "../assets/passwordGenerator.png"; 

// Example imports at the top of portfolioData.js
import nodesphereDashboard from "../assets/nodesphere-dashboard.png";
import nodesphereDocs from "../assets/nodesphere-docs.png";
// import socotechCart from "../assets/socotech-cart.png";
// import socotechAccount from "../assets/socotech-account.png";

export const projects = [
    {
        id: 1,
        slug: "nodesphere",
        projectName: "NodeSphere",
        logo: nodesphereLogo,
        image: nodesphereImg,
        projectDesc:
        "A B2B IoT data and device management web application built with React and Vite, featuring interactive dashboards, developer API documentation, and case studies.",
        tools: ["React", "Vite", "React Router", "CSS", "Figma"],
        githubUrl: "https://github.com/RemazFG/nodesphere",
        liveUrl: "",

        // 2. Problem & Target
        problemAndTarget:
        "Organizations managing large-scale IoT deployments need a centralized, intuitive interface to monitor devices, review documentation, and manage workflows. NodeSphere targets B2B operations teams, managers, and developers looking for a clear, high-efficiency device management platform.",

        // 3. Tools & How I Used Them
        toolsUsed: [
        {
            name: "React & Vite",
            usage: "Built modular UI components, interactive dashboard tabs, and fast local builds.",
        },
        {
            name: "React Router",
            usage: "Implemented multi-page navigation across Home, Dashboard, Dev Docs & API, and Case Studies.",
        },
        {
            name: "Figma",
            usage: "Created wireframes, user personas, empathy maps, and high-fidelity UI prototypes.",
        },
        {
            name: "CSS",
            usage: "Styled the responsive layout, dark-mode tech palette, and reusable component classes.",
        },
        ],

        // 4. Solution & Work Steps
        solutionSteps: [
        {
            step: "01",
            title: "Research & UX Planning",
            desc: "Defined user roles, stakeholder requirements, personas, and core user flows for B2B IoT management.",
        },
        {
            step: "02",
            title: "UI/UX Prototyping",
            desc: "Designed wireframes, brand visuals, and high-fidelity interface screens in Figma.",
        },
        {
            step: "03",
            title: "React Development",
            desc: "Developed modular pages with React, Vite, and React Router—including interactive dashboard tabs and authentication flows.",
        },
        ],
        //images of the dashboard and docs pages
        gallery: [
            {
                image: nodesphereDashboard,
                caption: "Interactive Dashboard — Device monitoring and analytics view",
            },
            {
                image: nodesphereDocs,
                caption: "Developer Docs & API — Structured technical documentation",
            },
        ],
        // 5. Results
        results: [
        {
            highlight: "Modular React Architecture",
            desc: "Delivered a structured multi-page web application covering Home, Dashboard, Dev Docs & API, and Case Studies.",
        },
        {
            highlight: "End-to-End Execution",
            desc: "Took the product from initial UX research and Figma prototypes to a responsive, interactive React interface.",
        },
        ],
    },
    {
        id: 2,
        slug: "socotech",
        projectName: "Soco.Tech",
        logo: socotechLogo,
        image: socotechImg,
        projectDesc:
        "A multi-page e-commerce web application built with HTML, CSS, and JavaScript, featuring dynamic shopping cart calculations, localStorage persistence, and a tabbed user account interface.",
        tools: ["HTML", "CSS", "JavaScript"],
        githubUrl: "https://github.com/RemazFG/socotech",
        liveUrl: "",

        // 2. Problem & Target
        problemAndTarget:
        "Online shoppers need a clean, fast, and easy-to-navigate storefront where they can browse tech products, manage their cart without losing items between pages, and access their account details effortlessly. Soco.Tech targets everyday tech buyers looking for a smooth, responsive shopping experience.",

        // 3. Tools & How I Used Them
        toolsUsed: [
        {
            name: "HTML",
            usage: "Structured the multi-page storefront including Home, Product Details, Cart, Login/Signup, and User Account pages.",
        },
        {
            name: "CSS",
            usage: "Designed a unified stylesheet with a sticky header, gradient buttons, responsive forms, and a structured multi-column footer.",
        },
        {
            name: "JavaScript",
            usage: "Built dynamic cart quantity updates, real-time total price calculations, and localStorage data persistence across pages.",
        },
        ],

        // 4. Solution & Work Steps
        solutionSteps: [
        {
            step: "01",
            title: "Sitemap & Page Structure",
            desc: "Planned the core e-commerce user flow and built semantic HTML layouts for product browsing, checkout, and account management.",
        },
        {
            step: "02",
            title: "Visual Identity & Styling",
            desc: "Consolidated styles into a clean CSS system featuring the custom S.T logo, gradient primary buttons, and aligned form tables.",
        },
        {
            step: "03",
            title: "Interactive Cart Logic",
            desc: "Implemented JavaScript functions to sync item quantities, calculate cart totals dynamically, and save cart state using localStorage.",
        },
        ],
        // //images of the cart and account pages
        // gallery: [
        //     {
        //         image: socotechCart,
        //         caption: "Shopping Cart — Dynamic quantity updates and live total calculation",
        //     },
        //     {
        //         image: socotechAccount,
        //         caption: "User Account — Tabbed profile, order history, and saved items",
        //     },
        // ],
        // 5. Results
        results: [
        {
            highlight: "Persistent Cart State",
            desc: "Users can update product quantities and navigate across pages without losing their cart items or totals.",
        },
        {
            highlight: "Cohesive Multi-Page UI",
            desc: "Delivered a consistent, branded e-commerce layout covering storefront, cart, authentication, and tabbed user account views.",
        },
        ],
    },

    {
        id: 3,
        slug: "password-generator",
        projectName: "Password Generator",
        // logo: passwordGenLogo,
        image: passwordGeneratorImg,
        projectDesc:
        "A lightweight, client-side web utility built with HTML, CSS, and JavaScript that generates strong, randomized passwords instantly in the browser.",
        tools: ["HTML", "CSS", "JavaScript"],
        githubUrl: "https://github.com/RemazFG/password-generator",
        liveUrl: "",

        // 2. Problem & Target
        problemAndTarget:
        "Many users reuse weak or predictable passwords because creating strong, random combinations manually is inconvenient. This tool targets everyday internet users and developers who want a fast, private way to generate secure passwords directly in their browser.",

        // 3. Tools & How I Used Them
        toolsUsed: [
        {
            name: "HTML",
            usage: "Created the clean form interface for password length controls, character options, and output display.",
        },
        {
            name: "CSS",
            usage: "Styled a centered, responsive card layout with clear visual hierarchy and interactive button states.",
        },
        {
            name: "JavaScript",
            usage: "Wrote the randomization logic to combine character sets and copy generated passwords to the clipboard.",
        },
        ],

        // 4. Solution & Work Steps
        solutionSteps: [
        {
            step: "01",
            title: "Interface Design",
            desc: "Designed a minimal, distraction-free layout focused on quick password generation and readability.",
        },
        {
            step: "02",
            title: "Generation Algorithm",
            desc: "Built JavaScript logic to randomly assemble uppercase, lowercase, numbers, and symbols based on user preferences.",
        },
        {
            step: "03",
            title: "Usability & Copy Flow",
            desc: "Added instant one-click copy functionality and tested edge cases to ensure reliable output every time.",
        },
        ],

        // 5. Results
        results: [
        {
            highlight: "Instant & Private",
            desc: "Runs 100% client-side with zero backend calls, keeping generated passwords completely private on the user's device.",
        },
        {
            highlight: "Zero Dependencies",
            desc: "Loads instantaneously using pure HTML, CSS, and vanilla JavaScript with a clean, intuitive interface.",
        },
        ],
    },
];