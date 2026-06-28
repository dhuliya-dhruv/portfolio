export const profile = {
  name: "Dhruv Dhuliya",
  role: "Full-Stack Software Developer",
  tagline: "I build scalable, high-performance web applications end to end.",
  location: "Ahmedabad, Gujarat, India",
  email: "dhuliyadhruv@gmail.com",
  experienceYears: "5+",
  resume: "/dhruv_dhuliya_resume.pdf",
  socials: {
    linkedin: "https://www.linkedin.com/in/dhuliya-dhruv/",
    github: "https://github.com/dhuliya-dhruv",
  },
};

export const about = [
  "I'm a full-stack developer with 5+ years of professional experience designing, building and shipping web applications across CRM, E-commerce, HRMS, real-time and Web3 domains.",
  "My core strength is the JavaScript/TypeScript ecosystem — React.js, Next.js and Node.js — with a strong focus on building robust RESTful APIs, clean architecture and great user experiences.",
  "I enjoy working across the whole stack: from pixel-level frontend polish to scalable backends with caching, message queues, microservices and cloud deployments.",
  "I actively leverage AI tools like Claude, ChatGPT, GitHub Copilot and Cursor to accelerate development, write better code and ship faster — embracing the AI-first way of building software.",
];

export const stats = [
  { value: "5+", label: "Years Experience" },
  { value: "15+", label: "Projects Delivered" },
  { value: "20+", label: "Technologies" },
  { value: "5+", label: "Domains" },
];

// Brand colors for tech badges (fallback to accent cyan)
export const techColors: Record<string, string> = {
  JavaScript: "#F7DF1E",
  TypeScript: "#3178C6",
  Python: "#4B8BBE",
  HTML5: "#E34F26",
  CSS3: "#1572B6",
  Solidity: "#A78BFA",
  "React.js": "#61DAFB",
  "Next.js": "#E2E8F0",
  "Redux / Toolkit": "#A684FF",
  Recoil: "#4E8EE8",
  "React Query": "#FF4154",
  "Tailwind CSS": "#38BDF8",
  "Material UI": "#3B97FF",
  "Ant Design": "#3C8CFF",
  "shadcn/ui": "#E2E8F0",
  "Styled Components": "#E091B7",
  "Framer Motion": "#F062B6",
  Vite: "#A78BFA",
  "Node.js": "#7CC242",
  "Express.js": "#CBD5E1",
  "Nest.js": "#EA3D63",
  "Socket.io": "#CBD5E1",
  Flask: "#CBD5E1",
  "REST APIs": "#34D399",
  "JWT / Passport": "#FB7185",
  NextAuth: "#38BDF8",
  Swagger: "#9CE84C",
  "NX Monorepo": "#CBD5E1",
  PostgreSQL: "#5B8CE6",
  MySQL: "#5B9BC9",
  MongoDB: "#4DB85A",
  Redis: "#F0594C",
  Firebase: "#FFCA28",
  Mongoose: "#D26B5A",
  Sequelize: "#52B0E7",
  "Drizzle ORM": "#C5F74F",
  Elasticsearch: "#FED10A",
  RabbitMQ: "#FF7A33",
  "Apache Kafka": "#CBD5E1",
  "Apache Pulsar": "#4DA6FF",
  Docker: "#2D9DF5",
  AWS: "#FF9D33",
  "Google Cloud": "#5C9BFF",
  Sentry: "#C285C0",
  PM2: "#A78BFA",
  Husky: "#CBD5E1",
  "Web3.js": "#FF8A4C",
  Ethereum: "#A3ACE0",
  Stripe: "#8B85FF",
  Razorpay: "#4DA1FF",
  Git: "#F0593C",
  Bitbucket: "#3B82F6",
  GitLab: "#FC8A4C",
  Postman: "#FF8A4C",
  JIRA: "#3B82F6",
  Jest: "#E84F4F",
  Playwright: "#45C95A",
  ESLint: "#7B6CF0",
  KafkaJS: "#CBD5E1",
  "Claude (Anthropic)": "#E08B6A",
  "ChatGPT / OpenAI": "#10A37F",
  "GitHub Copilot": "#A371F7",
  Cursor: "#7DA9F7",
  "Gemini API": "#8E7BF8",
};

export function techColor(name: string): string {
  return techColors[name] ?? "#22D3EE";
}

// simple-icons slugs for real brand logos (cdn.simpleicons.org/<slug>)
// Names without a slug fall back to a colored dot.
export const techIcons: Record<string, string> = {
  JavaScript: "javascript",
  TypeScript: "typescript",
  Python: "python",
  HTML5: "html5",
  CSS3: "css3",
  Solidity: "solidity",
  "React.js": "react",
  "Next.js": "nextdotjs",
  "Redux / Toolkit": "redux",
  Recoil: "recoil",
  "React Query": "reactquery",
  "Tailwind CSS": "tailwindcss",
  "Material UI": "mui",
  "Ant Design": "antdesign",
  "shadcn/ui": "shadcnui",
  "Styled Components": "styledcomponents",
  "Framer Motion": "framer",
  Vite: "vite",
  "Node.js": "nodedotjs",
  "Express.js": "express",
  "Nest.js": "nestjs",
  "Socket.io": "socketdotio",
  Flask: "flask",
  "JWT / Passport": "jsonwebtokens",
  Swagger: "swagger",
  "NX Monorepo": "nx",
  PostgreSQL: "postgresql",
  MySQL: "mysql",
  MongoDB: "mongodb",
  Redis: "redis",
  Firebase: "firebase",
  Mongoose: "mongoose",
  Sequelize: "sequelize",
  "Drizzle ORM": "drizzle",
  Elasticsearch: "elasticsearch",
  RabbitMQ: "rabbitmq",
  "Apache Kafka": "apachekafka",
  "Apache Pulsar": "apachepulsar",
  Docker: "docker",
  AWS: "amazonwebservices",
  "Google Cloud": "googlecloud",
  Sentry: "sentry",
  PM2: "pm2",
  "Web3.js": "web3dotjs",
  Ethereum: "ethereum",
  Stripe: "stripe",
  Razorpay: "razorpay",
  Git: "git",
  Bitbucket: "bitbucket",
  GitLab: "gitlab",
  Postman: "postman",
  JIRA: "jira",
  Jest: "jest",
  Playwright: "playwright",
  ESLint: "eslint",
  KafkaJS: "apachekafka",
  "Claude (Anthropic)": "claude",
  "ChatGPT / OpenAI": "openai",
  "GitHub Copilot": "githubcopilot",
  "Gemini API": "googlegemini",
};

