export const personalInfo = {
  name: "Abdul Kaleem Shaik",
  title: "Software Engineer",
  tagline: "Building high-performance backend systems that scale.",
  email: "abdulkaleem.dev@gmail.com",
  phone: "9676745715",
  github: "https://github.com/AbdulKaleemShaik",
  linkedin: "https://www.linkedin.com/in/skabdulkaleem/",
  leetcode: "https://leetcode.com/u/AbdulKaleemShaik/",
  avatarUrl: "https://avatars.githubusercontent.com/u/131956728?v=4",
  summary:
    "Software Engineer with nearly 2 years of experience building scalable REST APIs and full-stack features for SaaS products using the MERN stack (MongoDB, Express.js, React.js, Node.js) with Redux and Hooks. Experienced with Redis caching, JWT and RBAC security, multi-tenant architecture, microservices, AWS Lambda and Docker-based CI/CD. Promoted from intern to Software Engineer within 6 months and received the Shining Star Award twice; strong foundation in data structures and algorithms.",
};

export const stats = [
  { label: "Years Experience", value: "~2" },
  { label: "Features Shipped", value: "10+" },
  { label: "Shining Star Awards", value: "2×" },
  { label: "LeetCode Problems", value: "795+" },
];

export const skills = {
  Languages: ["JavaScript (ES6+)", "TypeScript", "SQL", "Java"],
  Backend: ["Node.js", "Express.js", "REST APIs", "Microservices", "Message Queues (BullMQ)", "JWT", "WebSockets", "Spring Boot"],
  Frontend: ["React.js", "Redux", "React Hooks", "HTML5", "CSS3"],
  Databases: ["MongoDB", "Redis", "MySQL"],
  "Cloud & DevOps": ["AWS (Lambda)", "Docker", "Kubernetes", "CI/CD (GitHub Actions)", "Git", "Linux"],
  Core: ["Data Structures & Algorithms", "OOP", "SOLID Principles"],
};

export const projects = [
  {
    id: 7,
    title: "NotifyFlow: Multi-Tenant Notification Engine",
    description:
      "Multi-channel notification platform delivering in-app (WebSocket), email and webhook notifications per tenant, with async BullMQ queues, a hand-written Redis sliding-window rate limiter and a real-time analytics pipeline.",
    techStack: ["Node.js", "Express", "BullMQ", "Redis", "MongoDB", "WebSockets", "Prometheus", "Docker"],
    highlights: [
      "4-service architecture (API, BullMQ worker, WebSocket server, dashboard) that decouples ingestion from delivery",
      "Protocol Buffers over Redis Pub/Sub, letting WebSocket servers scale horizontally with no shared state",
      "3 delivery channels (in-app, email, signed webhooks) with retries, a dead-letter queue and idempotency",
      "Per-tenant Redis sliding-window rate limiter, refresh-token rotation, Prometheus metrics and Swagger docs",
    ],
    github: "https://github.com/AbdulKaleemShaik/notifyflow",
    live: null,
    featured: true,
    year: "2026",
    category: ["Node.js", "MongoDB", "Redis", "Docker"],
  },
  {
    id: 1,
    title: "BookFlow: Multi-Tenant SaaS Booking Platform",
    description:
      "Multi-tenant booking platform with strict tenant-level data isolation, hierarchical RBAC across 6 roles, slot availability with a waitlist, atomic coupon redemption, and Redis locking that makes simultaneous bookings safe.",
    techStack: ["Node.js", "Express", "React", "MongoDB", "Redis", "Docker", "Kubernetes", "GitHub Actions"],
    highlights: [
      "Strict tenant-level data isolation and hierarchical RBAC across 6 roles",
      "Redis distributed lock (SET NX + Lua release) prevents double-booking; atomic coupon redemption",
      "Redis cache-aside caching with TTLs for service and slot lookups, invalidated on every booking or schedule change",
      "Slot availability logic (staff schedules minus absences, breaks and existing bookings) with a waitlist for fully booked slots",
    ],
    github: "https://github.com/AbdulKaleemShaik/bookflow-saas-booking",
    live: null,
    featured: true,
    year: "2026",
    category: ["Node.js", "MongoDB", "Redis", "Docker"],
  },
  {
    id: 2,
    title: "Agri Connect: Farmer-to-Customer Sales Platform",
    description:
      "Farmer-to-consumer marketplace with catalogue, cart, checkout and order fulfilment. Spring Boot 3 REST API secured with Spring Security + JWT, MySQL with Flyway migrations, and a React frontend.",
    techStack: ["Java", "Spring Boot", "Spring Security", "JWT", "MySQL", "Flyway", "Docker", "React"],
    highlights: [
      "Row locks + optimistic locking eliminate overselling under concurrent checkouts (5 concurrent buyers, exactly 1 order); fixed a MySQL deadlock",
      "Layered Spring Boot REST API with Spring Security JWT auth, role-based access and account lockout",
      "Centralized error handling with @RestControllerAdvice, returning consistent JSON errors and HTTP 409 on lock conflicts",
      "MySQL schema versioned with Flyway migrations; containerized with Docker and automated builds in CI",
    ],
    github: "https://github.com/AbdulKaleemShaik/AgriConnect",
    live: null,
    featured: true,
    year: "2026",
    category: ["Java", "Spring Boot", "Docker"],
  },
  {
    id: 3,
    title: "PlanForce AI: Multi-Agent Strategic Planner",
    description:
      "Next.js app that chains three specialised LLM agents (Planner → Insight → Execution) to turn a problem statement into a structured, consultancy-style execution plan.",
    techStack: ["Next.js", "TypeScript", "Groq Llama 3.3", "Zustand"],
    highlights: [
      "Multi-agent orchestration: each agent builds on the previous agent's structured output",
      "Targeted AI editing of a single report section without regenerating the whole plan",
      "Version history plus export to PDF and DOCX",
    ],
    github: "https://github.com/AbdulKaleemShaik/planforce-ai",
    live: null,
    featured: true,
    year: "2026",
    category: ["Node.js", "TypeScript"],
  },
  {
    id: 4,
    title: "E-Learning Platform",
    description:
      "E-learning platform built with the MERN stack, with course management for instructors, a learning experience for students and admin tools.",
    techStack: ["MongoDB", "Express", "React", "Node.js"],
    highlights: [
      "Role-based access: student, instructor, and admin views",
      "Course creation and management for instructors",
      "Secure authentication and feedback features",
    ],
    github:
      "https://github.com/AbdulKaleemShaik/elearning-platform-mern",
    live: null,
    featured: false,
    year: "2024",
    category: ["Node.js", "MongoDB", "React"],
  },
  {
    id: 5,
    title: "Pastebin Lite",
    description:
      "Lightweight paste-sharing service: create a text paste, share a unique link, and have it expire automatically by time or by view count. Deployed serverless on Vercel.",
    techStack: ["Node.js", "Express", "React", "MongoDB", "Vercel"],
    highlights: [
      "Pastes expire on whichever comes first: time-to-live or maximum view count",
      "RESTful JSON API plus a simple HTML view for sharing",
      "Live demo deployed serverless on Vercel",
    ],
    github: "https://github.com/AbdulKaleemShaik/Pastebin-Lite",
    live: "https://pastebin-lite-mu.vercel.app",
    featured: false,
    year: "2026",
    category: ["Node.js", "MongoDB"],
  },
  {
    id: 6,
    title: "Railway Ticket Booking API",
    description:
      "RESTful Spring Boot API for railway ticket booking: manage trains and stations, book tickets for a train and date, and look up booking details.",
    techStack: ["Java", "Spring Boot", "Spring Data JPA", "MySQL"],
    highlights: [
      "CRUD endpoints for trains and stations",
      "Ticket booking for a specific train and travel date",
      "Booking lookup and history endpoints",
    ],
    github: "https://github.com/AbdulKaleemShaik/RailwayTicketBookingSpringBootAPI",
    live: null,
    featured: false,
    year: "2024",
    category: ["Java", "Spring Boot"],
  },
];

