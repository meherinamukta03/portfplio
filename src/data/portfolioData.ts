export type SkillCategory =
  | "Languages"
  | "Frontend"
  | "Backend"
  | "Databases"
  | "Hosting"
  | "Tools";

export interface SkillItem {
  name: string;
  category: SkillCategory;
  status: "comfortable" | "learning";
  description: string;
  iconName?: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  category: string;
  image: string;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  liveUrl: string;
  clientRepo?: string;
  keyFeatures: string[];
  challenges: string[];
  futureImprovements: string[];
  date: string;
  role: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period?: string;
}

export const profileData = {
  name: "Meherina Mukta",
  designation: "Aspiring Full-Stack Web Developer",
  shortIntro:
    "Motivated CSE student passionate about full-stack web development. Eager to enhance my skills, gain practical experience, and build user-friendly web applications.",
  goal: "Become a professional Full-Stack Web Developer building scalable, real-world digital solutions that make an impact.",
  careerObjective:
    "Motivated CSE student passionate about full-stack web development. Eager to enhance my skills, gain practical experience, and build user-friendly web applications.",
  educationShort: "CSE Student at Green University of Bangladesh (2025 – Present)",
  interests: ["Programming", "Problem-Solving", "Gardening"],
  languagesSpoken: ["Bangla", "English"],
  avatarUrl: "/images/banner.jpeg",
  bannerUrl: "/images/banner.jpeg",
  resumeUrl: "https://drive.google.com/file/d/1Qjh-crEix4lnkZhVpmp_U2Xm4oADcJ0L/view?usp=sharing",
  resumeDownloadUrl: "/resume.pdf",
  resumePageUrl: "/resume",
  email: "meherinamukta03@gmail.com",
  phone: "+880 1836501075",
  location: "Cumilla, Bangladesh",
  socialLinks: {
    github: "https://github.com/meherinamukta03",
    linkedin: "https://www.linkedin.com/in/meherina-mukta/",
    email: "mailto:meherinamukta03@gmail.com",
    phone: "tel:+8801836501075",
  },
};

export const aboutData = {
  journey:
    "My journey in technology started with a fascination for how lines of code translate into interactive, living software. As a Computer Science and Engineering student at Green University of Bangladesh, I discovered my passion for full-stack web development. I love the entire lifecycle of building products—from designing intuitive frontends with React and Tailwind CSS to architecting resilient server logic and databases with Node.js and MongoDB. Every day, I push myself to learn modern tools like Next.js, sharpening my software craftsmanship through hands-on projects.",
  interests: [
    {
      title: "Programming",
      description:
        "Writing clean, modular, and maintainable code. Exploring modern JavaScript ecosystem, Next.js App Router, and scalable architectural patterns.",
      emoji: "💻",
    },
    {
      title: "Problem-Solving",
      description:
        "Strengthening algorithmic thinking, data structures, and debugging complex software challenges with analytical discipline.",
      emoji: "🧩",
    },
    {
      title: "Gardening",
      description:
        "Cultivating plants and nurturing green spaces. Gardening instills patience, daily attentiveness, and appreciation for organic growth—qualities that directly shape my disciplined approach to coding.",
      emoji: "🌱",
    },
  ],
  personality: [
    { label: "Curious & Continuous Learner", detail: "Constantly experimenting with modern frameworks, design systems, and best practices." },
    { label: "Detail-Oriented", detail: "Passionate about clean component architecture, accessible UI, and snappy user experiences." },
    { label: "Collaborative & Empathetic", detail: "Thrives in team environments, embraces constructive code reviews, and communicates transparently." },
    { label: "Resilient Problem-Solver", detail: "View bugs and roadblocks as valuable opportunities to deepen engineering comprehension." },
  ],
  careerGoals:
    "My immediate goal is to transition into an industry internship or junior full-stack developer role where I can contribute to mission-critical codebases, learn alongside seasoned engineers, and deliver user-centric solutions. Long-term, I aspire to grow into a versatile Senior Full-Stack Engineer and technical architect driving impactful digital products.",
};

