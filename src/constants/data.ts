export const SITE_CONFIG = {
  name: "Chirag Sanjay Botkawar",
  title: "Chirag Botkawar — Software Developer",
  description:
    "I build scalable digital products that blend performance, usability, and modern engineering.",
  url: "https://chiragbotkawar.dev",
  email: "chiragbotkawar123@gmail.com",
  phone: "+91 7276490499",
  github: "https://github.com/chiragbotkawar",
  linkedin: "https://www.linkedin.com/in/chiragbotkawar",
  location: "India",
};

export const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "GitHub", href: "#github" },
  { label: "Contact", href: "#contact" },
];

export const STATS = [
  { value: "2+", label: "Years Learning" },
  { value: "10+", label: "Projects Built" },
  { value: "3", label: "Internships" },
  { value: "15+", label: "Technologies" },
];

export const EXPERIENCES = [
  {
    id: "outfyld",
    company: "OUTFYLD",
    role: "Software Developer Intern",
    period: "2024",
    type: "Internship",
    description:
      "Developed robust RESTful APIs powering core product features, improving backend response time by 25% through query optimization and caching strategies.",
    achievements: [
      "Developed RESTful APIs for core product features",
      "Improved API response time by 25% via query optimization",
      "Implemented caching strategies for performance gains",
      "Collaborated with frontend team for seamless integration",
    ],
    tech: ["Node.js", "Express.js", "MongoDB", "REST APIs"],
    color: "#6366f1",
  },
  {
    id: "particle14",
    company: "PARTICLE14",
    role: "Full Stack Developer",
    period: "2023",
    type: "Full-time",
    description:
      "Built and scaled production web applications from scratch, enhanced UI performance across the product, and collaborated closely with cross-functional engineering teams.",
    achievements: [
      "Built scalable full-stack applications in production",
      "Enhanced UI performance, reducing load time significantly",
      "Collaborated with cross-functional engineering teams",
      "Led feature development from design to deployment",
    ],
    tech: ["React.js", "Node.js", "MongoDB", "Express.js", "TypeScript"],
    color: "#8b5cf6",
  },
  {
    id: "excelerate",
    company: "EXCELERATE",
    role: "Project Manager Associate Intern",
    period: "2023",
    type: "Internship",
    description:
      "Coordinated end-to-end SDLC workflows, facilitated cross-functional collaboration across teams, and delivered projects on time with full stakeholder alignment.",
    achievements: [
      "Coordinated full SDLC workflows across project phases",
      "Facilitated cross-functional team collaboration",
      "Delivered projects on schedule with stakeholder alignment",
      "Documented technical requirements and sprint planning",
    ],
    tech: ["Agile", "Scrum", "JIRA", "Confluence"],
    color: "#06b6d4",
  },
];

export const PROJECTS = [
  {
    id: "travel-buddy",
    title: "Travel Buddy Finder",
    tagline: "Connect. Explore. Travel Together.",
    description:
      "A real-time platform for finding compatible travel companions. Features intelligent matching algorithms, interactive maps, live messaging, and a beautiful responsive UI that makes trip planning social and effortless.",
    longDescription:
      "Travel Buddy Finder reimagines how people connect for travel. Built with a real-time architecture using Socket.IO, it enables instant traveler matching based on destinations, dates, and interests. The Google Maps integration provides interactive route planning, while Firebase handles authentication and real-time data sync. The app supports group trip planning, photo sharing, and interest-based recommendations.",
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
      "Firebase",
      "Google Maps API",
    ],
    features: [
      "Real-time traveler matching engine",
      "Interactive Google Maps integration",
      "Live chat & messaging via Socket.IO",
      "Firebase authentication & data sync",
      "Responsive mobile-first UI",
    ],
    metrics: [
      { label: "Response Time", value: "<200ms" },
      { label: "Real-time Sync", value: "99.9%" },
      { label: "Mobile Score", value: "96/100" },
    ],
    github: "https://github.com/chiragbotkawar",
    live: "#",
    color: "#6366f1",
    gradient: "from-indigo-500/20 to-purple-500/20",
    category: "Full Stack",
  },
  {
    id: "expense-manager",
    title: "Intelligent Expense Manager",
    tagline: "Smart Spending. Smarter Saving.",
    description:
      "An AI-powered expense tracking application with dynamic analytics dashboards, smart auto-categorization, budget forecasting, and beautiful data visualizations that turn your spending data into actionable insights.",
    longDescription:
      "The Intelligent Expense Manager goes beyond basic tracking. With TypeScript ensuring type safety across the codebase, Firebase handling real-time updates, and React powering a rich dashboard experience, the app provides instant spending insights. Smart categorization learns from user behavior, while the analytics engine surfaces trends and anomalies in spending patterns.",
    tech: ["React", "TypeScript", "Node.js", "Firebase", "Chart.js"],
    features: [
      "AI-powered smart categorization",
      "Real-time analytics dashboard",
      "Budget forecasting & alerts",
      "Multi-currency support",
      "Export reports as PDF/CSV",
    ],
    metrics: [
      { label: "Categorization Accuracy", value: "94%" },
      { label: "Load Time", value: "<1s" },
      { label: "User Retention", value: "87%" },
    ],
    github: "https://github.com/chiragbotkawar",
    live: "#",
    color: "#8b5cf6",
    gradient: "from-purple-500/20 to-pink-500/20",
    category: "Full Stack",
  },
];

