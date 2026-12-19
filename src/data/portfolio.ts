
/**
 * Bhumik Desai — Portfolio Content Configuration
 * File: src/data/portfolio.ts
 *
 * Keep all portfolio content here.
 * Replace placeholder links before publishing.
 */

// ==========================================
// PROFILE
// ==========================================

export const profile = {
  name: "Bhumik Desai",

  role: "Full Stack Developer | AI/ML | Software Engineer",

  handle: "BUILDING_REAL_WORLD_SOLUTIONS()",

  college: "Veer Surendra Sai University of Technology (VSSUT), Burla",

  branch: "Computer Science & Engineering — AI/ML",

  status: "3RD YEAR B.TECH STUDENT",

  location: "ODISHA, INDIA",

  mission: "Think. Build. Automate.",

  tagline: "Developer. Problem Solver. Builder.",

  secondaryTagline:
    "Full Stack Development | AI/ML | Low-Code Automation",

  availability:
    "Open to Software Development, Full Stack, AI/ML and SDE Internship Opportunities",

  intro:
    "Hey, I'm Bhumik Desai — a Computer Science and Engineering student specializing in AI/ML at VSSUT, Burla. I enjoy building practical software products, developing full-stack applications and turning ideas into working solutions.",

  introSecondary:
    "From building AI-powered applications like PrepAI Studio to developing MERN applications and automating business workflows using Zoho Creator and Deluge, I love exploring technology that solves real-world problems.",
};

// ==========================================
// SOCIAL LINKS
// ==========================================

export const links = {
  email: "REPLACE_ME_EMAIL",

  github: "https://github.com/BhumikDesai",

  linkedin:
    "https://www.linkedin.com/in/bhumik-desai-48096b311/",

  leetcode: "REPLACE_ME_LEETCODE_URL",

  instagram:
    "https://www.instagram.com/bhumik__desai1508/",

  resume: "/resume.pdf",
};

export const isConfiguredLink = (url: string) =>
  Boolean(url) &&
  !url.includes("REPLACE_ME") &&
  url.trim().length > 0;

// ==========================================
// DESIGN STUDIES
// ==========================================

export type DesignStudy = {
  slug: string;
  title: string;
  description: string;
  previewImage?: string;
  figmaUrl?: string;
};

export const designStudies: DesignStudy[] = [];

// ==========================================
// NAVIGATION
// ==========================================

export const navItems = [
  { label: "HOME", href: "#home" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "PROJECTS", href: "#projects" },

  ...(designStudies.length > 0
    ? [{ label: "DESIGN", href: "#design" }]
    : []),

  { label: "SKILLS", href: "#skills" },
  { label: "EDUCATION", href: "#education" },
  { label: "ACHIEVEMENTS", href: "#achievements" },
  { label: "CONTACT", href: "#contact" },
];

// ==========================================
// DEVELOPER TERMINAL
// ==========================================

export const terminalLines = [
  {
    cmd: "whoami",
    out: "Bhumik Desai | Full Stack Developer",
  },
  {
    cmd: "education",
    out: "CSE AI/ML @ VSSUT Burla",
  },
 
  {
    cmd: "goal",
    out: "Building software that solves real problems",
  },
];

// ==========================================
// ACCENT COLORS
// ==========================================

export type Accent =
  | "grape"
  | "lemon"
  | "bubblegum"
  | "mint"
  | "tangerine"
  | "sky";

// ==========================================
// PROFESSIONAL EXPERIENCE
// ==========================================

