import { Project, Service, TechnicalSkill, ProfessionalSkill, SocialLink } from '../types';

export const personalInfo = {
  name: "Pardeep Sharma",
  logoLetter: "P",
  role: "Full-Stack Developer",
  titles: [
    "Full-Stack Developer",
    "Web Developer"
  ],
tagline: "I build responsive and user-friendly web applications using modern frontend and backend technologies. Constantly learning, building projects, and improving my skills as a Full-Stack Web Developer.",
  about: {
  heading: "Full-Stack Web Developer",

  p1: "I am an aspiring Full-Stack Web Developer passionate about building modern, responsive, and user-friendly web applications.",

  p2: "I work with HTML, CSS, JavaScript, Tailwind CSS, React.js, Next.js, Node.js, and Express.js, along with databases like MongoDB, PostgreSQL, and MySQL.",

  p3: "I have built personal projects involving REST APIs, authentication, database integration, application deployment, and AI chatbot integration using the Groq API.",

  p4: "I enjoy solving problems, exploring new technologies, and continuously improving my development skills while building practical web applications."
},
  contact: {
    email: "pardeepkaushik80776@gmail.com",
    phone: "+91 8930880776",
    phoneDisplay: "+91 8930880776",
    location: "Cheeka, Haryana, India",
    availability: "Available for Projects & Full-time Roles"
  }
};

export const socialLinks: SocialLink[] = [
  {
    name: "Facebook",
    url: "https://www.facebook.com/profile.php?id=100055138940403",
    icon: "Facebook",
    username: "Pardeep Sharma",
    color: "#1877F2"
  },
  {
    name: "Instagram",
    url: "https://instagram.com/pardeepkaushik_1",
    icon: "Instagram",
    username: "@pardeepkaushik_1",
    color: "#E1306C"
  },
  {
    name: "WhatsApp",
    url: "https://wa.me/918930880776?text=Hi,%20pardeep!",
    icon: "WhatsApp",
    username: "+91 8930880776",
    color: "#25D366"
  },
  {
    name: "Telegram",
    url: "https://t.me/pardeepkaushik_1",
    icon: "Send",
    username: "@pardeepkaushik_1",
    color: "#229ED9"
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/pardeep-kaushik-152193452/",
    icon: "Linkedin",
    username: "Pardeep Sharma",
    color: "#0077B5"
  }
];

export const servicesData: Service[] = [
{
  id: "web-dev",
  title: "Full-Stack Web Development",
  description: "I build responsive and interactive web applications using React.js, Next.js, Node.js, and Express.js with database integration.",
  icon: "Code",
  features: [
    "Responsive UI development",
    "REST API integration",
    "Backend and database integration",
    "Authentication and deployment"
  ]
},
  {
    id: "ui-ux",
    title: "UI/UX Design",
    description: "I design clean, user-friendly interfaces with a strong focus on layout color, and usability - creating experiences that feel intuitive across every screen.",
    icon: "Palette",
    features: [
      "Human-centered modern layouts",
      "Consistent color palettes & typography",
      "Accessible & high-contrast themes",
      "Wireframing & interactive prototypes"
    ]
  },
  {
    id: "responsive",
    title: "Responsive Design",
    description: "I make sure every website works seamlessly across mobile, tablet and desktop, so users get a consistent experience no matter what device they're on.",
    icon: "Smartphone",
    features: [
      "Mobile-first adaptable architecture",
      "Cross-browser & cross-device compatibility",
      "Fluid typography & elastic spacing",
      "Touch-friendly gestures & navigation"
    ]
  }
];

