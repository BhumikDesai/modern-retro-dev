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

export const blogPosts: {
  title: string;
  excerpt: string;
  readingTime: number;
  accent: Accent;
  sections: { heading: string; paragraphs: string[] }[];
}[] = [
  {
    title: "How I Built a Full Stack E-Commerce Application",
    excerpt:
      "Architecture, auth, cart state and payment integration lessons from building ShopFlow end to end.",
    readingTime: 3,
    accent: "lemon",
    sections: [
      {
        heading: "Start with the complete journey",
        paragraphs: [
          "An online store is a chain of connected moments: discovering a product, adding it to a cart, signing in, placing an order and confirming payment. Planning that flow first makes it easier to decide what each screen and API needs to do.",
          "For a project like ShopFlow, the catalog, cart, account, order and payment areas each have a clear responsibility. Keeping those boundaries understandable makes changes safer as the app grows.",
        ],
      },
      {
        heading: "Keep the cart predictable",
        paragraphs: [
          "A cart is shared state, not just a number beside an icon. Each item needs a product identifier, quantity and price, and updates should be reflected consistently wherever the cart appears. The server should verify prices and availability before an order is created.",
        ],
      },
      {
        heading: "Treat payment as a separate step",
        paragraphs: [
          "A payment provider should handle sensitive card details. The application can create an order, request a payment session and then confirm the result using a trusted server-side callback. A success screen alone is not proof that a payment succeeded.",
          "The main lesson: make the happy path smooth, but design for cancelled payments, retries and unclear network results too.",
        ],
      },
    ],
  },
  {
    title: "Understanding JWT Authentication",
    excerpt:
      "What tokens actually are, where to store them, and how to keep protected routes genuinely protected.",
    readingTime: 3,
    accent: "mint",
    sections: [
      {
        heading: "What a token does",
        paragraphs: [
          "A JSON Web Token (JWT) is a compact, signed set of claims. An application can use it to identify a signed-in user and check facts such as when the token expires. A signature helps detect changes; it does not encrypt the token's contents.",
          "That means private information and secrets should never be placed in a token payload. Anyone who receives a token can usually read its encoded claims.",
        ],
      },
      {
        heading: "Protect the whole request",
        paragraphs: [
          "A page hiding a button is not access control. The server must validate the token and check whether the signed-in person is allowed to perform the requested action every time protected data is requested.",
          "Tokens should have a limited lifetime, be sent only over HTTPS and be handled carefully in logs, error messages and browser storage.",
        ],
      },
      {
        heading: "Choose storage deliberately",
        paragraphs: [
          "There is no storage choice without trade-offs. Secure, HTTP-only cookies reduce direct access from JavaScript but require attention to cross-site request protections. Browser storage is convenient, but a script injection could expose its contents.",
          "The useful habit is to choose a strategy for the app's risks, keep token lifetimes short and never treat a decoded token as proof until its signature and claims have been verified.",
        ],
      },
    ],
  },
  {
    title: "My Journey from Web Development to AI/ML",
    excerpt:
      "How shipping web apps made learning machine learning far more intuitive than starting from theory.",
    readingTime: 2,
    accent: "bubblegum",
    sections: [
      {
        heading: "Build a strong base first",
        paragraphs: [
          "Web development and machine learning share a useful foundation: breaking a large problem into smaller pieces, working with data and checking whether the result behaves as expected. Building interfaces and APIs makes those ideas concrete.",
        ],
      },
      {
        heading: "Connect the model to a real need",
        paragraphs: [
          "A model is only one part of a useful product. Someone needs to provide input, the application needs to validate it, and the result needs to be presented in a way that helps a person decide what to do next.",
          "Thinking about that full experience turns machine learning from an isolated experiment into a feature that can be tested and improved.",
        ],
      },
      {
        heading: "Learn by shipping small steps",
        paragraphs: [
          "A practical way to explore AI/ML is to start with a small question, prepare a clear dataset, build a baseline and measure its results. Then connect the experiment to a simple interface and learn from how it performs.",
          "Keeping each step small makes it easier to understand both the engineering and the model, while leaving room to improve one part at a time.",
        ],
      },
    ],
  },
  {
    title: "DSA Preparation as a CSE Student",
    excerpt:
      "A practical, non-overwhelming routine for building problem-solving strength alongside coursework.",
    readingTime: 2,
    accent: "sky",
    sections: [
      {
        heading: "Practice one idea at a time",
        paragraphs: [
          "Data structures and algorithms become easier to retain when practice is focused. Pick one topic, review the core idea, then solve a few problems that use it in different ways instead of rushing through a long list.",
        ],
      },
      {
        heading: "Make the reasoning visible",
        paragraphs: [
          "Before coding, describe the input, expected output and a straightforward solution. Then look for repeated work or unnecessary memory use. Writing down the time and space complexity helps turn an accepted answer into an understood one.",
          "If a problem is difficult, a small example or a diagram can reveal what changes at each step.",
        ],
      },
      {
        heading: "Review instead of restarting",
        paragraphs: [
          "Keep short notes on the key idea, the mistake that was easy to make and how to recognize a similar problem. Revisit those notes after a few days and try the problem again without looking at the solution.",
          "A steady routine that fits around classes is more useful than an intense schedule that cannot last.",
        ],
      },
    ],
  },
  {
    title: "Building and Deploying MERN Applications",
    excerpt:
      "From local dev to production on Vercel, Render and Railway — env vars, builds and gotchas.",
    readingTime: 3,
    accent: "grape",
    sections: [
      {
        heading: "Keep each part understandable",
        paragraphs: [
          "A MERN app usually has a React interface, an Express and Node.js API, and a MongoDB database. Keeping the API responsible for validation and data access makes it easier to change the interface without weakening the rules around stored information.",
        ],
      },
      {
        heading: "Prepare configuration for production",
        paragraphs: [
          "Local settings and production settings are different. Database URLs, API origins and signing secrets belong in the host's environment settings, not in source files or public frontend code. Use separate values for local development and the deployed service.",
          "Before launch, confirm the frontend points at the deployed API and that the API can reach its database from the hosting environment.",
        ],
      },
      {
        heading: "Deploy in small checks",
        paragraphs: [
          "Build and test the interface and API separately, then deploy them in an order that leaves a working endpoint for the frontend. A health check can confirm the API is alive, while logs help identify missing configuration or failed database connections.",
          "After deployment, try the main user journey against the live services. A green deploy message is a starting point; a real request and response confirm the pieces are connected.",
        ],
      },
    ],
  },
];
