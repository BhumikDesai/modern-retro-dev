/**
 * Central content config — edit everything about the portfolio here.
 * Replace every "REPLACE_ME" placeholder with your real links.
 */

export const profile = {
  name: "Bhumik Desai",
  role: "Computer Science & Engineering Student | AI/ML | Full Stack Developer",
  handle: "FULL_STACK_DEVELOPER()",
  college: "Veer Surendra Sai University of Technology (VSSUT), Burla",
  branch: "Computer Science & Engineering — AI/ML",
  status: "3RD YEAR BTECH STUDENT",
  location: "ODISHA, INDIA",
  mission: "Code. Build. Learn.",
  tagline: "Building. Learning. Shipping.",
  secondaryTagline: "Full Stack Developer | AI/ML Enthusiast | Problem Solver",
  availability:
    "Open to Software Development, Full Stack, AI/ML and Internship Opportunities",
  intro:
    "I’m Bhumik, a Computer Science and Engineering student at VSSUT specializing in AI/ML. I build full-stack applications, explore machine learning, and enjoy solving real-world problems through technology.",
  introSecondary:
    "I have experience working with modern web technologies and backend systems, and I’m continuously improving my DSA, software engineering and AI/ML skills.",
};

export const links = {
  email: "REPLACE_ME@example.com",
  github: "https://github.com/BhumikDesai",
  linkedin: "https://www.linkedin.com/in/bhumik-desai-48096b311/",
  leetcode: "REPLACE_ME_LEETCODE_URL",
  instagram: "https://www.instagram.com/bhumik__desai1508/?hl=en",
  resume: "REPLACE_ME_RESUME_PDF_URL",
};

export const isConfiguredLink = (url: string) => !url.includes("REPLACE_ME");

export type DesignStudy = {
  slug: string;
  title: string;
  description: string;
  previewImage?: string;
  figmaUrl?: string;
};

export const designStudies: DesignStudy[] = [];

export const navItems = [
  { label: "HOME", href: "#home" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "PROJECTS", href: "#projects" },
  ...(designStudies.length > 0 ? [{ label: "DESIGN", href: "#design" }] : []),
  { label: "SKILLS", href: "#skills" },
  { label: "EDUCATION", href: "#education" },
  { label: "CONTACT", href: "#contact" },
];

export const terminalLines = [
  { cmd: "whoami", out: "Bhumik Desai" },
  { cmd: "focus", out: "Full Stack Development + AI/ML" },
  { cmd: "status", out: "Building cool things..." },
];

export type Accent = "grape" | "lemon" | "bubblegum" | "mint" | "tangerine" | "sky";

export const experience: {
  role: string;
  org: string;
  duration: string;
  skills: string[];
  description: string;
  accent: Accent;
}[] = [
  {
    role: "Web Development Intern",
    org: "Internselite",
    duration: "Internship",
    skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Responsive Design"],
    description:
      "Worked on web development projects and gained practical experience building responsive interfaces and working with modern web technologies.",
    accent: "mint",
  },
  {
    role: "Project Incharge",
    org: "Idea Innovation Club, VSSUT",
    duration: "College Activity",
    skills: ["Project Management", "Prototyping", "Team Leadership"],
    description:
      "Led project initiatives inside the innovation club, coordinating teams from idea validation to working prototypes.",
    accent: "lemon",
  },
  {
    role: "Graphic Designing",
    org: "Entrepreneurship Club, VSSUT",
    duration: "College Activity",
    skills: ["Graphic Design", "Branding", "Event Creatives"],
    description:
      "Designed creatives, posters and branding assets for club events and entrepreneurship campaigns.",
    accent: "bubblegum",
  },
];