export const technicalSkills: TechnicalSkill[] = [
  // Frontend
  {
    name: "HTML5",
    level: "Expert",
    percentage: 90,
    icon: "FileCode",
    color: "#e34c26",
    category: "frontend",
    shortTag: "HTML"
  },
  {
    name: "CSS3",
    level: "Expert",
    percentage: 85,
    icon: "Palette",
    color: "#264de4",
    category: "frontend",
    shortTag: "CSS"
  },
  {
    name: "JavaScript",
    level: "Expert",
    percentage: 75,
    icon: "Code2",
    color: "#f7df1e",
    category: "frontend",
    shortTag: "JS"
  },
  {
    name: "React.js",
    level: "Expert",
    percentage: 75,
    icon: "Atom",
    color: "#00d8ff",
    category: "frontend",
    shortTag: "React"
  },
  {
    name: "Tailwind CSS",
    level: "Expert",
    percentage: 88,
    icon: "Layers",
    color: "#38bdf8",
    category: "frontend",
    shortTag: "Tailwind"
  },

  // Backend
  {
    name: "Node.js",
    level: "Expert",
    percentage: 75,
    icon: "Server",
    color: "#22c55e",
    category: "backend",
    shortTag: "Node"
  },
  {
    name: "Express.js",
    level: "Expert",
    percentage: 72,
    icon: "Server",
    color: "#38bdf8",
    category: "backend",
    shortTag: "Express"
  },

  // Tools
  {
    name: "Git & GitHub",
    level: "Expert",
    percentage: 82,
    icon: "GitBranch",
    color: "#f43f5e",
    category: "tools",
    shortTag: "Git"
  },
  {
    name: "Vite Build Tool",
    level: "Expert",
    percentage: 80,
    icon: "Flame",
    color: "#a855f7",
    category: "tools",
    shortTag: "Vite"
  },
  {
    name: "Postman / DevTools",
    level: "Expert",
    percentage: 84,
    icon: "Wrench",
    color: "#f97316",
    category: "tools",
    shortTag: "Tools"
  },
  {
    name: "Google AI Studio",
    level: "Familiar",
    percentage: 60,
    icon: "Sparkles",
    color: "#4285f4",
    category: "tools",
    shortTag: "AI Studio"
  },
  {
    name: "Replit",
    level: "Familiar",
    percentage: 60,
    icon: "Wrench",
    color: "#f26207",
    category: "tools",
    shortTag: "Replit"
  },
  {
    name: "VS Code",
    level: "Familiar",
    percentage: 60,
    icon: "Code2",
    color: "#007acc",
    category: "tools",
    shortTag: "VS Code"
  },
  {
    name: "Next.js",
    level: "Familiar",
    percentage: 60,
    icon: "Code2",
    color: "#ffffff",
    category: "frontend",
    shortTag: "Next.js"
  },
  {
    name: "REST API",
    level: "Familiar",
    percentage: 60,
    icon: "Globe",
    color: "#10b981",
    category: "backend",
    shortTag: "REST API"
  },
  {
    name: "MongoDB",
    level: "Familiar",
    percentage: 60,
    icon: "Database",
    color: "#47a248",
    category: "backend",
    shortTag: "MongoDB"
  },
  {
    name: "PostgreSQL",
    level: "Familiar",
    percentage: 60,
    icon: "HardDrive",
    color: "#4169e1",
    category: "backend",
    shortTag: "PostgreSQL"
  },
  {
    name: "MySQL",
    level: "Familiar",
    percentage: 60,
    icon: "HardDrive",
    color: "#00758f",
    category: "backend",
    shortTag: "MySQL"
  },
  {
    name: "Redis",
    level: "Familiar",
    percentage: 60,
    icon: "Boxes",
    color: "#d82c20",
    category: "backend",
    shortTag: "Redis"
  },
  {
    name: "JWT Authentication",
    level: "Familiar",
    percentage: 60,
    icon: "Server",
    color: "#7c3aed",
    category: "backend",
    shortTag: "JWT"
  },
  {
    name: "Netlify",
    level: "Familiar",
    percentage: 60,
    icon: "Globe",
    color: "#00c7b7",
    category: "devops",
    shortTag: "Netlify"
  },
  {
    name: "Vercel",
    level: "Familiar",
    percentage: 60,
    icon: "Globe",
    color: "#ffffff",
    category: "devops",
    shortTag: "Vercel"
  },
  {
    name: "Render",
    level: "Familiar",
    percentage: 60,
    icon: "Globe",
    color: "#46e3b7",
    category: "devops",
    shortTag: "Render"
  },
  {
    name: "Cloudinary",
    level: "Familiar",
    percentage: 60,
    icon: "HardDrive",
    color: "#3448c5",
    category: "cloud",
    shortTag: "Cloudinary"
  },
  {
    name: "Neon",
    level: "Familiar",
    percentage: 60,
    icon: "HardDrive",
    color: "#00e599",
    category: "cloud",
    shortTag: "Neon"
  },
  {
    name: "TiDB",
    level: "Familiar",
    percentage: 60,
    icon: "HardDrive",
    color: "#e54d42",
    category: "cloud",
    shortTag: "TiDB"
  },
  {
    name: "MongoDB Atlas",
    level: "Familiar",
    percentage: 60,
    icon: "Database",
    color: "#00ed64",
    category: "cloud",
    shortTag: "MongoDB Atlas"
  }
];

export const professionalSkills: ProfessionalSkill[] = [
  {
    name: "Creativity",
    percentage: 75,
    color: "#06b6d4",
    description: "Translating innovative ideas into functional visual components"
  },
  {
    name: "Communication",
    percentage: 65,
    color: "#3b82f6",
    description: "Active listener with clear conceptual explanations"
  },
  {
    name: "Problem Solving",
    percentage: 70,
    color: "#10b981",
    description: "Debugging logic hurdles and refining algorithmic flows"
  },
  {
    name: "Team Work",
    percentage: 80,
    color: "#8b5cf6",
    description: "Cooperative, receptive to feedback, and collaborative"
  }
];

