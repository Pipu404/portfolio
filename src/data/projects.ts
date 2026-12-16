export type Project = {
  slug: string;
  title: string;
  summary: string;
  highlights: string[];
  role: string;
  tech: string[];
  links: { label: string; href: string }[];
  status: string;
  image?: string;
  // Extra photos shown as thumbnails under the cover.
  gallery?: { src: string; alt: string }[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "knights-realm",
    title: "Knight's Realm — Chess Platform",
    summary:
      "A full chess platform for players, students and coaches, with real-time online play, a computer opponent and structured learning tools.",
    highlights: [
      "Real-time online multiplayer with Socket.IO, plus local and vs-computer play powered by Stockfish",
      "Legal move validation, chess clocks, pawn promotion and checkmate detection with Chess.js",
      "Role-based dashboards for players, students and coaches",
      "Puzzles, homework management, performance analytics and Elo rating tracking",
      "Voice calls between friends during online games over WebRTC, with a TURN relay so calls connect across networks",
      "Real-time in-game chat, online status for friends and shareable challenge links",
      "Phone-first layout with quick pairing, and live in production on Vercel, Render and Neon PostgreSQL",
    ],
    role: "Full-stack developer",
    status: "Featured",
    image: "/projects/knights-realm-cover-v7.webp",
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Socket.IO",
      "Prisma",
      "PostgreSQL",
      "Redis",
      "Stockfish",
      "Chess.js",
      "WebRTC",
    ],
    links: [
      { label: "Live demo", href: "https://www.knightsrealm.app" },
      { label: "GitHub", href: "https://github.com/Pipu404/Knight-s_Realm" },
    ],
    featured: true,
  },
  {
    slug: "swiss-pwa",
    title: "Swiss Tournament PWA",
    summary:
      "A progressive web app that replaces paper pairing sheets at Swiss-system chess tournaments, working alongside the Swiss-Manager pairing engine.",
    highlights: [
      "Section arbiters enter results on their phones, with version checks and safe retries so no result is lost or overwritten",
      "Imports Swiss-Manager pairings (.xls) and blank PGN files and cross-checks every game against its board",
      "Submit, verify and return workflow with reasoned corrections and full round history",
    ],
    role: "Solo project · Full-stack developer",
    status: "Ongoing",
    image: "/projects/swiss-pwa.webp",
    tech: ["Go", "PostgreSQL", "sqlc", "React", "TypeScript", "Vite", "Tailwind CSS", "TanStack Query", "PWA", "Docker"],
    links: [],
  },
  {
    slug: "corehead",
    title: "CoreHead — Intelligent Blog Builder",
    summary:
      "A visual blog-building platform for creating, customising and publishing responsive blog content through an intuitive interface.",
    highlights: [
      "Led the team and coordinated development across frontend and backend",
      "Reusable layout templates: create, edit, delete and publish",
      "Global default and category-specific template assignment",
      "Layout configuration validation and dynamic layout resolution",
    ],
    role: "Team leader & full-stack developer",
    status: "Team lead",
    image: "/projects/corehead-cover-v4.webp",
    tech: ["Next.js", "React", "Tailwind CSS", "Node.js", "Express.js", "Prisma", "PostgreSQL"],
    links: [
      { label: "Frontend", href: "https://github.com/DehamiDiv/corehead-frontend" },
      { label: "Backend", href: "https://github.com/DehamiDiv/CoreHead-Backend" },
    ],
  },
  {
    slug: "swiftdrop",
    title: "SwiftDrop — Parcel Delivery System",
    summary:
      "A parcel delivery and courier management system with customer, courier, dispatcher, merchant and admin portals, built by a 10-member team.",
    highlights: [
      "Built the tracking module end to end: status history table and tracking/history API in Spring Boot",
      "Live parcel tracking over Server-Sent Events, with rate limiting on public tracking and live streams",
      "Receipt PDF downloads, plus customer tracking, delivery history and receipt pages in React + TypeScript",
      "Status-history schema managed with Flyway migrations; the system runs on Docker and Kubernetes",
    ],
    role: "Team member · Tracking module (full-stack)",
    status: "Team project",
    image: "/projects/swiftdrop.webp",
    tech: ["React", "TypeScript", "Vite", "Spring Boot", "Java 21", "PostgreSQL", "Flyway", "SSE", "Leaflet", "Docker", "Kubernetes"],
    links: [
      { label: "Live demo", href: "https://frontend-rbm7.netlify.app" },
      { label: "Frontend", href: "https://github.com/Swiftdrop23/Frontend" },
      { label: "Backend", href: "https://github.com/Swiftdrop23/Backend" },
    ],
  },
  {
    slug: "mushroom-biz",
    title: "Mushroom Biz App",
    summary:
      "A farm management app for a mushroom business that tracks the cost, harvest and profit of every pot set.",
    highlights: [
      "Shop-visit tracking: packets returned and which shops still owe money",
      "Monthly income vs. expense reports, plus spoilage tracking for mould and heat losses",
      "Bilingual (English / Sinhala) with light and dark themes, private accounts and a mobile-friendly UI",
      "Designed and built the whole app solo — planning, frontend, backend and database integration",
    ],
    role: "Solo project · Full-stack developer",
    status: "Solo build",
    image: "/projects/mushroom-biz-landing.webp",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    links: [
      { label: "Live demo", href: "https://mushroom-biz-app.vercel.app" },
      { label: "GitHub", href: "https://github.com/Pipu404/mushroom-biz-app" },
    ],
  },
  {
    slug: "darshez-delights",
    title: "Darshez Delights — Cake Shop Website",
    summary:
      "A live ordering website for a home cake business in Malabe, where customers browse cakes, design their own in 3D and send an order request.",
    highlights: [
      "Custom cake builder with a live 3D cake (Three.js) that customers can turn and slice open",
      "Orders, delivery zones, time slots and a booking calendar that blocks fully booked days",
      "Customer accounts, card and bank-transfer payments, discount codes, reviews and loyalty points",
      "A baker's dashboard for confirming orders and tracking them from baking to delivery",
    ],
    role: "Solo project · Full-stack developer",
    status: "Live",
    image: "/projects/darshez-delights.webp",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Three.js",
      "Supabase",
      "Sanity",
      "Zod",
      "Vitest",
      "Vercel",
    ],
    links: [{ label: "Live demo", href: "https://darshez-delights.vercel.app" }],
  },
  {
    slug: "portfolio",
    title: "Personal Portfolio",
    summary:
      "This site — a responsive, accessible portfolio built from scratch to showcase my projects, skills and experience.",
    highlights: [
      "Light and dark themes, typing animation and scroll-reveal motion that respects reduced-motion settings",
      "Contact form backed by a Next.js API route with zod validation and a spam honeypot",
      "SEO with a generated link-preview image, sitemap and robots.txt; deployed on Vercel",
    ],
    role: "Solo project · Designer & developer",
    status: "Live",
    image: "/projects/portfolio-v2.webp",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Zod", "Vercel"],
    links: [
      { label: "Live demo", href: "https://pipunipiyasooriya.vercel.app" },
      { label: "GitHub", href: "https://github.com/Pipu404/portfolio" },
    ],
  },
  {
    slug: "robotic-pet-dog",
    title: "Robotic Pet Dog",
    summary:
      "An interactive robotic pet dog prototype built as a first-year hardware and embedded systems project, exhibited at FIT EXPO 2025.",
    highlights: [
      "Power supply management for stable power to all components",
      "Touch sensor integration so the robot responds to interaction",
      "Programmed movements with servo motors and microcontrollers",
    ],
    role: "Hardware & embedded developer",
    status: "Hardware",
    image: "/projects/robotic-pet-dog-expo.webp",
    gallery: [
      { src: "/projects/robotic-pet-dog-balcony.webp", alt: "The robotic pet dog on a balcony ledge" },
      { src: "/projects/robotic-pet-dog-garden.webp", alt: "The robotic pet dog outdoors with trees behind it" },
    ],
    tech: ["Arduino", "C/C++", "Sensors", "Servo Motors"],
    links: [{ label: "Demo video", href: "https://www.facebook.com/reel/1319823102834337" }],
  },
];