export const experience: {
  role: string;
  org: string;
  duration: string;
  skills: string[];
  description: string;
  accent: Accent;
  image?: string;
  certificate?: string;
}[] = [
  {
  role: "Winter Intern",
  org: "Zoho Corporation",
  duration: "Dec 2026 – Present",
  skills: [
    "Zoho Creator",
    "Deluge",
    "Workflow Automation",
    "Business Logic",
    "Application Development",
  ],
  description:
    "Building low-code business applications using Zoho Creator. Designing forms, reports, dashboards and automated workflows while implementing business logic and translating requirements into working solutions.",
  accent: "mint",
  image: "Screenshot 2026-12-20 030544.png",
  certificate: "/certificates/zoho-certificate.pdf",
},

{
  role: "Web Development Intern",
  org: "InternsElite",
  duration: "Dec 2025 – Feb 2026",
  skills: [
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "JWT Authentication",
    "Payment Integration",
  ],
  description:
    "Built a full-stack e-commerce application using React, Node.js, Express and MongoDB. Implemented authentication, authorization and payment gateway integration.",
  accent: "grape",
  image: "Screenshot 2026-12-20 031117.png",
  certificate: "/certificates/internselite-certificate.pdf",
},

  {
  role: "Intern",
  org: "SAIL Rourkela",
  duration: "JUNE-JULY",
  skills: [
    "Machine Learning",
    "Project Management",
    "Team Coordination",
    "Leadership",
    "Problem Solving",
  ],
  description:
    "Gained exposure to Machine Learning concepts and practical applications while developing project management, team coordination and leadership skills. Learned how technology-driven solutions can address real-world industrial challenges.",
  accent: "lemon",
  image: "Screenshot 2026-12-20 031805.png",
  certificate: "/certificates/sail-certificate.pdf",
},
  {
  role: "Graphic Designer",
  org: "Entrepreneurship Club, VSSUT",
  duration: "Club Activity",
  skills: [
    "Graphic Design",
    "Figma",
    "Photoshop",
    "Event Creatives",
    "Visual Branding",
  ],
  description:
    "Designed posters, event creatives and branding materials for entrepreneurship initiatives and college events. Developed creative design, visual communication and teamwork skills.",
  accent: "bubblegum",
  image: "Screenshot 2026-12-20 032503.png",
},

{
  role: "Web Developer & ML Contributor",
  org: "Enigma Club, VSSUT",
  duration: "Technical Club",
  skills: [
    "Web Development",
    "Frontend Development",
    "Machine Learning",
    "Team Collaboration",
    "Problem Solving",
  ],
  description:
    "Explored web development and machine learning through technical club activities and collaborative projects. Strengthened development skills, technical knowledge and teamwork while contributing to technology-driven initiatives.",
  accent: "sky",
  image: "Screenshot 2026-12-20 032613.png",
},
];

// ==========================================
// PROJECTS
// ==========================================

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

  // 1. PREPAI STUDIO
  {
    slug: "prepai-studio",

    name: "PrepAI Studio",

    category: "AI-Powered Career Preparation Platform",

    goal:
      "Help students prepare for placements through AI-powered resume analysis and career preparation tools.",

    role: "Full Stack Developer",

    tech: [
      "React.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Gemini AI",
      "Cloudinary",
      "JWT",
      "Tailwind CSS",
    ],

    description:
      "Developing an AI-powered career preparation platform featuring resume uploads, resume parsing, ATS scoring and AI-generated resume feedback. Built backend services using TypeScript, Node.js, MongoDB and Gemini AI, with Cloudinary for resume storage. The platform also includes interfaces for AI assistance, aptitude practice, CGPA tools and job discovery.",

    github: "https://github.com/BhumikDesai/prepai-studio",

    demo: "REPLACE_ME_PREPAI_LIVE_URL",
    previewImage: "Screenshot 2026-03-25 124941.png",

    accent: "grape",
  },

  // 2. SHOPFLOW
  {
    slug: "shopflow",

    name: "ShopFlow",

    category: "Full Stack E-Commerce Platform",

    goal:
      "Build an online shopping experience covering authentication, product discovery, cart management and checkout.",

    role: "Full Stack Developer",

    tech: [
      "React.js",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Razorpay",
      "Tailwind CSS",
    ],

    description:
      "Developed a MERN stack e-commerce application with user authentication, product management, shopping cart, order handling and payment integration. Implemented REST APIs, backend services and database operations, with frontend and backend deployment experience.",

    github: "https://github.com/BhumikDesai/bhumiks-shopflow-ecommerce",

    demo: "https://bhumiks-shopflow-ecommerce-12.onrender.com/login",

    accent: "mint",
     previewImage: "Screenshot 2026-12-20 013932.png",
  },

  // 3. PETIOLE
  

  // 4. ZOHO EVENT MANAGEMENT
  {
  slug: "service-booking-management-system",

  name: "Service Booking Management System",

  category: "Low-Code Application & Workflow Automation",

  goal:
    "Streamline local service bookings, mechanic assignments, customer management, and payment tracking through a centralized platform.",

  role: "Zoho Creator Developer",

  tech: [
    "Zoho Creator",
    "Deluge",
    "Workflow Automation",
    "Form Design",
    "Business Logic",
    "Dashboard & Reports",
  ],

  description:
    "Developed a Service Booking Management System using Zoho Creator to manage customer profiles, mechanic registrations, service requests, mechanic assignments, and payment records. Implemented structured booking workflows, visiting fee management, 10% platform commission tracking, and an administrative dashboard to simplify service operations and improve booking management.",

  github: "https://github.com/BhumikDesai/service-booking-system",

  demo: "",

  accent: "bubblegum",
  previewImage: "Screenshot 2026-12-20 012340.png",
},

  // 5. SMART BIN
  {
  slug: "eady-food-app",

  name: "Eady – Food Ordering App UI/UX Design",

  category: "UI/UX Design & Food Tech",

  goal:
    "Design an intuitive and visually appealing food ordering app that provides users with a smooth food discovery and ordering experience.",

  role: "UI/UX Designer",

  tech: [
    "Figma",
    "UI/UX Design",
    "Wireframing",
    "Prototyping",
    "Mobile App Design",
    "User-Centered Design",
  ],

  description:
    "Designed the UI/UX for Eady, a food ordering application focused on delivering a seamless and engaging user experience. Created visually appealing interfaces for food discovery, menu browsing, and ordering, with intuitive navigation and modern layouts to make the overall ordering journey simple and user-friendly.",

  github: "",

  demo: "https://www.figma.com/proto/IOi9W2JzilblKNKLqX4iz1/eady?node-id=0-1&t=1dSxctLPzSe89Oa5-1",

  accent: "lemon",
  previewImage: "Screenshot 2026-12-20 024743.png",
},

