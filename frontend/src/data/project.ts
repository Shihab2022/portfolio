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

export interface ProjectMetric {
  label: string;
  value: string;
  detail: string;
}

export interface ProjectArchitectureStep {
  step: string;
  title: string;
  description: string;
  tech: string;
}

export interface ProjectGalleryItem {
  title: string;
  caption: string;
  image: string;
}

export interface ProjectMeta {
  role: string;
  timeline: string;
  team: string;
  status: string;
}

export interface ProjectLesson {
  title: string;
  detail: string;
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
  // Extended Case Study fields
  meta?: ProjectMeta;
  metrics?: ProjectMetric[];
  problemStatement?: string;
  solutionOverview?: string;
  architectureFlow?: ProjectArchitectureStep[];
  gallery?: ProjectGalleryItem[];
  lessonsLearned?: ProjectLesson[];
  // Optional project-specific sections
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
    meta: {
      role: "Full-Stack Engineer", // TODO: Update with your exact role title if different
      timeline: "3 Months", // TODO: Update with actual project duration (dummy data)
      team: "Solo Developer", // TODO: Update with actual team size (dummy data)
      status: "Live Production", // TODO: Update if status changes
    },
    metrics: [
      {
        label: "ATS Score Scale",
        value: "0–100",
        detail: "Job-match gap analysis with rule-based fallback",
      },
      {
        label: "Interview Timer",
        value: "5 min",
        detail: "Enforced per proctored AI video question",
      },
      {
        label: "Assessment Modes",
        value: "3+", // TODO: Update with exact count if you have more modes (dummy data)
        detail: "Coding, MCQ & written with server-enforced clocks",
      },
      {
        label: "Analytics Caching",
        value: "Redis",
        detail: "Cached rankings & question performance insights",
      },
    ],
    problemStatement:
      "Technical hiring teams often juggle disconnected tools for timed coding tests, video screening, and resume reviews—leaving them vulnerable to client-side timer tampering, inconsistent interview grading, and slow candidate shortlisting. Candidates also struggle with opaque ATS filters and receive little actionable feedback when tailoring resumes.", // TODO: Refine with specific user pain points you observed (dummy data)
    solutionOverview:
      "SkillGauge unifies the entire hiring funnel in a single full-stack platform: server-authoritative timed assessments with anti-cheating logs, proctored AI video interviews with MediaRecorder and live speech transcription scored against structured rubrics, and a PDF/Vision OCR resume analyzer with deterministic fallback when LLM APIs are unavailable.", // TODO: Refine if you want to add more product context
    architectureFlow: [
      {
        step: "01",
        title: "Next.js Client & Capture",
        description:
          "App Router UI handles Monaco coding editor, MediaRecorder video capture, live speech transcription, and real-time proctoring signals.",
        tech: "Next.js • TypeScript",
      },
      {
        step: "02",
        title: "Express API & Server Clock",
        description:
          "JWT-authenticated REST layer enforces exam expiry clocks, auto-submit rules, RBAC permissions, and idempotent payment callbacks.",
        tech: "Express.js • JWT • RBAC",
      },
      {
        step: "03",
        title: "AI & OCR Pipeline",
        description:
          "Gemini / OpenAI score interview transcripts and analyze PDF/OCR resumes with rubric- and rule-based fallbacks for reliability.",
        tech: "Gemini • OpenAI • OCR",
      },
      {
        step: "04",
        title: "Storage & Cached Insights",
        description:
          "PostgreSQL + Prisma persist attempts, audit logs, and billing records while Redis caches heavy question-performance analytics.",
        tech: "PostgreSQL • Redis",
      },
    ],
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
    gallery: [
      {
        title: "Timed Assessment Workspace", // TODO: Replace with real screenshot & caption (dummy data)
        caption: "Placeholder preview — replace with your actual SkillGauge coding/assessment dashboard screenshot.", // TODO: Update caption
        image:
          "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop", // TODO: Replace with real screenshot
      },
      {
        title: "Proctored AI Video Interview", // TODO: Replace with real screenshot & caption (dummy data)
        caption: "Placeholder preview — replace with your actual AI video interview & transcription screenshot.", // TODO: Update caption
        image:
          "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop", // TODO: Replace with real screenshot
      },
      {
        title: "Hiring Analytics & ATS Reports", // TODO: Replace with real screenshot & caption (dummy data)
        caption: "Placeholder preview — replace with your actual Redis-cached analytics & ATS scoring view.", // TODO: Update caption
        image:
          "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop", // TODO: Replace with real screenshot
      },
    ],
    lessonsLearned: [
      {
        title: "Always Ship Deterministic Fallbacks for AI",
        detail:
          "Pairing LLM transcript scoring and ATS analysis with rubric- and rule-based fallbacks ensures interviews and resume reviews never fail silently during API rate limits or outages.", // TODO: Adjust with your own retrospective note
      },
      {
        title: "Never Trust Client Clocks in Assessments",
        detail:
          "Making the backend the single source of truth for expiry timers prevents tampering and keeps auto-submission consistent even across refreshes or dropped connections.", // TODO: Adjust with your own retrospective note
      },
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
    meta: {
      role: "Full-Stack Engineer", // TODO: Update with your exact role title if different
      timeline: "2.5 Months", // TODO: Update with actual project duration (dummy data)
      team: "Solo Developer", // TODO: Update with actual team size (dummy data)
      status: "Live Production", // TODO: Update if status changes
    },
    metrics: [
      {
        label: "Message Latency",
        value: "<50 ms",
        detail: "Event-driven 1:1 & group delivery via Socket.io",
      },
      {
        label: "AI Workflows",
        value: "4",
        detail: "@ai assistant, translation, summary & tone rewrite",
      },
      {
        label: "Media Calling",
        value: "WebRTC",
        detail: "Audio & video calls with Socket.io signaling",
      },
      {
        label: "Deployment",
        value: "Docker",
        detail: "Multi-container Nginx + SPA + API setup",
      },
    ],
    problemStatement:
      "Modern team and social chat apps frequently suffer from language barriers, overwhelming unread backlogs, and cluttered third-party tools for quick AI assistance or voice/video calls. Users want instant messaging that feels effortless while helping them catch up, translate, and communicate clearly inside the same thread.", // TODO: Refine with your own product story (dummy data)
    solutionOverview:
      "Chatty combines an ultra-low-latency Socket.io messaging engine with WebRTC calling and native, context-aware AI helpers—letting users invoke @ai right inside a conversation, auto-translate messages, summarize unread threads, and rewrite draft tone using cached per-chat preferences.", // TODO: Refine if needed
    architectureFlow: [
      {
        step: "01",
        title: "React + Redux Client",
        description:
          "Optimistic Redux UI updates paired with socket.io-client, WebRTC media streams, QR scanner, and smart text suggestions.",
        tech: "React • TypeScript • Redux",
      },
      {
        step: "02",
        title: "Nginx & Socket.io Hub",
        description:
          "WebSocket-aware reverse proxy routes live room broadcasts, presence, typing indicators, read receipts, and WebRTC signaling.",
        tech: "Nginx • Socket.io",
      },
      {
        step: "03",
        title: "REST & Generative AI Layer",
        description:
          "Express REST endpoints power OAuth 2.0 auth, media uploads, AI translation, thread summarization, and tone rewriting with cached prefs.",
        tech: "Express • Generative AI",
      },
      {
        step: "04",
        title: "Indexed Hybrid Data",
        description:
          "Indexed PostgreSQL schemas store threads, friendships, blocks, call logs, and settings alongside MongoDB message payloads and Cloudinary media.",
        tech: "PostgreSQL • MongoDB",
      },
    ],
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
    gallery: [
      {
        title: "Real-Time 1:1 & Group Chat", // TODO: Replace with real screenshot & caption (dummy data)
        caption: "Placeholder preview — replace with your actual Chatty messaging & @ai assistant screenshot.", // TODO: Update caption
        image:
          "https://images.unsplash.com/photo-1611606063065-ee7946f0787a?q=80&w=1200&auto=format&fit=crop", // TODO: Replace with real screenshot
      },
      {
        title: "WebRTC Audio & Video Calling", // TODO: Replace with real screenshot & caption (dummy data)
        caption: "Placeholder preview — replace with your actual in-app video call & call history screenshot.", // TODO: Update caption
        image:
          "https://images.unsplash.com/photo-1587560699334-cc4ff634909a?q=80&w=1200&auto=format&fit=crop", // TODO: Replace with real screenshot
      },
      {
        title: "AI Translation & Thread Summary", // TODO: Replace with real screenshot & caption (dummy data)
        caption: "Placeholder preview — replace with your actual AI summary & tone rewrite UI screenshot.", // TODO: Update caption
        image:
          "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1200&auto=format&fit=crop", // TODO: Replace with real screenshot
      },
    ],
    lessonsLearned: [
      {
        title: "Optimistic UI + Idempotent Events",
        detail:
          "Pairing immediate Redux state updates with clear server acknowledgment keeps chat interactions snappy while avoiding duplicate messages on reconnects.", // TODO: Adjust with your own retrospective note
      },
      {
        title: "Per-Chat Cached AI Preferences Matter",
        detail:
          "Remembering translation language and tone settings per conversation makes AI features feel native instead of forcing users to reconfigure prompts every time.", // TODO: Adjust with your own retrospective note
      },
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
    meta: {
      role: "Full-Stack & GIS Engineer", // TODO: Update with your exact role title if different
      timeline: "2 Months", // TODO: Update with actual project duration (dummy data)
      team: "Solo Developer", // TODO: Update with actual team size (dummy data)
      status: "Live Production", // TODO: Update if status changes
    },
    metrics: [
      {
        label: "Spatial Features",
        value: "100K+",
        detail: "Smoothly rendered via GPU-accelerated Deck.gl",
      },
      {
        label: "Layer Modes",
        value: "6",
        detail: "Scatter, Icon, Heatmap, Cluster, Hexagon & Density",
      },
      {
        label: "POI Categories",
        value: "13",
        detail: "Retail, food, medical, transport, malls & more",
      },
      {
        label: "Regions Covered",
        value: "12",
        detail: "4 Indian metros & all 8 Bangladesh divisions",
      },
    ],
    problemStatement:
      "Commercial site selection depends on understanding competitor density, transit access, and local demographics across tens of thousands of points of interest—yet conventional web maps lag severely or lock analysts into rigid, unshareable views.", // TODO: Refine with your own project motivation (dummy data)
    solutionOverview:
      "Retail GIS Intelligence (PlaceDesk) pairs Deck.gl GPU-accelerated vector layers with Mapbox GL base maps and PostGIS spatial indexing. Users can filter 13 POI categories across 6 visualization modes, run instant command-palette searches, export high-res maps or GeoJSON datasets, and share exact workspace states via encoded URLs.", // TODO: Refine if needed
    architectureFlow: [
      {
        step: "01",
        title: "Dataset & API Ingestion",
        description:
          "Combines GitHub-backed Delhi POI API datasets, regional JSON layers, and custom CSV / Excel / GeoJSON uploads.",
        tech: "REST • CSV • GeoJSON",
      },
      {
        step: "02",
        title: "PostGIS Spatial Engine",
        description:
          "Executes indexed spatial queries for catchment buffers, competitor density, and district-level market breakdowns.",
        tech: "Node.js • PostGIS",
      },
      {
        step: "03",
        title: "GPU Canvas Rendering",
        description:
          "Deck.gl overlays render 100K+ spatial features across 6 interactive modes atop 6 selectable Mapbox GL map themes.",
        tech: "Deck.gl • Mapbox GL",
      },
      {
        step: "04",
        title: "Workspace & Export",
        description:
          "Shareable URL state encoding, command-palette search (Ctrl/⌘ + K), Street View, and PNG/JPG/CSV/GeoJSON exports.",
        tech: "Next.js • TypeScript",
      },
    ],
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
    gallery: [
      {
        title: "Multi-Layer Spatial Workspace", // TODO: Replace with real screenshot & caption (dummy data)
        caption: "Placeholder preview — replace with your actual PlaceDesk map & layer controls screenshot.", // TODO: Update caption
        image:
          "https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1200&auto=format&fit=crop", // TODO: Replace with real screenshot
      },
      {
        title: "Heatmap & Hexagon Aggregations", // TODO: Replace with real screenshot & caption (dummy data)
        caption: "Placeholder preview — replace with your actual Deck.gl heatmap/hexagon layer view.", // TODO: Update caption
        image:
          "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop", // TODO: Replace with real screenshot
      },
      {
        title: "Market Analytics Drawer", // TODO: Replace with real screenshot & caption (dummy data)
        caption: "Placeholder preview — replace with your actual district insights & analytics panel screenshot.", // TODO: Update caption
        image:
          "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop", // TODO: Replace with real screenshot
      },
    ],
    lessonsLearned: [
      {
        title: "Shareable URL State Beats Heavy Save Flows",
        detail:
          "Encoding active city, map style, layers, and viewport into the URL lets analysts share exact spatial findings in a single link without extra backend round trips.", // TODO: Adjust with your own retrospective note
      },
      {
        title: "GPU Batching Keeps Large Maps Smooth",
        detail:
          "Offloading heavy point and hexagon rendering to Deck.gl WebGL layers keeps zooming and filtering responsive even on modest laptops.", // TODO: Adjust with your own retrospective note
      },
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
    meta: {
      role: "Full-Stack Engineer", // TODO: Update with your exact role title if different
      timeline: "6 Weeks", // TODO: Update with actual project duration (dummy data)
      team: "Solo Developer", // TODO: Update with actual team size (dummy data)
      status: "Live Production", // TODO: Update if status changes
    },
    metrics: [
      {
        label: "Match Radius",
        value: "1–50 km",
        detail: "Haversine nearest-match technician dispatch",
      },
      {
        label: "Email Templates",
        value: "16+",
        detail: "Idempotent BullMQ + Redis notification queue",
      },
      {
        label: "User Roles",
        value: "3",
        detail: "Customer, Technician & Admin RBAC dashboards",
      },
      {
        label: "Invoice Export",
        value: "PDF",
        detail: "Shadow-free @media print receipt generator",
      },
    ],
    problemStatement:
      "Booking reliable home-service technicians often involves opaque pricing, slow back-and-forth coordination, no visibility into job progress, and messy manual invoicing for both customers and service providers.", // TODO: Refine with your own project motivation (dummy data)
    solutionOverview:
      "FixItNow streamlines the entire marketplace workflow with role-based dashboards, an interactive nearest-match map, a task-bidding board, SSLCOMMERZ payments, automated BullMQ email notifications at every lifecycle state, and crisp print-ready PDF receipts.", // TODO: Refine if needed
    architectureFlow: [
      {
        step: "01",
        title: "Next.js Role Portals",
        description:
          "App Router dashboards tailored for Customers, Technicians, and Admins with interactive MapLibre GL dispatch views.",
        tech: "Next.js • MapLibre GL",
      },
      {
        step: "02",
        title: "Express Booking Engine",
        description:
          "JWT-protected APIs enforce slot availability, Haversine radius queries, and strict booking lifecycle transitions.",
        tech: "Express • JWT • RBAC",
      },
      {
        step: "03",
        title: "Async Queue & Payments",
        description:
          "BullMQ + Redis dispatch 16+ idempotent email templates while SSLCOMMERZ verifies live payment callbacks.",
        tech: "BullMQ • Redis • SSLCOMMERZ",
      },
      {
        step: "04",
        title: "Relational Persistence",
        description:
          "PostgreSQL + Prisma store bookings, applications, reviews, and transaction ledgers with Cloudinary media storage.",
        tech: "PostgreSQL • Prisma",
      },
    ],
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
    gallery: [
      {
        title: "Customer & Technician Dashboards", // TODO: Replace with real screenshot & caption (dummy data)
        caption: "Placeholder preview — replace with your actual FixItNow booking dashboard screenshot.", // TODO: Update caption
        image:
          "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=1200&auto=format&fit=crop", // TODO: Replace with real screenshot
      },
      {
        title: "Nearest-Match Dispatch Map", // TODO: Replace with real screenshot & caption (dummy data)
        caption: "Placeholder preview — replace with your actual MapLibre GL nearest-match screenshot.", // TODO: Update caption
        image:
          "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1200&auto=format&fit=crop", // TODO: Replace with real screenshot
      },
      {
        title: "Payments & PDF Invoice Export", // TODO: Replace with real screenshot & caption (dummy data)
        caption: "Placeholder preview — replace with your actual payment history & printable PDF receipt.", // TODO: Update caption
        image:
          "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1200&auto=format&fit=crop", // TODO: Replace with real screenshot
      },
    ],
    lessonsLearned: [
      {
        title: "Queue Side Effects Outside Request Paths",
        detail:
          "Moving email delivery and reminders into BullMQ + Redis kept booking endpoints fast while ensuring idempotent delivery and retry resilience.", // TODO: Adjust with your own retrospective note
      },
      {
        title: "Native @media Print Rules Go a Long Way",
        detail:
          "Dedicated print stylesheets eliminate heavy PDF server dependencies while generating crisp, shadow-free invoices directly in the browser.", // TODO: Adjust with your own retrospective note
      },
    ],
    liveUrl: "https://fixitnow-frontend-theta.vercel.app/",
    githubUrl: "https://github.com/Shihab2022/FixItNow-",
  },
];