export const skillsData: SkillItem[] = [
  // 1. Languages: JavaScript (ES6+), TypeScript, C, Java, SQL
  {
    name: "JavaScript (ES6+)",
    category: "Languages",
    status: "comfortable",
    description: "ES6+, asynchronous programming, closures, DOM manipulation, and promises",
  },
  {
    name: "TypeScript",
    category: "Languages",
    status: "comfortable",
    description: "Static typing, generics, interfaces, strict compiler configuration, and typed components",
  },
  {
    name: "C",
    category: "Languages",
    status: "comfortable",
    description: "Structured programming, pointers, memory allocation, and algorithmic logic",
  },
  {
    name: "Java",
    category: "Languages",
    status: "comfortable",
    description: "Core OOP principles, class hierarchies, and modular software design",
  },
  {
    name: "SQL",
    category: "Languages",
    status: "comfortable",
    description: "Relational queries, table joins, indexes, and database schema design",
  },

  // 2. Frontend: HTML, CSS, React.js, Next.js, Tailwind CSS
  {
    name: "Next.js",
    category: "Frontend",
    status: "comfortable",
    description: "App Router, server components, route handlers, and streaming SSR",
  },
  {
    name: "React.js",
    category: "Frontend",
    status: "comfortable",
    description: "Hooks, functional components, reusable UI architecture, and state management",
  },
  {
    name: "Tailwind CSS",
    category: "Frontend",
    status: "comfortable",
    description: "Utility-first design, dark mode, responsive styling, and modern UI layouts",
  },
  {
    name: "HTML5",
    category: "Frontend",
    status: "comfortable",
    description: "Semantic markup, accessibility (a11y), and standard web structure",
  },
  {
    name: "CSS3",
    category: "Frontend",
    status: "comfortable",
    description: "Modern Flexbox, CSS Grid layouts, animations, and responsive utilities",
  },

  // 3. Backend & Database: Node.js, Express.js, MongoDB
  {
    name: "Node.js",
    category: "Backend",
    status: "comfortable",
    description: "Event-driven runtime, non-blocking I/O, and npm ecosystem",
  },
  {
    name: "Express.js",
    category: "Backend",
    status: "comfortable",
    description: "Routing, middleware architecture, request handling, and REST services",
  },
  {
    name: "MongoDB",
    category: "Backend",
    status: "comfortable",
    description: "NoSQL document collections, CRUD operations, and data aggregation",
  },

  // 4. Databases
  {
    name: "MongoDB",
    category: "Databases",
    status: "comfortable",
    description: "NoSQL document schemas, indexing, and high-performance querying",
  },
  {
    name: "PostgreSQL",
    category: "Databases",
    status: "learning",
    description: "Relational modeling, SQL queries, foreign keys, and transactions",
  },
  {
    name: "MySQL",
    category: "Databases",
    status: "comfortable",
    description: "Structured database tables, schemas, and normalized data storage",
  },

  // 5. Hosting
  {
    name: "Vercel",
    category: "Hosting",
    status: "comfortable",
    description: "Global edge deployment and automated Next.js continuous integration",
  },
  {
    name: "Netlify",
    category: "Hosting",
    status: "comfortable",
    description: "Frontend web hosting, atomic deploys, and continuous Git deployment",
  },

  // 6. Tools & Authentication: Git, GitHub, VS Code, Better Auth, JWT
  {
    name: "Git & GitHub",
    category: "Tools",
    status: "comfortable",
    description: "Version control, feature branches, pull requests, and code collaboration",
  },
  {
    name: "VS Code",
    category: "Tools",
    status: "comfortable",
    description: "Configured extensions, linting, debugging, and terminal productivity",
  },
  {
    name: "Better Auth",
    category: "Tools",
    status: "comfortable",
    description: "Next-generation authentication, session management, and OAuth integrations",
  },
  {
    name: "JWT",
    category: "Tools",
    status: "comfortable",
    description: "JSON Web Tokens, stateless token-based authorization, and secure APIs",
  },
];

export const educationData: EducationItem[] = [
  {
    degree: "B.Sc. in Computer Science and Engineering",
    institution: "Green University of Bangladesh",
    period: "2025 – Present",
  },
];

export const experienceData = [
  {
    title: "Full-Stack Development Projects & Academic Practicum",
    organization: "Green University of Bangladesh / Self-Directed Development",
    period: "2023 – Present",
    type: "Academic & Personal Projects",
    description:
      "Developing end-to-end full-stack web applications to solve practical challenges. Practicing modern development workflows, building responsive user interfaces, and designing robust server backends.",
    points: [
      "Designed and implemented full-stack web applications using Next.js, React, Node.js, Express, and MongoDB.",
      "Applied software engineering principles such as modular component design, state management, and secure API integration.",
      "Collaborated with university peers on engineering assignments, git version-controlled repositories, and technical documentation.",
      "[Open for Internship & Junior Developer Opportunities]",
    ],
    isPlaceholder: true,
  },
];

