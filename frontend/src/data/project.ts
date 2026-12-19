export interface TechCategory {
  frontend: string[];
  backend: string[];
  databaseAndDevOps: string[];
}

export interface ProjectVisualization {
  id: string;
  label: string;
  settings: string[];
}

export interface ProjectMapStyle {
  id: string;
  label: string;
}

export interface ProjectCityCoverage {
  id: string;
  label: string;
  country: string;
  useApi: boolean;
}

export interface ProjectDataSource {
  name: string;
  type: string;
  status: string;
}

export interface ProjectItems {
  id: string;
  number: string;
  year: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  image: string;
  techCategorized: TechCategory;
  allTech: string[];
  challenges: string;
  architectureDetails: string;
  apiOrSocketHighlights: string[];
  features: string[];
  accomplishments: string[];
  liveUrl: string;
  githubUrl: string;
  visualizations?: ProjectVisualization[];
  heatmapGradients?: string[];
  mapStyles?: ProjectMapStyle[];
  cityCoverage?: ProjectCityCoverage[];
  appRoutes?: { path: string; label: string }[];
  dataSources?: ProjectDataSource[];
  envVariables?: string[];
  demoCredentials?: { email: string; password: string };
}

export const PROJECTS: ProjectItems[] = [
  {
    id: "skillgauge-platform",
    number: "01",
    year: "2026",
    title: "SkillGauge",
    subtitle: "AI Assessment, Video Interview & Resume Analyzer Platform",
    category: "Full-Stack • AI & LLM • Assessments & Hiring Analytics",
    description:
      "A B2B + B2C technical hiring platform featuring proctored AI video interviews with live speech transcription, an AI resume builder & ATS analyzer with PDF parsing and Vision OCR, and configurable server-timed coding / MCQ / written assessments with Redis-cached hiring analytics.",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop",
    techCategorized: {
      frontend: [
        "Next.js (App Router)",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "MediaRecorder + Live Speech Transcription",
        "Monaco Editor + React Hook Form",
        "Recharts",
      ],
      backend: [
        "Node.js",
        "Express.js",
        "Gemini / OpenAI APIs",
        "PDF Parsing & Vision OCR",
        "RESTful API Integration",
        "Middleware Authentication (JWT)",
        "Nodemailer Email + Redis Cached Analytics",
      ],
      databaseAndDevOps: [
        "PostgreSQL",
        "Redis",
        "Prisma ORM",
        "SSLCOMMERZ Payments",
        "Swagger UI + Vitest",
        "Vercel Deployment",
      ],
    },
    allTech: [
      "Express.js",
      "Next.js",
      "PostgreSQL",
      "Redis",
      "Gemini / OpenAI",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Prisma ORM",
      "SSLCOMMERZ",
      "Monaco Editor",
      "Recharts",
    ],
    challenges:
      "Enforcing 5-minute interview timers and face/noise anti-cheat checks during live MediaRecorder capture while scoring transcripts via LLM with deterministic rubric fallback—and combining PDF parsing with Vision OCR for reliable 0–100 ATS scoring and rule-based fallback.",
    architectureDetails:
      "Utilizes Next.js App Router for server-rendered shells and client-side timed exam, media capture, and interview hooks. Assessment lifecycles, server-enforced clocks, LLM interview scoring, ATS resume analysis, and payments flow through unified Express.js + Prisma service layers backed by PostgreSQL with Redis-cached analytics.",
    apiOrSocketHighlights: [
      "API Route: POST /assessments/:id/attempts/start — start server-timed attempt with expiry clock",
      "API Route: GET /attempts/:id/time — server-authoritative remaining time + auto-submit",
      "API Route: GET /assessments/:id/report — Redis-cached rankings, question performance + CSV export",
      "API Route: POST /interviews/:id/sessions/:sessionId/review — LLM transcript scoring with rubric fallback",
      "API Route: GET /payments — payment history with live transaction status (PAID / PENDING / FAILED)",
    ],
    features: [
      "Proctored AI video interviews with MediaRecorder, live speech transcription, 5-minute timers, and face/noise anti-cheat checks",
      "LLM-powered transcript scoring with deterministic rubric fallback and hiring recommendations",
      "AI resume builder & ATS analyzer using PDF parsing and Vision OCR for 0–100 scoring and job-match gap analysis",
      "AI bullet-point and cover-letter rewrites backed by reliable rule-based fallback",
      "Configurable timed assessments with server-enforced clocks, anti-cheating logs, and auto-submit on expiry",
      "Redis-cached analytics tracking question performance for candidate rankings and hiring insights",
      "Role-based dashboards (Candidate / Recruiter / Company / Admin) with full RBAC + company join codes",
      "Problem bank, practice arena, and online compiler with coding, MCQ, and written questions",
      "SSLCOMMERZ credit packages with idempotent callbacks, payment history, and automated email notifications",
    ],
    accomplishments: [
      "Engineered proctored AI video interviews with MediaRecorder and live speech transcription, enforcing 5-minute timers and face/noise anti-cheat checks while scoring transcripts via LLM with rubric fallback.",
      "Built an AI resume builder and ATS analyzer using PDF parsing and Vision OCR to deliver 0–100 scoring, job-match gap analysis, and bullet/cover-letter rewrites backed by rule-based fallback.",
      "Designed configurable timed assessments with server-enforced clocks, anti-cheating logs, and Redis-cached analytics tracking question performance for candidate rankings and hiring insights.",
    ],
    liveUrl: "https://developer-assessment-self.vercel.app/",
    githubUrl: "https://github.com/Shihab2022/Developer-Assessment",
  },
  {
    id: "chatty-app",
    number: "02",
    year: "2026",
    title: "Chatty",
    subtitle: "Real-Time Messaging & Context-Aware AI Chat Engine",
    category: "Full-Stack • WebSockets • Generative AI",
    description:
      "An event-driven 1:1 and group messaging platform with <50 ms Socket.io delivery, WebRTC audio/video calls, a context-aware @ai assistant, AI translation, unread thread summarization, and draft tone rewriting backed by indexed PostgreSQL schemas.",
    image:
      "https://images.unsplash.com/photo-1611606063065-ee7946f0787a?q=80&w=1200&auto=format&fit=crop",
    techCategorized: {
      frontend: [
        "React",
        "TypeScript",
        "Vite",
        "Redux Toolkit",
        "MUI",
        "Framer Motion",
        "socket.io-client",
        "Emoji Mart",
        "Harper.js (smart text suggestions)",
        "qrcode",
      ],
      backend: [
        "Node.js",
        "Express",
        "Socket.io",
        "Generative AI (@ai, Translate, Summarize, Tone Rewrite)",
        "Multer",
        "JWT / OAuth 2.0",
        "Nodemailer",
        "bcrypt",
        "Cloudinary",
      ],
      databaseAndDevOps: [
        "PostgreSQL",
        "MongoDB / Mongoose",
        "Cloudinary",
        "Docker (multi-stage)",
        "docker-compose",
        "Render Blueprint",
        "Nginx (reverse proxy + WebSocket upgrade)",
      ],
    },
    allTech: [
      "React",
      "TypeScript",
      "Node.js",
      "Socket.io",
      "PostgreSQL",
      "Generative AI",
      "Redux Toolkit",
      "Express",
      "Mongoose",
      "MUI",
      "Cloudinary",
      "Docker / Render",
    ],
    challenges:
      "Delivering <50 ms bidirectional messaging, WebRTC call signaling, and instant in-thread @ai assistance across concurrent group rooms while caching per-chat AI preferences and enforcing indexed PostgreSQL lookups for presence, friendships, and blocks.",
    architectureDetails:
      "Combines an event-driven Socket.io layer for <50 ms messaging, presence, and WebRTC signaling with REST APIs for AI translation, unread thread summarization, and draft tone rewriting with cached per-chat preferences. Indexed PostgreSQL schemas manage threads, friendships, blocks, call logs, and user settings alongside MongoDB for flexible message payloads.",
    apiOrSocketHighlights: [
      "Socket Event: 'send_message' & '@ai' context-aware assistant with <50 ms delivery",
      "Socket Event: 'join_room' & 'leave_room' state handlers",
      "Socket Event: 'getOnlineUsers' live presence broadcast",
      "Socket Event: 'typing' / 'userTyping' and 'stopTyping' / 'userStopTyping'",
      "Socket Event: 'messageSeen' / 'messageSeenUpdate' read receipts",
      "Socket Event: 'newEmoji' / 'removeEmoji' live emoji reactions",
      "Socket Event: 'groupCreated' / 'groupMemberChanged' / 'groupUpdated' / 'groupDeleted'",
      "Socket Event: 'webrtc:offer' / 'webrtc:answer' / 'webrtc:ice-candidate' call signaling relay",
      "Socket Event: 'call:start' / 'call:incoming' / 'call:accepted' / 'call:rejected' / 'call:missed' / 'call:ended'",
      "REST Route: AI translation, unread thread summarization & draft tone rewriting with cached preferences",
      "REST Route: POST /api/user/google-login, /api/user/google-register (OAuth 2.0)",
      "REST Route: POST /api/message/send, /api/message/forward, /api/message/reply, /api/message/emoji",
      "REST Route: POST /api/message/groups, /api/message/groups/:groupId/members",
      "REST Route: POST /api/call/logs, GET /api/call/history",
    ],
    features: [
      "Event-driven 1:1 and group chat via Socket.io delivering <50 ms messaging",
      "Context-aware @ai assistant directly inside threads for instant help",
      "AI translation, unread thread summarization, and draft tone rewriting via REST APIs",
      "Cached per-chat AI preferences to eliminate language barriers and catch-up overload",
      "Audio & video calls over WebRTC with Socket.io signaling and call history tracking",
      "Indexed PostgreSQL schemas for threads, friendships, blocks, and user settings",
      "Live online/offline presence, typing indicators, and read receipts (seen_at tracking)",
      "Image, video, and PDF sharing via Multer → Cloudinary with inline file previews",
      "QR code invites (show my code / scan code with camera)",
      "Group chat administration, member roles, forwarding, reply threads, and emoji reactions",
      "Disappearing messages (off / 24h / 7d / 30d) and block/unblock controls",
      "Google OAuth 2.0 & JWT authentication with dark/light themes and custom wallpapers",
    ],
    accomplishments: [
      "Built event-driven 1:1/group chat, audio/video calls, and a context-aware @ai assistant using Socket.io to deliver <50 ms messaging and instant in-thread help.",
      "Integrated AI translation, unread thread summarization, and draft tone rewriting via REST APIs with cached per-chat preferences to eliminate language barriers and catch-up overload.",
      "Designed indexed PostgreSQL schemas for threads, friendships, blocks, and user settings to power fast presence, read receipts, image/PDF sharing, and QR invites.",
      "Authored a multi-container Render deployment (Nginx load-balancer + SPA + API) with WebSocket-aware reverse proxying.",
    ],
    liveUrl: "https://chat-app-lyart-nine-78.vercel.app",
    githubUrl: "https://github.com/Shihab2022/chat-app",
  },
  {
    id: "retail-gis-platform",
    number: "03",
    year: "2026",
    title: "Retail GIS Intelligence",
    subtitle: "Location Analytics & Spatial Advisory Platform",
    category: "Spatial GIS • Location Analytics & Heatmaps",
    description:
      "Spatial analytics engine providing territory mapping, catchment area calculations, competitor density heatmaps, and dynamic ROI forecasts for commercial site selection.",
    image:
      "https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1200&auto=format&fit=crop",
    techCategorized: {
      frontend: [
        "Next.js",
        "React",
        "TypeScript",
        "Deck.gl Canvas",
        "Mapbox GL",
      ],
      backend: ["Node.js", "PostGIS Spatial Engine", "Coordinate Extractor"],
      databaseAndDevOps: ["PostgreSQL / PostGIS", "Docker", "Spatial Indexing"],
    },
    allTech: [
      "Next.js",
      "React",
      "TypeScript",
      "Deck.gl",
      "Mapbox GL",
      "PostgreSQL / PostGIS",
    ],
    challenges:
      "Processing and rendering multi-layered vector spatial datasets and dynamic canvas overlays in real time without causing browser memory spikes.",
    architectureDetails:
      "Uses Deck.gl GPU-accelerated canvas overlays on top of Mapbox GL tile maps. Spatial boundary calculations are computed via PostGIS backend spatial indices.",
    apiOrSocketHighlights: [
      "Spatial Endpoint: GET /api/pois?path=site_analysis_delhi/*.json (GitHub-backed POI dataset)",
      "Spatial Endpoint: POST /api/gis/catchment-buffer",
      "Spatial Endpoint: GET /api/gis/competitor-density",
      "Auth Endpoint: POST /api/auth/register",
      "Auth Endpoint: POST /api/auth/login",
      "Auth Endpoint: POST /api/auth/logout",
      "Auth Endpoint: GET /api/auth/me",
      "Auth Endpoint: POST /api/auth/forgot-password",
      "Auth Endpoint: POST /api/auth/reset-password",
    ],
    features: [
      "Custom Deck.gl vector overlay layers & demographic heatmaps",
      "Demographic catchment area & drive-time spatial calculations",
      "Multi-layer GIS workspace with 13 POI categories: Malls, Furniture, Electronics, Leisure, Medical, Transport, Companies, Education, Fashion, Fitness, Food, Others, Supermarket",
      "6 Deck.gl visualizations: Scatter, Icon, Heatmap, Cluster, Hexagon, Density",
      "6 Mapbox GL base-map themes: Streets, Light, Dark, Satellite, Satellite Streets, Outdoors",
      "Per-layer filtering: sub-category, brand, store type, price/cost range, rating, votes, service options",
      "Global command-palette search across layers, brands & towns (Ctrl/⌘ + K)",
      "Live analytics & market-overview drawer (per-layer counts, top districts, market delta)",
      "Territory & market mapping with district-level insights",
      "Save projects & share maps via encoded URLs (city, style, layers, viewport, search)",
      "Export map to PNG/JPG at 1x/2x/4x and location data to CSV/JSON/GeoJSON",
      "Street View integration for selected locations",
      "Dataset import (CSV, Excel, GeoJSON, JSON) & database connections (PostgreSQL, MySQL, MongoDB, API)",
      "Multi-city & region coverage: Delhi (real API data), All of Bangladesh main 8 divisions, Mumbai, Bengaluru, Hyderabad",
      "Authentication: register, login, logout, forgot/reset-password, session restore",
    ],
    accomplishments: [
      "Optimized client web canvas to smoothly render over 100,000 spatial data points.",
      "Real spatial indexing powered by the PostGIS backend.",
      "Seamless real + mock data layers combined into one unified workspace.",
    ],
    visualizations: [
      {
        id: "scatter",
        label: "Scatter",
        settings: [
          "pointSize",
          "opacity",
          "fillColor",
          "borderColor",
          "borderWidth",
        ],
      },
      {
        id: "icon",
        label: "Icon",
        settings: ["glyph", "size", "color", "opacity", "rotation"],
      },
      {
        id: "heatmap",
        label: "Heatmap",
        settings: ["radius", "intensity", "opacity", "weight", "gradient"],
      },
      {
        id: "cluster",
        label: "Cluster",
        settings: ["clusterRadius", "maxZoom", "color", "opacity"],
      },
      {
        id: "hexagon",
        label: "Hexagon",
        settings: ["radius", "opacity", "elevation"],
      },
      {
        id: "density",
        label: "Density",
        settings: ["radius", "opacity", "weight", "gradient"],
      },
    ],
    heatmapGradients: ["purple", "viridis", "warm", "cool"],
    mapStyles: [
      { id: "streets", label: "Streets" },
      { id: "light", label: "Light" },
      { id: "dark", label: "Dark" },
      { id: "satellite", label: "Satellite" },
      { id: "satellite-streets", label: "Satellite Streets" },
      { id: "outdoors", label: "Outdoors" },
    ],
    cityCoverage: [
      { id: "delhi", label: "Delhi", country: "India", useApi: true },
      { id: "mumbai", label: "Mumbai", country: "India", useApi: false },
      { id: "bengaluru", label: "Bengaluru", country: "India", useApi: false },
      { id: "hyderabad", label: "Hyderabad", country: "India", useApi: false },
      {
        id: "bd-dhaka",
        label: "Dhaka Division",
        country: "Bangladesh",
        useApi: false,
      },
      {
        id: "bd-chattogram",
        label: "Chattogram Division",
        country: "Bangladesh",
        useApi: false,
      },
      {
        id: "bd-rajshahi",
        label: "Rajshahi Division",
        country: "Bangladesh",
        useApi: false,
      },
      {
        id: "bd-khulna",
        label: "Khulna Division",
        country: "Bangladesh",
        useApi: false,
      },
      {
        id: "bd-barishal",
        label: "Barishal Division",
        country: "Bangladesh",
        useApi: false,
      },
      {
        id: "bd-sylhet",
        label: "Sylhet Division",
        country: "Bangladesh",
        useApi: false,
      },
      {
        id: "bd-rangpur",
        label: "Rangpur Division",
        country: "Bangladesh",
        useApi: false,
      },
      {
        id: "bd-mymensingh",
        label: "Mymensingh Division",
        country: "Bangladesh",
        useApi: false,
      },
    ],
    appRoutes: [
      { path: "/", label: "Marketing/landing homepage" },
      { path: "/dashboard", label: "GIS workspace (maps, layers, analytics)" },
      { path: "/login", label: "Sign in" },
      { path: "/register", label: "Create account" },
      { path: "/forgot-password", label: "Request password reset" },
      { path: "/reset-password", label: "Reset password" },
    ],
    dataSources: [
      { name: "Delhi POI Dataset", type: "API", status: "Connected" },
      {
        name: "Bangladesh Generated Dataset",
        type: "JSON",
        status: "Connected",
      },
      { name: "India Generated Dataset", type: "JSON", status: "Available" },
      { name: "Mapbox Tiles", type: "Mapbox", status: "Connected" },
      { name: "CSV Upload", type: "CSV", status: "Available" },
      { name: "GeoJSON Import", type: "GeoJSON", status: "Available" },
      { name: "PostgreSQL Connection", type: "PostgreSQL", status: "Disabled" },
      { name: "MongoDB Connection", type: "MongoDB", status: "Disabled" },
    ],
    envVariables: [
      "NEXT_PUBLIC_MAP_BOX_ACCESS_TOKEN",
      "NEXT_PUBLIC_GOOGLE_MAPS_KEY",
      "GITHUB_TOKEN",
      "GITHUB_OWNER",
      "GITHUB_REPO",
      "DATABASE_URL (optional)",
    ],
    demoCredentials: {
      email: "demo@placedesk.com",
      password: "demo1234",
    },
    liveUrl: "https://place-desk-xi.vercel.app",
    githubUrl: "https://github.com/Shihab2022/PlaceDesk",
  },
  {
    id: "fixitnow-platform",
    number: "04",
    year: "2026",
    title: "FixItNow",
    subtitle: "Service Booking & Payment Management Portal",
    category: "Enterprise Web App • Dynamic Billing & Payments",
    description:
      "An end-to-end home-service marketplace connecting customers with verified technicians. Features real-time booking lifecycle and payment tracking, an interactive nearest-match map, a task/job-request marketplace, automated email notifications, and custom PDF invoice exports.",
    image:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=1200&auto=format&fit=crop",
    techCategorized: {
      frontend: [
        "Next.js (App Router)",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "MapLibre GL + react-map-gl",
        "Recharts",
      ],
      backend: [
        "Node.js",
        "Express",
        "RESTful API Integration",
        "Middleware Authentication (JWT)",
        "BullMQ + Redis Email Queue",
      ],
      databaseAndDevOps: [
        "PostgreSQL",
        "Prisma ORM",
        "Cloudinary Image Storage",
        "SSLCOMMERZ Payments",
        "Vercel Deployment",
      ],
    },
    allTech: [
      "Next.js (App Router)",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma ORM",
      "Redis + BullMQ",
      "SSLCOMMERZ",
      "MapLibre GL",
      "Cloudinary",
    ],
    challenges:
      "Designing print-optimized, shadow-free HTML/CSS receipt layouts that automatically strip navigation chrome and drop shadows during native browser PDF printing - while engineering Haversine-based geolocation queries for real-time nearest-match dispatch on the interactive map.",
    architectureDetails:
      "Utilizes Next.js App Router for server-rendered page shells and client-side dynamic hooks. Booking lifecycles, payment states, and map geolocation stream through unified Express + Prisma service layers backed by PostgreSQL.",
    apiOrSocketHighlights: [
      "API Route: GET /payments — payment history with live transaction status (PAID / PENDING / FAILED)",
      "API Route: POST /bookings — schedule service with free time-slot validation",
      "API Route: GET /map/technicians?latitude&longitude&radiusKm — Haversine nearest-match dispatch",
      "API Route: POST /job-requests/:id/applications — technician applies to an open task",
      "Print trigger utility: window.print() with custom @media CSS rules for PDF receipts",
    ],
    features: [
      "Role-based dashboards (Customer / Technician / Admin) with full RBAC access control",
      "Real-time booking lifecycle (REQUESTED → ACCEPTED → PAID → IN_PROGRESS → COMPLETED) with automated email notifications",
      "Interactive map with 1–50 km radius nearest-match dispatch for technicians and open tasks",
      "SSLCOMMERZ payment integration with payment history, status badges, and PDF receipt downloads",
      "Task marketplace — customers post jobs, nearby technicians apply, customers accept and create bookings",
      "Automated email engine — 16+ templates, booking reminders, review reminders, idempotent queueing (BullMQ)",
    ],
    accomplishments: [
      "Engineered a real-time geolocation engine with the Haversine formula to match customers with the closest technicians/tasks within a configurable radius.",
      "Built a complete booking lifecycle with role-based status transitions and automated email notifications at every state change.",
      "Designed CSS @media print rules and a popup print utility for clean, print-ready PDF client receipts.",
    ],
    liveUrl: "https://fixitnow-frontend-theta.vercel.app/",
    githubUrl: "https://github.com/Shihab2022/FixItNow-",
  },
];