{
  slug: "nike-airmax-ui",

  name: "Nike Air Max – E-Commerce UI/UX Design",

  category: "UI/UX Design & E-Commerce",

  goal:
    "Design a modern and visually engaging sneaker shopping interface that showcases Nike Air Max products and delivers a premium online shopping experience.",

  role: "UI/UX Designer & Frontend Developer",

  tech: [
    "Figma",
    "UI/UX Design",
    "HTML",
    "CSS",
    "JavaScript",
    "Responsive Web Design",
    "Product Showcase Design",
  ],

  description:
    "Designed a sleek and modern Nike Air Max sneaker shopping interface featuring a premium dark theme, bold typography, product-focused visuals, and minimalist navigation. Focused on creating an engaging landing page with product highlights, pricing, promotional content, and an intuitive Add to Cart experience to deliver a stylish and user-friendly e-commerce interface.",

  github: "",

  demo: "https://www.figma.com/proto/0wrlIwcKg4VtNwH8vdEdaX/Untitled?t=JA3nIoSVNFosW3sX-1",

  accent: "lemon",
  previewImage: "Screenshot 2026-12-20 023517.png",
},
  // 6. TEAM ETERNUM
  {
  slug: "team-eternum",

  name: "EcoTrack – Personal Climate Credit System",

  category: "Sustainability & Climate Innovation",

  goal:
    "Encourage sustainable habits by rewarding eco-friendly actions with Climate Credits and promoting measurable environmental impact.",

  role: "Project Contributor & Developer",

  tech: [
    "React",
    "TypeScript",
    "Tailwind CSS",
    "ShadCN UI",
    "OpenStreetMap",
    "Nominatim API",
    "OSRM",
    "QR Code Integration",
    "Browser GPS & Camera APIs",
  ],

  description:
    "Collaborated with Team Eternum to build EcoTrack, a reward-based sustainability platform developed for HackNITR. The platform converts eco-friendly activities such as walking, public transport usage, tree plantation, and plastic bottle recycling into Climate Credits. Features include a sustainability dashboard, estimated CO₂ reduction tracking, activity history, streaks, road-distance calculations, staged tree plantation verification, and recycling verification using vendor machine codes. The project aims to encourage long-term sustainable behavior through positive reinforcement and gamification.",

  github: "https://github.com/madhusailesh/Team_Eternum",

  demo: "https://team-codesprinters.vercel.app/",

  accent: "tangerine",
  previewImage: "Screenshot 2026-12-20 014830.png",
},
];

// ==========================================
// TECHNICAL SKILLS
// ==========================================

export const skills: {
  title: string;
  accent: Accent;
  items: string[];
}[] = [

  {
    title: "Programming Languages",

    accent: "bubblegum",

    items: [
      "C",
      "C++",
      "Python",
      "JavaScript",
      "TypeScript",
    ],
  },

  {
    title: "Frontend Development",

    accent: "sky",

    items: [
      "HTML5",
      "CSS3",
      "React.js",
      "Tailwind CSS",
      "Vite",
      "React Leaflet",
    ],
  },

  {
    title: "Backend Development",

    accent: "mint",

    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Authentication",
      "Multer",
      "Cloudinary",
    ],
  },

  {
    title: "Databases",

    accent: "lemon",

    items: [
      "MongoDB",
      "MongoDB Atlas",
      "PostgreSQL",
      "SQL",
    ],
  },

  {
    title: "AI & Machine Learning",

    accent: "grape",

    items: [
      "Gemini API",
      "NumPy",
      "Pandas",
      "Data Preprocessing",
      "Machine Learning",
      "Resume Parsing",
      "AI Integration",
    ],
  },

  {
    title: "Low-Code & Automation",

    accent: "tangerine",

    items: [
      "Zoho Creator",
      "Deluge",
      "Workflow Automation",
      "Form Automation",
      "Business Process Automation",
    ],
  },

  {
    title: "Core Computer Science",

    accent: "bubblegum",

    items: [
      "Data Structures & Algorithms",
      "Object Oriented Programming",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },

  {
    title: "Tools & Cloud",

    accent: "sky",

    items: [
      "Git",
      "GitHub",
      "Postman",
      "VS Code",
      "AWS",
      "Google Cloud",
      "Vercel",
      "Render",
      "Railway",
    ],
  },
];