export const projectsData: ProjectItem[] = [
  {
    id: "easyrent",
    slug: "easyrent",
    title: "EasyRent",
    tagline: "Equipment Rental Marketplace Platform",
    category: "Full-Stack Web Application",
    image: "/projects/easyrent.png",
    date: "2025 – 2026",
    role: "Full-Stack Developer",
    shortDescription:
      "A modern equipment rental marketplace connecting equipment owners with customers, featuring role-based dashboards, booking management, JWT/Better Auth security, and Stripe online payments.",
    fullDescription:
      "EasyRent is a modern equipment rental marketplace that connects equipment owners with customers. Customers can easily explore, search, filter, favorite, and book equipment for specific rental periods, while equipment owners can list gear, manage rental requests, and track business earnings. Built with Next.js (App Router), React, TypeScript, Tailwind CSS, Framer Motion, Express.js, MongoDB, Better Auth, JWT, and Stripe Checkout, the platform delivers role-based dashboards for Customers, Owners, and Admins with end-to-end transaction tracking.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "JWT",
      "Stripe",
    ],
    liveUrl: "https://easy-rent-ivory.vercel.app",
    clientRepo: "https://github.com/meherinamukta03/EasyRent",
    keyFeatures: [
      "Email/password and Google authentication powered by Better Auth with JWT API verification",
      "Role-Based Access Control (RBAC) with dedicated dashboards for Customers, Owners, and Admins",
      "Equipment search by name or location with category, rental type, price, and availability filters",
      "Date-based rental booking workflow with quantity selection, delivery details, and favorites",
      "Secure online checkout and transaction tracking powered by Stripe Payment integration",
      "Owner equipment CRUD, admin listing approval workflows, analytics, and dark/light theme toggle",
    ],
    challenges: [
      "Coordinating Role-Based Access Control (RBAC) and JWT verification across protected Next.js routes and Express.js API endpoints.",
      "Designing a reliable booking and Stripe Checkout payment flow that accurately records transaction status and rental availability.",
      "Building three tailored dashboard experiences (Customer, Owner, Admin) with responsive layouts and smooth Framer Motion transitions.",
    ],
    futureImprovements: [
      "Adding real-time in-app messaging between equipment owners and customers during active rentals.",
      "Implementing automated calendar conflict detection and rental extension requests.",
      "Integrating verified user reviews, equipment damage protection deposits, and downloadable PDF invoices.",
    ],
  },
  {
    id: "kindora",
    slug: "kindora",
    title: "Kindora",
    tagline: "Volunteer Event Management Platform",
    category: "Full-Stack Web Application",
    image: "/projects/kindora.png",
    date: "2025 – Present",
    role: "Full-Stack Developer",
    shortDescription:
      "A platform for discovering, creating, and joining volunteer events with location-based event discovery, attendee management, and Better Auth authentication.",
    fullDescription:
      "Kindora is a modern volunteer event management platform designed to connect passionate volunteers with impactful community causes. Built with Next.js, React, TypeScript, Express, and MongoDB, Kindora enables organizers to create and manage local volunteer drives, track participant registration, and coordinate initiatives. Volunteers can discover events based on location, register with email or Google authentication powered by Better Auth, and join hands for positive social change.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Express.js",
      "MongoDB",
      "Better Auth",
    ],
    liveUrl: "https://kindora-green.vercel.app/",
    clientRepo: "https://github.com/meherinamukta03/kindora",
    keyFeatures: [
      "Location-based volunteer event discovery and category filtering",
      "Event creation, publishing, and attendee capacity management",
      "Interactive event joining workflow with instant confirmation status",
      "Secure email and Google OAuth authentication powered by Better Auth",
      "Responsive, accessible user interface styled with Tailwind CSS",
    ],
    challenges: [
      "Implementing session management and role-based permissions with Better Auth across Next.js and backend services.",
      "Designing location-based event queries and efficient database indexing in MongoDB.",
      "Ensuring optimal user feedback and instant state reactivity when users join or leave volunteer initiatives.",
    ],
    futureImprovements: [
      "Adding digital volunteer hour certificates and recognition badges for active participants.",
      "Integrating real-time chat and discussion boards for registered event participants.",
      "Implementing interactive maps (Mapbox/Leaflet) for visual neighborhood exploration.",
    ],
  },
  {
    id: "fitlog",
    slug: "fitlog",
    title: "FitLog",
    tagline: "Workout Library & Fitness Routine Tracker",
    category: "Health & Fitness Web Application",
    image: "/projects/fitlog.png",
    date: "2025",
    role: "Frontend & Full-Stack Developer",
    shortDescription:
      "A web application for managing and tracking fitness activities. Explore workouts, queue up routines in Today's Plan, and log completed sets.",
    fullDescription:
      "FitLog is a responsive workout library and fitness tracking web application designed to train with intent and log every set. Users can seamlessly browse a curated collection of exercises, view target muscle groups, add workouts to 'Today\'s Plan', mark planned workouts as completed, and save custom workouts for later sessions.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "DaisyUI",
      "React Icons",
      "React Hot Toast",
    ],
    liveUrl: "https://fit-log-assignment-6-omega.vercel.app/",
    clientRepo: "https://github.com/meherinamukta03/fit-log-assignment-6",
    keyFeatures: [
      "Fitness activity management and responsive user interface",
      "Curated workout library with target muscle group indicators and exercise details",
      "Interactive 'Today\'s Plan' manager where users queue up daily exercises",
      "Completed workout status toggle allowing users to mark finished sets",
      "High-contrast dark mode interface built with DaisyUI and Tailwind CSS",
    ],
    challenges: [
      "Managing reactive client state across multiple lists (Today's Plan, Saved Workouts, and Completed Workouts).",
      "Designing a high-contrast dark theme with sharp visual typography optimized for gym screens.",
      "Maintaining state persistence across user interactions while browsing exercises.",
    ],
    futureImprovements: [
      "Adding user account authentication for persistent cross-device workout history storage.",
      "Integrating weekly consistency heatmaps and automated caloric expenditure calculations.",
      "Adding a rest-timer utility between sets with auditory or vibration notifications.",
      "Allowing users to create, customize, and share their own custom exercise routines.",
    ],
  },
  {
    id: "bazardor",
    slug: "bazardor",
    title: "BazarDor",
    tagline: "Daily Grocery & Commodity Price Tracker for Bangladesh",
    category: "Full-Stack Web Application",
    image: "/projects/bazardor.png",
    date: "2025 – 2026",
    role: "Full-Stack Developer",
    shortDescription:
      "A comprehensive daily grocery and commodity price tracker helping citizens monitor current market rates across local Dhaka bazars and compare essential commodity price changes.",
    fullDescription:
      "BazarDor is a localized web application designed to bring daily transparency to kitchen market commodity prices in Bangladesh. By tracking essential groceries including rice, lentils, edible oils, seasonal vegetables, fish, meat, and spices, the platform empowers consumers to view fluctuating rates, calculate price changes, and find the best neighborhood rates.",
    technologies: ["Next.js", "React", "Tailwind CSS", "JavaScript"],
    liveUrl: "https://assignment-7-git-main-mmm-6442.vercel.app/",
    clientRepo: "https://github.com/meherinamukta03/Assignment-7",
    keyFeatures: [
      "Real-time daily commodity price tracking with visual market indicators",
      "Categorized food staples: Rice, Lentils, Oil, Vegetables, Fish, Meat, Dairy, and Spices",
      "Interactive market comparison across Dhaka kitchen markets",
      "Quick category filter and search bar for instant commodity lookups",
      "Clean, modern responsive user interface designed for mobile and desktop shoppers",
    ],
    challenges: [
      "Structuring responsive layout components that handle extensive lists of grocery items seamlessly on small mobile screens.",
      "Implementing efficient client-side filtering by commodity category without lagging the user experience.",
      "Designing clean visual price indicators that clearly convey daily market price changes.",
    ],
    futureImprovements: [
      "Integrating historical 30-day price trend graphs to visualize market inflation patterns.",
      "Adding SMS or WhatsApp daily price alert subscriptions for essential household staples.",
      "Implementing Progressive Web App (PWA) offline caching so shoppers can check saved rates in basement markets.",
      "Expanding coverage beyond Dhaka to major division and district markets across Bangladesh.",
    ],
  },
  {
    id: "news-website",
    slug: "news-website",
    title: "News Website",
    tagline: "Interactive Web Portal & Tech Stack Explorer",
    category: "Content & Tech Platform",
    image: "/projects/news-website.png",
    date: "2024 – 2025",
    role: "Frontend Developer",
    shortDescription:
      "A modern web portal featuring structured categorized content, tech stack exploration, and a responsive reading experience.",
    fullDescription:
      "A clean, responsive web application showcasing technology stacks, project insights, and informative articles. Designed with a clear visual hierarchy, modern cards, and fluid cross-device navigation to deliver high readability and fast performance.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Netlify"],
    liveUrl: "https://darling-froyo-fee2bb.netlify.app/",
    clientRepo: undefined, // Omit GitHub repository link as requested: "Not provided. Do not invent a GitHub URL."
    keyFeatures: [
      "Structured content sections showcasing development technologies and tools",
      "High-performance clean layout deployed on Netlify global CDN",
      "Responsive navigation bar with category links and smooth transitions",
      "Card-based UI layout optimized for fast reading and clear comprehension",
      "Mobile-friendly viewport adaptation across tablets, laptops, and smartphones",
    ],
    challenges: [
      "Ensuring fluid responsive grid adaptation across different viewport widths and mobile aspect ratios.",
      "Optimizing web performance and asset delivery for instant initial page render.",
      "Structuring accessible and clean semantic HTML markup for modern web standards.",
    ],
    futureImprovements: [
      "Integrating live dynamic news feed APIs for real-time article updates.",
      "Adding search indexing and category filtering for instant article discovery.",
      "Implementing user article bookmarking using client-side localStorage.",
      "Adding a public GitHub repository once the open-source client codebase is finalized.",
    ],
  },
];