export function techIcon(name: string): string | null {
  return techIcons[name] ?? null;
}

export type SkillGroup = { title: string; items: string[] };

export const skills: SkillGroup[] = [
  {
    title: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "HTML5", "CSS3", "Solidity"],
  },
  {
    title: "AI & Dev Tools",
    items: [
      "Claude (Anthropic)",
      "ChatGPT / OpenAI",
      "GitHub Copilot",
      "Cursor",
      "Gemini API",
    ],
  },
  {
    title: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "Redux / Toolkit",
      "Recoil",
      "React Query",
      "Tailwind CSS",
      "Material UI",
      "Ant Design",
      "shadcn/ui",
      "Styled Components",
      "Framer Motion",
      "Vite",
    ],
  },
  {
    title: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "Nest.js",
      "Socket.io",
      "Flask",
      "REST APIs",
      "JWT / Passport",
      "NextAuth",
      "Swagger",
      "NX Monorepo",
    ],
  },
  {
    title: "Database & Caching",
    items: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
      "Firebase",
      "Mongoose",
      "Sequelize",
      "Drizzle ORM",
      "Elasticsearch",
    ],
  },
  {
    title: "Messaging & Streaming",
    items: ["RabbitMQ", "Apache Kafka", "Apache Pulsar"],
  },
  {
    title: "DevOps & Cloud",
    items: ["Docker", "AWS", "Google Cloud", "Sentry", "PM2", "Husky"],
  },
  {
    title: "Web3 & Payments",
    items: ["Web3.js", "Ethereum", "Solidity", "Stripe", "Razorpay"],
  },
  {
    title: "Tools & Testing",
    items: ["Git", "Bitbucket", "GitLab", "Postman", "JIRA", "Jest", "Playwright", "ESLint"],
  },
];

export type Project = {
  title: string;
  blurb: string;
  highlights: string[];
  tech: string[];
};

export const projects: Project[] = [
  {
    title: "Enterprise CRM Platform",
    blurb:
      "A large-scale CRM with role-based access control, activity timelines and automation workflows.",
    highlights: [
      "Built a granular permission module with role-based access control",
      "Automation workflows (e.g. auto-notify admins on new lead creation)",
      "Queue processing & real-time data streaming for heavy workloads",
    ],
    tech: ["React.js", "Node.js", "PostgreSQL", "Redis", "RabbitMQ", "KafkaJS", "Docker"],
  },
  {
    title: "HRMS / Workforce Management",
    blurb:
      "A complete HR suite with scheduling, dashboards, analytics and rich data grids.",
    highlights: [
      "Interactive dashboards and scheduling modules",
      "High-performance data grids for large datasets",
      "Typed, scalable monorepo architecture",
    ],
    tech: ["Next.js", "Nest.js", "TypeScript", "PostgreSQL", "Drizzle ORM"],
  },
  {
    title: "E-commerce Solutions",
    blurb:
      "Customer-facing storefronts with cart, checkout, payments and order management.",
    highlights: [
      "End-to-end cart & checkout flows",
      "Integrated payment gateways (Stripe / Razorpay)",
      "Order tracking & admin management panels",
    ],
    tech: ["React.js", "Node.js", "MongoDB", "Stripe", "Razorpay"],
  },
  {
    title: "Web3 / NFT Marketplace",
    blurb:
      "NFT buying, trading and auction systems on Ethereum with marketplace integrations.",
    highlights: [
      "NFT purchases via MetaMask / Coinbase on Ethereum",
      "Auction system and OpenSea marketplace integration",
      "Event ticketing, chat module & NFT collections",
    ],
    tech: ["Next.js", "Node.js", "Web3.js", "Solidity", "Firebase"],
  },
  {
    title: "Real-time Applications",
    blurb:
      "Chat and live-update features powered by WebSockets and Redis-backed pub/sub.",
    highlights: [
      "Real-time messaging with Socket.io",
      "Redis pub/sub for scalable broadcasting",
      "Presence, typing indicators & live notifications",
    ],
    tech: ["Node.js", "Socket.io", "Redis", "React.js"],
  },
];

export type Experience = {
  role: string;
  company: string;
  period: string;
  points: string[];
};

export const experience: Experience[] = [
  {
    role: "Software Developer",
    company: "ESparkBiz Technologies Pvt Ltd · Ahmedabad",
    period: "2021 – Present",
    points: [
      "5+ years building full-stack applications with React, Next.js, Node.js, Express & Nest.js.",
      "Designed, developed and deployed CRM, E-commerce, HRMS and Web3 web applications.",
      "Built scalable RESTful APIs, caching layers, message queues and microservices.",
      "Participated in code reviews and continuous improvement to raise code quality & performance.",
    ],
  },
];

export const education = {
  degree: "Bachelor of Engineering",
  school: "Atmiya Institute of Technology and Science",
  university: "Gujarat Technological University, Gujarat, India",
  period: "Aug 2017 – June 2021",
};