// ==========================================
// EDUCATION
// ==========================================

export const education = {
  institution:
    "Veer Surendra Sai University of Technology (VSSUT), Burla",

  degree:
    "B.Tech in Computer Science & Engineering (AI/ML)",

  status: "3rd Year",

  location: "Burla, Odisha, India",

  coursework: [
    "Data Structures & Algorithms",
    "Object Oriented Programming",
    "Operating Systems",
    "Computer Networks",
    "Database Management Systems",
    "Artificial Intelligence",
    "Machine Learning",
  ],
};

// ==========================================
// ACHIEVEMENTS
// ==========================================


export const achievements: {
  title: string;
  accent: Accent;
}[] = [
  {
    title:
      "Registered Industrial Design — Smart Bin (Set), Design No. 491097-001, Patent Office, Government of India. Co-registrant in a team of 7.",
    accent: "lemon",
  },
  {
    title:
      "Google Cloud Arcade Champion (2026) — Earned 95 points.",
    accent: "sky",
  },
  {
    title:
      "1st Prize — Startup Idea Competition, FTBI, NIT Rourkela.",
    accent: "mint",
  },
  {
    title:
      "Selected for HackNITR, NIT Rourkela — Among the top 10 teams from VSSUT.",
    accent: "grape",
  },
  {
    title:
      "Machine Learning Workshop Certificate — Techfest, IIT Bombay (December 2025).",
    accent: "bubblegum",
  },
  {
    title:
      "Data Science and Python Bootcamp Certification — CodeWithHarry (2026).",
    accent: "tangerine",
  },
  {
    title:
      "Solved 80+ problems on LeetCode.",
    accent: "sky",
  },
];


// ==========================================
// BLOG POSTS
// Keep this export because existing blog
// components may depend on its structure.
// ==========================================

export const blogPosts: {
  title: string;
  excerpt: string;
  readingTime: number;
  accent: Accent;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}[] = [

  {
    title: "Building PrepAI Studio",

    excerpt:
      "My experience building an AI-powered resume analysis and career preparation platform.",

    readingTime: 3,

    accent: "grape",

    sections: [
      {
        heading: "The idea",

        paragraphs: [
          "PrepAI Studio is designed to help students improve their placement preparation through AI-powered resume analysis and career tools.",
          "The goal is to combine practical software engineering with generative AI to create a useful student-focused platform.",
        ],
      },

      {
        heading: "Building the backend",

        paragraphs: [
          "The backend uses TypeScript, Node.js, Express and MongoDB. Resume uploads and storage are handled using Multer and Cloudinary.",
          "Gemini AI services are used to generate resume analysis and feedback.",
        ],
      },

      {
        heading: "What I learned",

        paragraphs: [
          "Building PrepAI helped me understand how to connect AI services with a full-stack application, structure backend services and handle uploaded documents.",
        ],
      },
    ],
  },

  {
    title: "Building Full Stack Applications",

    excerpt:
      "Lessons from developing frontend interfaces, backend APIs and database-driven applications.",

    readingTime: 3,

    accent: "mint",

    sections: [
      {
        heading: "Frontend and backend",

        paragraphs: [
          "A full-stack application requires more than a good interface. The frontend, backend and database must work together to deliver a consistent user experience.",
        ],
      },

      {
        heading: "API development",

        paragraphs: [
          "Working with Node.js and Express helped me understand API design, request handling, authentication and database operations.",
        ],
      },

      {
        heading: "Deployment",

        paragraphs: [
          "Deploying applications using platforms such as Vercel, Render and Railway helped me understand production configuration and environment variables.",
        ],
      },
    ],
  },

  {
    title: "Exploring Low-Code Development with Zoho",

    excerpt:
      "Learning how application logic and workflow automation can simplify business processes.",

    readingTime: 2,

    accent: "sky",

    sections: [
      {
        heading: "Working with Zoho Creator",

        paragraphs: [
          "Zoho Creator provides a low-code environment for building applications using forms, reports and workflows.",
        ],
      },

      {
        heading: "Deluge and automation",

        paragraphs: [
          "Working with Deluge helps implement application logic, automate workflows and manage records based on business requirements.",
        ],
      },
    ],
  },
];