export const experience = [
  {
    company: "Appitsimple Infotek Pvt. Ltd.",
    location: "Ahmedabad, India",
    roles: [
      {
        title: "Software Engineer",
        tech: "Node.js · Express · MongoDB · Redis · React.js · Redux · AWS",
        period: "Jan 2025 – Oct 2026",
        achievements: [
          "Built and shipped 10+ features end-to-end for a SaaS platform: MongoDB schema design, REST APIs in Node.js/Express and React UI with Redux and React Hooks, collaborating with product managers and QA in Agile/Scrum sprints and presenting features in sprint reviews.",
          "Optimized 8+ high-traffic MongoDB aggregation pipelines with compound indexes and projections, eliminating full-collection scans and cutting query time by ~60% (verified via explain()).",
          "Introduced Redis caching for sessions and 15+ high-frequency read APIs, reducing MongoDB reads on those APIs by ~40% and letting the team defer a planned database upgrade.",
          "Designed JWT auth with refresh-token rotation, Redis-backed token blacklisting and granular RBAC, closing privilege-escalation gaps across 3 production apps.",
          "Automated an AWS Lambda job to purge stale MongoDB records, fixing unbounded data growth in production collections.",
          "Removed N+1 query patterns on 10+ MongoDB endpoints by batching lookups into single queries and adding compound indexes, cutting their response times by ~50%.",
          "Developed 4 third-party API integrations to sync data between external platforms and the product, and documented the APIs for the team; unit-tested features against QA test cases, debugged production issues, reviewed teammates' pull requests and supported releases.",
          "Started as an intern, promoted to full-time in 6 months, and received the Shining Star Award twice.",
        ],
      },
    ],
  },
];

export const education = {
  university: "Parul University",
  location: "Vadodara, India",
  degree: "B.Tech in Computer Science",
  cgpa: "8.58/10",
  period: "2021 – 2025",
};

export const certifications = [
  { name: "Oracle Certified Foundations Associate", detail: "Java" },
  { name: "LeetCode", detail: "795+ problems (430 Medium, 85 Hard)" },
  { name: "Shining Star Award", detail: "Received twice at Appitsimple" },
];
