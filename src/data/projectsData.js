export const projectsData = [
  {
    id: "zentra-ai-knowledge-base",
    title: "Zentra — AI Knowledge Base",
    subtitle: "Multi-Tenant RAG Knowledge Base Platform",
    category: "Full Stack",
    featured: true,
    description: "A production-oriented, multi-tenant RAG platform where teams upload PDFs into isolated workspaces with RBAC and ask questions answered with SSE-streamed responses and page-level source citations.",
    longDescription: "Architected with React 19, TypeScript, Express, and PostgreSQL + pgvector (HNSW). Features strict workspace-level tenant isolation and role-based access control (owner, admin, member), a resilient PDF ingestion pipeline with magic-byte validation, SHA-256 deduplication, and resumable async embedding, plus a swappable AI layer supporting both local Ollama and hosted Google Gemini APIs with Server-Sent Events (SSE) token streaming and clickable page-level source citations.",
    tags: ["React 19", "TypeScript", "Node.js", "PostgreSQL", "pgvector", "Express", "Zod", "Gemini AI", "Ollama", "Tailwind CSS", "Docker"],
    liveUrl: "https://zentra-ai-knowledge-base.vercel.app",
    githubUrl: "https://github.com/MhdSinanC/Zentra--AI-Knowledge-Base",
    metric: "Multi-tenant RAG with pgvector HNSW & SSE streaming",
    gradient: "from-emerald-600/20 via-cyan-500/10 to-transparent",
    architecture: [
      "PostgreSQL 16 + pgvector (768-dim HNSW cosine index) enforcing strict workspace_id tenant isolation",
      "Provider-agnostic AI abstraction supporting local Ollama (qwen2.5:3b) and Google Gemini APIs",
      "Resilient PDF ingestion with %PDF- magic-byte check, SHA-256 deduplication, and unpdf page tracking",
      "Server-Sent Events (SSE) token streaming with strict grounding & similarity threshold guards",
      "Role-based access control (RBAC), Zod validation, tiered rate limiting, and RAG eval harness"
    ],
    highlights: [
      "Multi-tenant workspaces with Owner, Admin & Member RBAC",
      "Page-level clickable source citations with similarity scores",
      "Resumable async background indexing with rate-limit retry handling",
      "Automated integration tests & RAG evaluation runner"
    ]
  },
  {
    id: "vanlife-rental",
    title: "VanLife Platform",
    subtitle: "Camper Van Rental & Host Portal",
    category: "Full Stack",
    featured: true,
    description: "A full-featured camper van exploration and booking platform. Enables road-trippers to discover and filter vans while providing authenticated hosts a dedicated management dashboard.",
    longDescription: "Engineered using modern React patterns with nested React Router layouts and loaders. Implements a multi-role structure: public guests can filter camper vans by type (Simple, Luxury, Rugged) with dynamic URL search parameters, while authenticated hosts manage pricing, availability, photos, and review analytics through their protected control panel.",
    tags: ["React", "React Router", "Authentication", "Nested Layouts", "Tailwind CSS", "Vercel"],
    liveUrl: "https://van-life-react-js-project.vercel.app/",
    githubUrl: "https://github.com/MhdSinanC/VanLife-React.js-Project",
    metric: "Full multi-role routing & host inventory suite",
    gradient: "from-amber-600/20 via-orange-500/10 to-transparent",
    architecture: [
      "Nested React Router architecture with route protection and data pre-fetching",
      "URL state synchronization preserving search and filter queries across reloads",
      "Protected host dashboard hierarchy (Dashboard, Income, Vans, Reviews)",
      "Dynamic CRUD workflows for adding and editing vehicle listings"
    ],
    highlights: [
      "Public exploration catalog with real-time category filtering",
      "Comprehensive host portal with income charts and listing controls",
      "Seamless authentication workflows with protected route redirects",
      "Mobile-first responsive interface with tactile interactions"
    ]
  },
  {
    id: "mern-chat-webapp",
    title: "MERN Chat WebApp",
    subtitle: "Real-Time Messaging & Media Platform",
    category: "Full Stack",
    featured: true,
    description: "A production-grade, real-time messaging platform built with React 19, Socket.io, Node.js, and MongoDB. Features instant bi-directional messaging, media sharing, Clerk auth, and dynamic theming.",
    longDescription: "Architected as a modern monorepo with containerized Docker deployment. Integrates Socket.io for instantaneous message dispatch and live presence indicators, Clerk for enterprise-grade authentication, ImageKit for image and video streaming, Zustand for lightweight predictable state management, and Tailwind CSS v4 + HeroUI for custom personalization including chat wallpapers and theme modes.",
    tags: ["React 19", "Socket.io", "Node.js", "Express", "MongoDB", "Clerk Auth", "Zustand", "ImageKit", "Tailwind CSS", "Docker"],
    liveUrl: "https://mern-chat-webapp-4r62.onrender.com",
    githubUrl: "https://github.com/MhdSinanC/MERN_CHAT_WEBAPP",
    metric: "Instant WebSocket delivery & media streaming",
    gradient: "from-blue-600/20 via-cyan-500/10 to-transparent",
    architecture: [
      "Bi-directional WebSocket pipelines with Socket.io handling chat events & online indicators",
      "Clerk authentication session verification middleware protecting Express endpoints",
      "Asynchronous media uploading pipeline with ImageKit CDN streaming",
      "React 19 compiler optimizations paired with atomic Zustand global state",
      "Multi-stage Dockerfile for containerized production deployment"
    ],
    highlights: [
      "Real-time online status and typing indicators",
      "Direct image and video messaging with preview optimization",
      "Customizable theme engine with wallpaper switching",
      "Monorepo architecture with clean API layer boundaries"
    ]
  },
  {
    id: "mustang-animated-website",
    title: "Ford Mustang Shelby GT350",
    subtitle: "Immersive Motion & High-Octane UI",
    category: "Frontend / Motion",
    featured: true,
    description: "An immersive digital experience bringing the track-focused Shelby GT350 to life with technical HUD overlays, Lenis physics smooth scrolling, and complex Framer Motion choreographies.",
    longDescription: "Engineered to deliver high visual impact without compromising 60 FPS rendering performance. Combines React 19 and Vite with Lenis smooth-scrolling physics and hardware-accelerated Framer Motion timelines. Features a technical telemetry HUD frame, custom reactive cursor dynamics, and responsive interactive vehicle specification visualizers.",
    tags: ["React 19", "Framer Motion", "Lenis Scroll", "Tailwind CSS", "Vite", "Oxlint"],
    liveUrl: "https://mustang-animated-website.onrender.com",
    githubUrl: "https://github.com/MhdSinanC/mustang-animated-website",
    metric: "60 FPS scroll-linked physics & HUD telemetry",
    gradient: "from-red-600/20 via-orange-500/10 to-transparent",
    architecture: [
      "Hardware-accelerated Framer Motion scroll transforms linked to viewport velocity",
      "Lenis smooth-scrolling wrapper ensuring consistent inertial momentum across devices",
      "Custom dynamic cursor engine reacting with magnetic hover states",
      "Modular component hierarchy separating specs telemetry, hero, and sound stages"
    ],
    highlights: [
      "Futuristic heads-up display (HUD) framing",
      "Precision scroll-driven typography & mechanical animations",
      "Interactive 5.2L Voodoo V8 technical specifications radar",
      "Zero-layout-shift responsive performance"
    ]
  },
  {
    id: "basic-task-manager-ts",
    title: "Type-Safe Task Manager",
    subtitle: "End-to-End TypeScript MERN Stack",
    category: "Full Stack",
    featured: true,
    description: "A high-integrity task management system engineered to practice and master strict end-to-end TypeScript across MongoDB schemas, Express APIs, and React component trees.",
    longDescription: "Eliminates type drift across full-stack applications. Every API contract, database schema, route parameter, and React hook shares unified TypeScript interfaces. Features client-side persistent UUID isolation to grant visitors private workspaces without registration friction, ambient lighting UI, and an automated 14-minute self-ping keep-alive background worker.",
    tags: ["TypeScript", "MongoDB", "Express.js", "React", "Node.js", "Tailwind CSS"],
    liveUrl: "https://basic-task-manager-4y6p.onrender.com/",
    githubUrl: "https://github.com/MhdSinanC/Basic-Task-Manager",
    metric: "100% Type-Safe Contracts from DB to Client",
    gradient: "from-indigo-600/20 via-purple-500/10 to-transparent",
    architecture: [
      "Unified TypeScript interfaces linking Mongoose models directly to frontend API clients",
      "Type-guarded Express route handlers with comprehensive error-handling middleware",
      "Client-isolated state via anonymous UUID generation stored in persistent localStorage",
      "Automated self-ping keep-alive daemon maintaining high availability on serverless tiers"
    ],
    highlights: [
      "Zero `any` types throughout the entire codebase",
      "Instant CRUD task toggling with optimistic UI updates",
      "Private workspace persistence with anonymous UUID tokens",
      "Clean ambient UI with live completion statistics"
    ]
  },
  {
    id: "perfume-store",
    title: "L'Aura Luxury Perfume Store",
    subtitle: "Modern Minimalist E-Commerce",
    category: "E-Commerce",
    featured: false,
    description: "A luxury boutique e-commerce web application featuring fluid product filtering, dynamic cart state management, and micro-interactions.",
    longDescription: "Built with React and Tailwind CSS with an emphasis on minimalist aesthetic luxury and smooth e-commerce shopping workflows. Features instant fragrance note filtering, responsive product discovery cards, dynamic order summary calculation, and streamlined checkout simulation.",
    tags: ["React", "Tailwind CSS", "Vite", "Context API", "Responsive Design"],
    liveUrl: "https://perfume-store-lkzn.onrender.com",
    githubUrl: "https://github.com/MhdSinanC/Perfume-store",
    metric: "Fluid cart state & modern editorial design",
    gradient: "from-rose-600/20 via-pink-500/10 to-transparent",
    architecture: [
      "State-driven cart drawer with persistent item quantities and dynamic price calculation",
      "Responsive editorial layout tailored for high-end boutique brand feel",
      "Optimized imagery and asset loading pipelines for fast mobile render",
      "Accessible modal and drawer navigation patterns"
    ],
    highlights: [
      "Dynamic fragrance family categorization and filtering",
      "Interactive product details view with scent notes breakdown",
      "Animated cart slide-over with real-time subtotals",
      "Flawless responsive typography across all screen viewports"
    ]
  }
];