export const projects: {
  slug: string;
  name: string;
  category: string;
  goal: string;
  role: string;
  tech: string[];
  description: string;
  github: string;
  demo: string;
  accent: Accent;
  previewImage?: string;
}[] = [
  {
    slug: "shopflow",
    name: "ShopFlow",
    category: "E-Commerce Platform",
    goal: "Deliver a complete online shopping flow, from account access and catalog browsing to orders and online payments.",
    role: "Developer",
    tech: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "Razorpay", "Tailwind CSS"],
    description:
      "Full-stack e-commerce platform with authentication, product management, cart, orders and online payment integration.",
    github: "REPLACE_ME_PROJECT_GITHUB_URL",
    demo: "REPLACE_ME_PROJECT_LIVE_URL",
    accent: "grape",
  },
  {
    slug: "petiole",
    name: "Petiole",
    category: "Alumni Mentorship Platform",
    goal: "Connect students with alumni for mentorship, career guidance and professional networking.",
    role: "Developer",
    tech: ["React", "Node.js", "MongoDB", "Express.js"],
    description:
      "An alumni mentorship platform designed to connect students with alumni for guidance, networking and career opportunities.",
    github: "REPLACE_ME_PROJECT_GITHUB_URL",
    demo: "REPLACE_ME_PROJECT_LIVE_URL",
    accent: "sky",
  },
  {
    slug: "smart-ambulance-routing",
    name: "Smart Ambulance Routing System",
    category: "Emergency Tech",
    goal: "Find efficient routes that can help reduce emergency response time.",
    role: "Developer",
    tech: ["React", "Node.js", "Maps API", "Routing"],
    description:
      "A smart routing solution designed to identify efficient ambulance routes and reduce emergency response time.",
    github: "REPLACE_ME_PROJECT_GITHUB_URL",
    demo: "REPLACE_ME_PROJECT_LIVE_URL",
    accent: "bubblegum",
  },
  {
    slug: "smart-bin-iot",
    name: "Smart Bin IoT",
    category: "IoT / Cloud",
    goal: "Monitor waste-bin capacity and help improve collection efficiency.",
    role: "Developer",
    tech: ["IoT", "AWS IoT Core", "Python", "Sensors"],
    description:
      "An IoT-based smart waste management system for monitoring waste-bin capacity and improving collection efficiency.",
    github: "REPLACE_ME_PROJECT_GITHUB_URL",
    demo: "REPLACE_ME_PROJECT_LIVE_URL",
    accent: "mint",
  },
  {
    slug: "smart-schedule-management",
    name: "Smart Schedule Management System",
    category: "Productivity Web App",
    goal: "Make academic and personal schedules easier to organize in one place.",
    role: "Developer",
    tech: ["React", "Node.js", "MongoDB"],
    description:
      "A scheduling platform designed to organize academic and personal schedules efficiently.",
    github: "REPLACE_ME_PROJECT_GITHUB_URL",
    demo: "REPLACE_ME_PROJECT_LIVE_URL",
    accent: "tangerine",
  },
  {
    slug: "sustainability-team-eternum",
    name: "Sustainability Project — Team Eternum",
    category: "Sustainability / Hackathon",
    goal: "Use technology to address practical environmental challenges.",
    role: "Developer",
    tech: ["Web Development", "IoT", "Data"],
    description:
      "A sustainability-focused project developed to address real-world environmental challenges using technology.",
    github: "REPLACE_ME_PROJECT_GITHUB_URL",
    demo: "REPLACE_ME_PROJECT_LIVE_URL",
    accent: "lemon",
  },
];

export const skills: { title: string; accent: Accent; items: string[] }[] = [
  {
    title: "Languages",
    accent: "bubblegum",
    items: ["C", "C++", "Python", "JavaScript"],
  },
  {
    title: "Frontend",
    accent: "sky",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Tailwind CSS",
      "Vite",
      "React Leaflet",
    ],
  },
  {
    title: "Backend",
    accent: "mint",
    items: ["Node.js", "Express.js", "REST APIs", "JWT Authentication"],
  },
  {
    title: "Databases",
    accent: "lemon",
    items: ["MongoDB", "MongoDB Atlas", "PostgreSQL", "SQL"],
  },
  {
    title: "Core CS",
    accent: "tangerine",
    items: [
      "Data Structures & Algorithms",
      "OOP",
      "Operating Systems",
      "Computer Networks",
      "DBMS",
    ],
  },
  {
    title: "Tools & Cloud",
    accent: "grape",
    items: [
      "Git",
      "GitHub",
      "Postman",
      "AWS",
      "Google Cloud",
      "VS Code",
      "Vercel",
      "Render",
      "Railway",
    ],
  },
];

export const education = {
  institution: "Veer Surendra Sai University of Technology (VSSUT), Burla",
  degree: "B.Tech in Computer Science & Engineering (AI/ML)",
  status: "3rd Year",
  location: "Burla, Odisha, India",
  coursework: [
    "Data Structures & Algorithms",
    "Object Oriented Programming",
    "Operating Systems",
    "Computer Networks",
    "Database Management Systems",
    "Machine Learning",
    "Artificial Intelligence",
  ],
};

export const achievements: { title: string; accent: Accent }[] = [
  { title: "Participated in hackathons and startup competitions", accent: "lemon" },
  { title: 'Worked on alumni mentorship platform "Petiole"', accent: "mint" },
  { title: "Worked on sustainability-focused projects", accent: "sky" },
  { title: "Experience with full-stack development", accent: "bubblegum" },
  { title: "Web development internship experience", accent: "grape" },
  {
    title: "Active involvement in college innovation/entrepreneurship activities",
    accent: "tangerine",
  },
];

export const blogPosts: { title: string; excerpt: string; url: string; accent: Accent }[] = [
  {
    title: "How I Built a Full Stack E-Commerce Application",
    excerpt:
      "Architecture, auth, cart state and payment integration lessons from building ShopFlow end to end.",
    url: "REPLACE_ME_BLOG_URL",
    accent: "lemon",
  },
  {
    title: "Understanding JWT Authentication",
    excerpt:
      "What tokens actually are, where to store them, and how to keep protected routes genuinely protected.",
    url: "REPLACE_ME_BLOG_URL",
    accent: "mint",
  },
  {
    title: "My Journey from Web Development to AI/ML",
    excerpt:
      "How shipping web apps made learning machine learning far more intuitive than starting from theory.",
    url: "REPLACE_ME_BLOG_URL",
    accent: "bubblegum",
  },
  {
    title: "DSA Preparation as a CSE Student",
    excerpt:
      "A practical, non-overwhelming routine for building problem-solving strength alongside coursework.",
    url: "REPLACE_ME_BLOG_URL",
    accent: "sky",
  },
  {
    title: "Building and Deploying MERN Applications",
    excerpt:
      "From local dev to production on Vercel, Render and Railway — env vars, builds and gotchas.",
    url: "REPLACE_ME_BLOG_URL",
    accent: "grape",
  },
];
