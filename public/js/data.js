const portfolioData = {
  personal: {
    name: "Manaswini N",
    title: "Full Stack Web Developer",
    bio: "I'm a Computer Science student passionate about building modern, responsive, and user-friendly web applications. I enjoy creating real-world projects using JavaScript, React, Node.js, Express, MongoDB, and Python.",
    location: "India (Open to Remote)",
    email: "nagammanaswini@gmail.com",
    github: "https://github.com/NagamManaswini",
    linkedin: "https://www.linkedin.com/in/manaswini-n-436706412/",
    resumeUrl: "assets/resume.txt"
  },
  skills: [
    {
      category: "Frontend",
      items: [
        { name: "HTML5", icon: "fa-brands fa-html5", color: "#e34c26" },
        { name: "CSS3", icon: "fa-brands fa-css3-alt", color: "#264de4" },
        { name: "JavaScript", icon: "fa-brands fa-js", color: "#f7df1e" },
        { name: "TypeScript", icon: "fa-solid fa-code", color: "#3178c6" },
        { name: "Tailwind CSS", icon: "fa-solid fa-wind", color: "#06b6d4" },
        { name: "Bootstrap", icon: "fa-brands fa-bootstrap", color: "#7952b3" }
      ]
    },
    {
      category: "Backend & DB",
      items: [
        { name: "Django", icon: "fa-solid fa-cubes", color: "#092e20" },
        { name: "MongoDB", icon: "fa-solid fa-database", color: "#47a248" },
        { name: "MySQL", icon: "fa-solid fa-server", color: "#00758f" }
      ]
    },
    {
      category: "Programming Languages",
      items: [
        { name: "Python", icon: "fa-brands fa-python", color: "#3776ab" },
        { name: "C", icon: "fa-solid fa-microchip", color: "#a8b9cc" },
        { name: "C++", icon: "fa-solid fa-microchip", color: "#00599c" }
      ]
    },
    {
      category: "Tools & Other",
      items: [
        { name: "Git", icon: "fa-brands fa-git-alt", color: "#f05032" },
        { name: "GitHub", icon: "fa-brands fa-github", color: "#ffffff" },
        { name: "VS Code", icon: "fa-solid fa-laptop-code", color: "#007acc" },
        { name: "Postman", icon: "fa-solid fa-paper-plane", color: "#ff6c37" },
        { name: "MongoDB Compass", icon: "fa-solid fa-compass", color: "#47a248" },
        { name: "JSON", icon: "fa-solid fa-file-code", color: "#f7df1e" }
      ]
    }
  ],
  projects: [
    {
      id: "crm-system",
      title: "Mini CRM Lead Management System",
      description: "Responsive CRM application for managing customer leads with CRUD operations, dashboard analytics, filtering, search, and lead tracking.",
      category: "Full-Stack",
      image: "assets/project1.png",
      tech: ["Python", "Django", "Bootstrap", "MySQL"],
      github: "https://github.com/NagamManaswini/FUTURE_FS_02",

      features: [
        "Complete CRUD operations on customer leads database profiles",
        "Interactive metrics dashboard visualizing conversion ratios and stages",
        "Dynamic query filtering by lead status, source, and sales agent",
        "Search functionality searching email, name, and company records instantly"
      ],
      architecture: "Engineered with a Django backend implementing secure session structures. Integrates a Bootstrap 5 admin view on the client side, storing lead updates in a relational MySQL database."
    },
    {
      id: "tic-tac-toe",
      title: "Responsive Tic-Tac-Toe Game",
      description: "A responsive Tic-Tac-Toe web game built using HTML, CSS, and JavaScript. Players take turns placing X and O on a 3×3 grid, with automatic winner detection, draw detection, score tracking, current turn display, game restart functionality, and score reset options. The game features an interactive UI, winning cell highlighting.",
      category: "Frontend",
      image: "assets/project2.png",
      tech: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
      github: "https://github.com/NagamManaswini/SCT_WD_3",

      features: [
        "Automatic winner checks scanning columns, rows, and diagonals",
        "Active winning cells highlighting using styled animated borders",
        "Real-time scoreboard tracking X wins, O wins, and Draws count",
        "Smooth interactive cell hover scales and reset buttons animations"
      ],
      architecture: "Designed as an optimized static web app. Leverages pure client-side state manipulation to render visual grid arrays, running check win operations on cell interactions without API calls."
    }
  ],
  experience: [
    {
      role: "Full Stack Web Development Intern",
      company: "SkillCraft Technology",
      period: "June 1, 2026 - June 30, 2026",
      description: "Built responsive websites and integrated backend logic during a virtual internship. Designed frontend layouts and custom component libraries."
    }
  ],
  education: [
    {
      degree: "Bachelor of Technology in Computer Science",
      school: "SRM University",
      period: "2024 - 2028",
      description: "Focusing on core software systems, problem solving, competitive programming, AI developments, and full-stack web applications design."
    }
  ]
};

// Export to window object for access in frontend scripts
window.portfolioData = portfolioData;