export const projectsData: Project[] = [
  {
    id: "geocountrypedia",
    title: "Geocountrypedia",
    category: "Countries info.",
    description: "A responsive country information website built to help users explore countries, view important details. It focuses on a smooth user experience, easy navigation, and visually appealing layouts that make discovering global information simple and enjoyable.",
    liveUrl: "https://geocountrypedia.netlify.app/",
    tags: ["HTML", "CSS", "JavaScript", "REST Countries API", "UI/UX"],
    features: [
      "Explore comprehensive data for all global countries",
      "Interactive search, region filters, and instant sorting",
      "Detailed modal insights with flags, currencies, and maps",
      "Fully responsive mobile and desktop layout"
    ],
    gradient: "from-cyan-500/20 via-blue-500/10 to-transparent",
    accentColor: "#06b6d4",
    iconName: "Globe"
  },
  {
    id: "indianholidays",
    title: "Indian Holidays Calendar",
    category: "Calender",
    description: "This project is a modern holiday and event calendar designed to organize important dates in a clear and attractive interface. It helps users track upcoming events, and enjoy a simple planning experience through clean design,and easy accessibility.",
    liveUrl: "https://indianholidays.netlify.app/",
    tags: ["JavaScript", "Calendar System", "CSS Grid", "Event Filters"],
    features: [
      "National, cultural, and regional Indian holiday list",
      "Monthly & annual interactive view with date picker",
      "Countdown timer to upcoming gazetted festivals",
      "Clean visual cards with color-coded categories"
    ],
    gradient: "from-amber-500/20 via-orange-500/10 to-transparent",
    accentColor: "#f59e0b",
    iconName: "Calendar"
  },
  {
    id: "muviztv",
    title: "MuvizTV Movie App",
    category: "movie app",
    description: "A stylish movie discovery platform that lets users browse trending films, explore details, and enjoy a cinematic browsing experience. The interface is designed to feel modern and intuitive, making it easy to discover movies.",
    liveUrl: "https://muviztv.netlify.app",
    tags: ["java script", "TMDB API", "Cinematic UI", "Search & Filters"],
    features: [
      "Live trending movies and top-rated TV series feed",
      "Rich movie overviews with ratings, cast, and trailers",
      "Instant keyword search with poster carousels",
      "Cinematic dark-mode aesthetic with smooth hover animations"
    ],
    gradient: "from-rose-500/20 via-purple-500/10 to-transparent",
    accentColor: "#f43f5e",
    iconName: "Film"
  },
  {
    id: "amazonclone",
    title: "Amazon Clone",
    category: "E-Commerce UI",
    description: "A responsive e-commerce storefront inspired by Amazon. Features interactive product catalogs, real-time shopping cart management, price calculations, customer reviews, and intuitive multi-category browsing.",
    liveUrl: "https://myshopon.netlify.app/",
    tags: ["JavaScript", "CSS Grid", "Cart State", "E-Commerce UI"],
    features: [
      "Dynamic product showcase with search, filters, and star ratings",
      "Interactive shopping cart with live subtotal calculation",
      "Category navigation and featured deal banners",
      "Fully responsive mobile and desktop layout"
    ],
    gradient: "from-amber-500/25 via-yellow-500/10 to-transparent",
    accentColor: "#f59e0b",
    iconName: "ShoppingCart"
  },
  {
  id: "employee-management",
  title: "Employee Management System",
  category: "Full-Stack Web App",
  description: "A full-stack employee management application designed to manage employee records, departments, attendance, and salary details with an interactive dashboard.",
  liveUrl: "https://employees-management-syst.vercel.app/",
  tags: [
    "React.js",
    "Node.js",
    "Express.js",
    "PostgreSQL",
    "REST API",
    "Tailwind CSS"
  ],
  features: [
    "Employee and department management",
    "Attendance tracking",
    "Salary management",
    "Interactive dashboard with statistics",
    "JWT-based admin authentication",
    "REST API and database integration"
  ],
  gradient: "from-violet-500/25 via-purple-500/10 to-transparent",
  accentColor: "#8b5cf6",
  iconName: "Users"
},
  {
  id: "voting-app",
  title: "Online Voting System",
  category: "Full-Stack Web App",
  description: "A full-stack online voting application that allows users to register, verify their email, and participate in elections securely. Includes admin management and an AI-powered chatbot using the Groq API.",
  liveUrl: "https://voting-app-delta.vercel.app/",
  tags: [
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "JWT Authentication",
    "Groq API"
  ],
  features: [
    "User registration and email OTP verification",
    "Secure login with JWT authentication",
    "Admin management of users, candidates, and elections",
    "Voting and election management",
    "AI-powered chatbot using Groq API",
    "Profile and image management"
  ],
  gradient: "from-blue-500/25 via-indigo-500/10 to-transparent",
  accentColor: "#6366f1",
  iconName: "Vote"
},

];