export const SKILLS = {
  Frontend: [
    { name: "React.js", level: 90 },
    { name: "TypeScript", level: 85 },
    { name: "JavaScript", level: 92 },
    { name: "HTML5", level: 95 },
    { name: "CSS3", level: 90 },
    { name: "Tailwind CSS", level: 88 },
    { name: "Redux", level: 80 },
    { name: "Next.js", level: 78 },
  ],
  Backend: [
    { name: "Node.js", level: 87 },
    { name: "Express.js", level: 85 },
    { name: "REST APIs", level: 90 },
    { name: "Python", level: 72 },
    { name: "Java", level: 70 },
    { name: "GraphQL", level: 65 },
  ],
  Database: [
    { name: "MongoDB", level: 85 },
    { name: "MySQL", level: 80 },
    { name: "Firebase", level: 82 },
    { name: "PostgreSQL", level: 68 },
  ],
  Tools: [
    { name: "Git", level: 90 },
    { name: "GitHub", level: 88 },
    { name: "Postman", level: 85 },
    { name: "Docker", level: 65 },
    { name: "VS Code", level: 95 },
    { name: "Figma", level: 70 },
  ],
  Practices: [
    { name: "CI/CD", level: 72 },
    { name: "Agile/Scrum", level: 82 },
    { name: "TDD", level: 68 },
    { name: "Code Review", level: 85 },
    { name: "System Design", level: 75 },
  ],
};

export const TECH_MARQUEE = [
  "React.js",
  "Node.js",
  "TypeScript",
  "MongoDB",
  "Express.js",
  "Firebase",
  "Next.js",
  "Tailwind CSS",
  "Redux",
  "REST APIs",
  "Socket.IO",
  "Git",
  "Docker",
  "Python",
  "JavaScript",
  "MySQL",
];

export const COMMAND_ITEMS = [
  {
    group: "Navigation",
    items: [
      { label: "Go to About", value: "#about", icon: "User" },
      { label: "Go to Experience", value: "#experience", icon: "Briefcase" },
      { label: "Go to Projects", value: "#projects", icon: "Code2" },
      { label: "Go to Skills", value: "#skills", icon: "Zap" },
      { label: "Go to Contact", value: "#contact", icon: "Mail" },
    ],
  },
  {
    group: "Social",
    items: [
      {
        label: "GitHub Profile",
        value: "https://github.com/chiragbotkawar",
        icon: "Github",
        external: true,
      },
      {
        label: "LinkedIn Profile",
        value: "https://www.linkedin.com/in/chiragbotkawar",
        icon: "Linkedin",
        external: true,
      },
      {
        label: "Send Email",
        value: "mailto:chiragbotkawar123@gmail.com",
        icon: "Mail",
        external: true,
      },
    ],
  },
];
