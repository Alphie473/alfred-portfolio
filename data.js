// Developer Portfolio Data Configuration
// Updated to Software Development Student & mysterious education section!

const portfolioData = {
  personalInfo: {
    name: "Alfred Kiptoo",
    username: "Alphie473",
    role: "Software Developer",
    tagline: "Passionate Software Development student crafting responsive web applications, backend workflows, and clean digital tools.",
    location: "Kenya (Available for Remote / Internships)",
    email: "kipsangalfred237@gmail.com",
    phone: "+254 729 204 645",
    github: "https://github.com/Alphie473",
    linkedin: "https://linkedin.com/in/alfred-kiptoo",
    status: "Software Development Student | Open for Roles",
    experienceYears: "Student",
    projectsCount: "3+",
    commitsCount: "Active GitHub",
  },

  about: {
    summary: `I am an aspiring **Software Developer** with a focus on building modern, functional web applications. I love transforming ideas into working code—from responsive front-end interfaces to structured backend logic and database workflows.`,
    highlights: [
      "Software Development student dedicated to full-stack web technologies.",
      "Hands-on experience building CRUD applications, e-commerce workflows, and interactive dashboards.",
      "Focused on writing clean, maintainable code and building practical digital solutions."
    ]
  },

  skillCategories: [
    {
      name: "Frontend Development",
      icon: "fa-code",
      skills: [
        { name: "JavaScript (ES6+) / React", level: 85, category: "Frontend" },
        { name: "HTML5 / CSS3 / Responsive Layouts", level: 92, category: "Frontend" },
        { name: "Tailwind CSS / UI Components", level: 82, category: "Frontend" },
        { name: "DOM Manipulation & State Management", level: 85, category: "Frontend" }
      ]
    },
    {
      name: "Backend & Databases",
      icon: "fa-server",
      skills: [
        { name: "Node.js / Express Fundamentals", level: 80, category: "Backend" },
        { name: "RESTful API Integration & CRUD Operations", level: 85, category: "Backend" },
        { name: "SQL & Database Schema Design", level: 82, category: "Database" },
        { name: "Python Programming", level: 78, category: "Backend" }
      ]
    },
    {
      name: "Tools & Workflows",
      icon: "fa-cloud-upload-alt",
      skills: [
        { name: "Git & GitHub Version Control", level: 88, category: "DevOps" },
        { name: "VS Code & Developer Tools", level: 90, category: "Tools" },
        { name: "UI/UX & Wireframing", level: 80, category: "Design" }
      ]
    }
  ],

  projects: [
    {
      id: "project-1",
      title: "Review Tracker Dashboard",
      category: "Full-Stack",
      featured: true,
      tagline: "Interactive dashboard system to capture, aggregate, and analyze user feedback in real time.",
      description: "Developed an interactive dashboard system engineered to capture, aggregate, and analyze customer feedback. Designed data workflows to process ratings into actionable metrics and built structured database schemas to manage CRUD operations for status-tracking pipelines.",
      tags: ["JavaScript", "Full-Stack", "Database Schemas", "CRUD Pipelines", "Analytics Dashboard"],
      githubUrl: "https://github.com/Alphie473",
      liveUrl: "#",
      gradient: "linear-gradient(135deg, #00F2FE 0%, #4FACFE 100%)",
      metrics: "Centralized feedback aggregation & real-time rating processing.",
      features: [
        "Data workflows processing customer ratings into centralized metrics.",
        "Structured database schemas handling full CRUD status-tracking pipelines.",
        "Interactive analytics UI for tracking customer feedback in real time."
      ]
    },
    {
      id: "project-2",
      title: "Quickbite Food Ordering Platform",
      category: "Full-Stack",
      featured: true,
      tagline: "Dynamic e-commerce food ordering platform simulating seamless checkout and cart management.",
      description: "Built a dynamic, end-to-end web application simulating a modern e-commerce ordering workflow. Engineered a responsive front-end interface for menu browsing and cart management, alongside backend state handling for checkout validation.",
      tags: ["JavaScript", "E-Commerce", "Cart State Management", "UI/UX", "Backend Logic"],
      githubUrl: "https://github.com/Alphie473",
      liveUrl: "#",
      gradient: "linear-gradient(135deg, #b224ef 0%, #7579ff 100%)",
      metrics: "Seamless menu browsing & cart state management workflow.",
      features: [
        "Responsive front-end interface for dynamic food menu browsing and cart management.",
        "State management for real-time order tracking and interactive item updates.",
        "Structured backend data handling for checkout validation and order summaries."
      ]
    },
    {
      id: "project-3",
      title: "Personal Developer Portfolio",
      category: "Frontend",
      featured: true,
      tagline: "Custom personal portfolio website showcasing technical projects, workflows, and contacts.",
      description: "Designed and deployed a custom personal portfolio website ('alfred-portfolio') to present software projects, technical skills, and development experience with clean typography and responsive layouts.",
      tags: ["HTML5", "CSS3", "JavaScript", "Git & GitHub", "Responsive Design"],
      githubUrl: "https://github.com/Alphie473",
      liveUrl: "#",
      gradient: "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)",
      metrics: "Cross-device responsive design with version-controlled Git workflow.",
      features: [
        "Optimized layout structures for cross-device responsiveness and modern dark UI.",
        "Integrated version control and deployment pipelines via Git and GitHub.",
        "Interactive CLI terminal emulator and custom theme switcher."
      ]
    }
  ],

  experiences: [
    {
      period: "Ongoing",
      role: "Software Development Studies",
      company: "Independent & Applied Learning",
      location: "Kenya",
      description: "Focusing on Software Engineering fundamentals, web application architecture, database management, and hands-on full-stack development.",
      achievements: [
        "Building practical software applications including e-commerce platforms and analytics dashboards.",
        "Managing version-controlled code repositories using Git & GitHub.",
        "Continuously mastering modern web frameworks, API design, and clean UI engineering."
      ]
    }
  ],

  terminalCommands: {
    help: "Available commands: bio, skills, projects, contact, socials, experience, clear, theme",
    bio: "Alfred Kiptoo (Alphie473) | Software Developer. Passionate about web engineering, backend workflows, and building clean digital tools.",
    skills: "Frontend: HTML, CSS, JavaScript, React, Tailwind | Backend & DB: Node.js, Express, SQL, Python | Tools: Git, GitHub, VS Code",
    projects: "Featured Projects: 1. Review Tracker Dashboard | 2. Quickbite Food Ordering Platform | 3. Personal Developer Portfolio",
    contact: "Email: kipsangalfred237@gmail.com | Phone: +254729204645 | GitHub: https://github.com/Alphie473",
    socials: "GitHub: https://github.com/Alphie473",
    experience: "Software Development student actively crafting full-stack web applications and interactive projects.",
    theme: "Usage: Type 'theme cyan', 'theme purple', 'theme green', or 'theme gold' to switch accent styles!"
  }
};
