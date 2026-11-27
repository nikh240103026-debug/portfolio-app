import type { CertificationType } from "@/types/certification";

export type ProjectDomain = "AI & EdTech" | "FinTech & ML" | "Civic Tech" | "Systems" | "Product";

export type CoverMotif = "orbit" | "circuit" | "graph" | "wave" | "bars" | "stack" | "nodes" | "grid";

export type Project = {
  title: string;
  slug: string;
  tagline: string;
  shortDescription: string;
  description: string;
  problem: string;
  solution: string;
  architecture: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  imageUrl?: string;
  featured: boolean;
  category: string;
  domain: ProjectDomain;
  status: "Live" | "Prototype" | "In development" | "Completed" | "Research prototype";
  year: string;
  metrics?: { value: string; label: string }[];
  features: string[];
  challenges: string[];
  whatILearned: string[];
  /** Generative cover settings, used when no screenshot exists. */
  motif: CoverMotif;
  hue: number;
};

export const githubProfile = "https://github.com/nikh240103026-debug";

export const profile = {
  name: "Nikhil Raj",
  firstName: "Nikhil",
  role: "AI & Data Science Engineer · Full-stack AI products · Team lead",
  intro:
    "I build intelligent systems, software products and data-driven applications that turn complex ideas into technology people actually use.",
  currentStatus: "3rd Year",
  institute: "IIIT Manipur",
  degree: "B.Tech Computer Science and Engineering",
  specialization: "Artificial Intelligence and Data Science",
  location: "Manipur, India",
  timezone: "Asia/Kolkata",
  availability: "Open to internships, hackathon teams and collaborations",
  about:
    "I am a third-year engineering student at IIIT Manipur who ships full-stack AI products end to end: the model, the API, the interface and the deployment. My work spans AI-powered learning platforms for hard CS subjects, FinTech risk models, civic-tech assistants and software for real businesses.",
  currentFocus:
    "Right now I am building a series of AI-assisted learning labs for hard CS subjects, and agentic tools that keep humans in control of important decisions.",
  roles: ["Project builder", "Team lead", "Project manager"],
  motto: ["Learn", "Build", "Ship", "Repeat"],
  offScreen:
    "Outside code I make films and content, which is why my products care about the story and the UX as much as the stack.",
  rotatingWords: ["AI tutors", "risk engines", "civic assistants", "trading engines", "learning labs", "agency software"],
};

export const navItems = [
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Work", href: "/#projects" },
  { label: "Journey", href: "/#journey" },
  { label: "Contact", href: "/#contact" },
];

export const stats = [
  { value: 26, suffix: "", label: "Public repositories" },
  { value: 15, suffix: "+", label: "Products & models built" },
  { value: 7, suffix: "", label: "Live deployments" },
  { value: 4, suffix: "", label: "Certificates & programs" },
];

export const skillGroups = [
  {
    title: "Languages",
    items: ["Python", "C++", "C", "TypeScript", "JavaScript", "SQL"],
  },
  {
    title: "AI / ML / Data",
    items: ["Scikit-learn", "PyTorch", "TensorFlow", "Pandas", "NumPy", "OpenCV", "Matplotlib", "Plotly", "Jupyter", "Gemini API"],
  },
  {
    title: "Web & Backend",
    items: ["Next.js", "React", "Tailwind CSS", "Node.js", "Express", "Flask", "FastAPI", "REST APIs", "Playwright"],
  },
  {
    title: "Data & Cloud",
    items: ["PostgreSQL", "Supabase", "Firebase", "MySQL", "SQLite", "Vercel", "Docker"],
  },
  {
    title: "Tools & Creative",
    items: ["Git", "GitHub", "VS Code", "CMake", "Figma", "Premiere Pro", "After Effects", "DaVinci Resolve"],
  },
];

export const marqueeTech = [
  "Python",
  "C++",
  "TypeScript",
  "Next.js",
  "React",
  "PyTorch",
  "Scikit-learn",
  "Pandas",
  "PostgreSQL",
  "Supabase",
  "Gemini API",
  "Flask",
  "FastAPI",
  "Playwright",
  "Docker",
  "Firebase",
  "Tailwind CSS",
  "Vercel",
];

export const projects: Project[] = [
  {
    title: "QuantumLearn AI",
    slug: "quantum-learning-ai",
    tagline: "Learn quantum computing by building it.",
    imageUrl: "/images/Screenshot%202026-10-01%20225953.png",
    shortDescription:
      "An AI-powered quantum computing platform combining curriculum, a multi-qubit circuit lab, simulation, visualization, practice and a contextual AI tutor.",
    description:
      "QuantumLearn AI is a full-stack learning platform for students, researchers, educators, and professionals. It brings structured lessons, hands-on quantum tools, practice, and personalized AI assistance into one experience, guiding learners from concept to circuit, simulation, practice, and feedback.",
    problem:
      "Learners often have to move between mathematical theory, lectures, circuit diagrams, programming environments, simulators, documentation, practice resources, and separate AI tools. This fragmented experience makes it difficult to connect abstract quantum concepts with practical implementation.",
    solution:
      "A progressive curriculum is integrated with interactive multi-qubit circuit construction, simulation, quantum-state and measurement visualization, structured practice, and a contextual AI Tutor. The learning loop is Learn, Build, Simulate, Visualize, Practice, Ask AI, and Improve.",
    architecture:
      "The Next.js 16, React, and TypeScript frontend connects to server-side APIs for AI tutoring, lesson assistance, and platform workflows. Supabase provides authentication and PostgreSQL storage with Row Level Security for user-specific data. Google Gemini powers AI learning assistance, while the Quantum Lab connects circuit construction to simulation and result visualization.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "Gemini API", "Quantum Simulation", "REST APIs"],
    githubUrl: "https://github.com/nikh240103026-debug/quantumlearn-ai",
    liveUrl: "https://quantumlearnai.vercel.app/",
    featured: true,
    category: "AI / Education",
    domain: "AI & EdTech",
    status: "Live",
    year: "2026",
    metrics: [
      { value: "9", label: "Quantum gates in the lab" },
      { value: "7-step", label: "Learning loop" },
      { value: "RLS", label: "Per-user data isolation" },
    ],
    features: [
      "Structured curriculum with lessons and chapters that progress from concepts to examples and practice",
      "Interactive multi-qubit Quantum Lab with X, Y, Z, H, S, T, CNOT, CZ, and SWAP gates",
      "Circuit simulation with immediate results, quantum-state feedback, measurement outcomes, and probability visualizations",
      "Contextual AI Tutor with continuing conversations, multiple threads, and conversation history",
      "Lesson- and chapter-based practice with difficulty levels, answer evaluation, scores, and progress feedback",
      "Personalized dashboard for learning progress, roadmap, practice activity, resources, and Quantum Lab access",
      "Administrative interface for managing platform resources and educational content",
    ],
    challenges: [
      "Connecting curriculum, interactive circuits, simulation, visualization, and practice into one coherent learning flow",
      "Protecting user-specific data with server-side authentication, authorization checks, and Supabase Row Level Security",
      "Handling AI timeouts, retries, API failures, input validation, and protected server routes reliably",
      "Managing interactive circuit state, simulation results, and clear loading and error states",
    ],
    whatILearned: [
      "How to connect abstract quantum concepts with circuits, simulation, visualization, and hands-on practice",
      "How contextual AI assistance can support lessons as part of a product rather than a separate chatbot",
      "How authentication, user-specific data, AI services, and quantum simulation fit into a full-stack architecture",
    ],
    motif: "orbit",
    hue: 268,
  },
  {
    title: "Sahayak",
    slug: "sahayak",
    tagline: "We fill the forms. You make the decisions.",
    shortDescription:
      "An AI agent that completes long government-style application forms for people, and always hands OTP, CAPTCHA and final approval back to them.",
    description:
      "Sahayak (Hindi for helper) is an AI assistant built for the Forge Gen AI Buildathon (Civic Pulse track). It reads a person's documents, checks eligibility with fixed rules, and drives a browser agent that fills a portal one validated action at a time, while every important decision stays with the person.",
    problem:
      "Public services such as scholarships, licence renewals and subsidy claims are meant to be accessible, but their portals are a maze of pages, dependent dropdowns, strict formats and session timeouts. The same data is typed again and again, OTP and CAPTCHA steps break the flow, and first-generation applicants often pay agents or lose days.",
    solution:
      "Users upload documents once; AI extracts the values and the person confirms every field. Deterministic eligibility rules explain pass/fail reasons. A Playwright agent then fills the portal with a scripted workflow first and AI only as a recovery helper, pausing at every human checkpoint and producing a receipt and audit trail.",
    architecture:
      "Three deployable parts talk only through the database: a Next.js 16 web app on Vercel, Supabase (Postgres with row-level security, Storage, Realtime, Auth), and a Dockerised Playwright worker. Postgres is the job queue (FOR UPDATE SKIP LOCKED), live progress streams over Supabase Realtime, and the final submit is idempotent so retries can never submit twice. A provider-neutral AI layer wraps Gemini and Claude behind one interface with a kill switch.",
    technologies: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Playwright", "Docker", "Gemini API", "Zod", "Vitest"],
    githubUrl: "https://github.com/nikh240103026-debug/sahayak",
    liveUrl: "https://sahayak-seven-tan.vercel.app",
    featured: true,
    category: "Gen AI / Civic Tech",
    domain: "Civic Tech",
    status: "Live",
    year: "2026",
    metrics: [
      { value: "89", label: "Tests passing" },
      { value: "₹0", label: "Cost to run on free tiers" },
      { value: "EN + HI", label: "Languages" },
    ],
    features: [
      "Document upload with real file-type checks, AI extraction and field-by-field confirmation",
      "Deterministic eligibility rules with pass/fail reasons and missing documents",
      "Playwright browser agent: scripted workflow first, AI only as a recovery helper",
      "Human checkpoints for OTP, CAPTCHA and final approval, with a safe timeout",
      "Live step timeline with screenshots, pause and cancel",
      "Receipt with tracking ID, screenshot trail, downloadable PDF and plain-language summary",
      "Consent history, data export, one-click deletion and automatic deletion after 24 hours",
    ],
    challenges: [
      "Running a browser agent outside short-lived serverless functions",
      "Guaranteeing a submission happens exactly once, even with retries",
      "Keeping AI optional, auditable and switchable off without breaking the product",
      "Designing privacy controls such as Aadhaar-number rejection and AES-256-GCM field encryption",
    ],
    whatILearned: [
      "Designing agentic systems where humans stay in control of consequential actions",
      "Using Postgres as a reliable queue with row-level security and realtime updates",
      "Shipping a tested, documented product under hackathon constraints",
    ],
    motif: "nodes",
    hue: 196,
  },
  {
    title: "FinanSafe",
    slug: "finansafe-banking-intelligence",
    tagline: "Three ML models, one risk intelligence layer.",
    shortDescription:
      "A banking risk platform combining three trained models for credit default risk, customer segmentation and real-time transaction fraud detection.",
    description:
      "FinanSafe simulates the risk intelligence layer of a modern bank or fintech. A Flask application loads three independently trained scikit-learn models to produce a behavioral risk score, a default probability, a customer segment and a final loan recommendation, and scores individual card transactions for fraud in real time. FinanSafe Pro re-implements the system as a React + Firebase app with client-side inference.",
    problem:
      "Lending and fraud teams need fast, explainable signals from very different data: a customer's financial profile on one side, and individual transactions on the other.",
    solution:
      "The system pairs a customer assessment flow (default model + segmentation model + behavioral rules engine → loan recommendation) with a fraud flow that scores PCA-transformed transactions, and a dashboard of every assessment.",
    architecture:
      "Flask routes for assessment, fraud prediction and a dashboard; pre-trained pickled models loaded once at startup; CSV-backed runtime storage. The Pro version uses React (Vite), Firebase Firestore realtime listeners and anonymous auth for user-scoped records.",
    technologies: ["Python", "Flask", "Scikit-learn", "Pandas", "React", "Firebase", "JavaScript"],
    githubUrl: "https://github.com/nikh240103026-debug/finansafe-banking-intelligence-system",
    liveUrl: "#",
    featured: true,
    category: "FinTech / ML",
    domain: "FinTech & ML",
    status: "Completed",
    year: "2026",
    metrics: [
      { value: "3", label: "Trained ML models" },
      { value: "5", label: "Customer segments" },
      { value: "Real-time", label: "Fraud scoring" },
    ],
    features: [
      "Credit default probability with a behavioral risk score",
      "K-Means customer segmentation into five clusters",
      "Transaction-level fraud detection with a risk score and verdict",
      "Rule-based loan recommendation logic on top of model outputs",
      "Dashboard of all assessments with summary statistics",
      "Pro version with realtime Firestore sync and client-side inference",
    ],
    challenges: [
      "Combining outputs from independently trained models into one decision",
      "Keeping inference fast by loading models once at startup",
      "Porting model logic to JavaScript for a backend-free version",
    ],
    whatILearned: [
      "Productising ML models behind a usable interface",
      "Risk-based thinking for finance use cases",
      "Trade-offs between server-side and client-side inference",
    ],
    motif: "bars",
    hue: 152,
  },
  {
    title: "Quant-X",
    slug: "quant-x",
    tagline: "Deterministic matching at low latency.",
    imageUrl: "/images/Nikhil%20Raj%E2%80%99s%20Quant-X%20Portfolio.png",
    shortDescription:
      "A production-oriented C++ trading engine focused on order matching, order books and market data workflows.",
    description:
      "A performance-driven system designed around order matching, real-time market behavior, and low-level engineering fundamentals.",
    problem:
      "High-frequency trading and matching systems require accurate order processing with minimal latency and robust data handling.",
    solution:
      "Quant-X models a matching engine and order book using carefully chosen data structures and modern C++ for scalable, deterministic processing.",
    architecture:
      "A layered architecture with order ingestion, matching logic, market data management, and clean service boundaries, built with CMake.",
    technologies: ["C++", "CMake", "Data Structures", "Order Book", "Matching Engine", "Market Data"],
    githubUrl: "https://github.com/nikh240103026-debug/QuantX",
    liveUrl: "#",
    featured: true,
    category: "Systems / Quant",
    domain: "Systems",
    status: "In development",
    year: "2026",
    features: ["Order book simulation", "Matching engine workflow", "Market data handling", "Low-latency software patterns"],
    challenges: ["Designing deterministic matching logic", "Balancing performance and readability", "Reasoning about edge-case trade flow"],
    whatILearned: ["Low-level systems thinking", "Data-structure driven problem solving", "Production-minded performance engineering"],
    motif: "graph",
    hue: 190,
  },
  {
    title: "COA Lab",
    slug: "coa-lab",
    tagline: "Computer architecture, finally visual.",
    shortDescription:
      "A complete Computer Organization & Architecture platform: 10 chapters, working diagrams, practice tests, revision tools and a streamed AI doubt solver.",
    description:
      "COA Lab is a focused learning and revision platform for Computer Organization & Architecture. It combines structured chapter notes, Mermaid diagrams, progress tracking, practice tests, revision tools, bookmarks and a streamed AI doubt solver in one Next.js application.",
    problem: "COA is diagram-heavy and numerical, yet most study material is static PDFs with no feedback loop for practice or doubts.",
    solution:
      "Ten chapters from data representation to multiprocessors, each with key points, formulas, exam tips, worked examples and diagrams, plus chapter tests, a timed mock exam, flashcards, a formula sheet and an AI solver with Explain, Numerical, Beginner and Exam modes.",
    architecture:
      "Next.js App Router with React 19 and TypeScript; Recharts dashboards; Mermaid diagrams; streamed AI responses from a server route; progress, bookmarks and chat history in localStorage; routes protected by a signed HTTP-only session cookie.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Recharts", "Mermaid", "LLM API"],
    githubUrl: "https://github.com/nikh240103026-debug/coa-learning-platform",
    liveUrl: "https://coa-learning-platform.vercel.app",
    featured: false,
    category: "AI / Education",
    domain: "AI & EdTech",
    status: "Live",
    year: "2026",
    metrics: [
      { value: "10", label: "Chapters" },
      { value: "4", label: "AI solver modes" },
    ],
    features: [
      "Dashboard with completion, quiz scores, streaks and weak topics",
      "Structured notes with formulas, tables, worked examples and diagrams",
      "Chapter tests, timed mock exam, flashcards and formula sheet",
      "Streamed AI doubt solver scoped to a chapter",
      "Command palette search with Ctrl+K and bookmarks",
    ],
    challenges: ["Turning dense syllabus content into structured, searchable data", "Streaming AI responses with retry and clear states"],
    whatILearned: ["Content modelling for learning products", "Streaming UX for AI features"],
    motif: "circuit",
    hue: 38,
  },
  {
    title: "CompilerLab",
    slug: "compilerlab",
    tagline: "From regex to real Lex/Yacc, step by step.",
    shortDescription:
      "Learn Compiler Design from theory to practice: lessons, step-by-step visualizers, real Lex/Yacc/C labs, a regex and automata engine, and an AI tutor. Runs fully local.",
    description:
      "CompilerLab is a local-first learning environment for compiler design. It ships a regex and automata engine, a lexer generator, eight step-by-step visualizers, lessons and a lab with a code editor, terminal, token stream and visual trace. Real flex, bison and gcc are used when installed, with a built-in simulated engine as a fallback.",
    problem:
      "Compiler design is taught as theory, while the tools (Lex, Yacc, C toolchains) are hard to set up and give students little visibility into what happens step by step.",
    solution:
      "Pair each concept with a visualizer and a runnable lab. Jobs run in isolated folders with time, output and memory limits, and the app stays fully usable offline with AI as an optional add-on.",
    architecture: "TypeScript app with a local server, SQLite storage (falling back to node:sqlite), a doctor script that checks the toolchain, and Gemini as the only network call.",
    technologies: ["TypeScript", "Node.js", "SQLite", "Automata", "Lex/Yacc", "Gemini API"],
    githubUrl: "https://github.com/nikh240103026-debug/compilerlab",
    liveUrl: "#",
    featured: false,
    category: "Education / Systems",
    domain: "AI & EdTech",
    status: "In development",
    year: "2026",
    metrics: [
      { value: "8", label: "Step-by-step visualizers" },
      { value: "100%", label: "Local-first" },
    ],
    features: [
      "Regex and automata engine with a lexer generator",
      "Eight step-by-step visualizers",
      "Lab with editor, terminal, build log, generated files and token stream",
      "Real or simulated Lex execution with resource limits",
      "Setup, doctor, backup and reset commands",
    ],
    challenges: ["Cross-platform toolchain detection", "Safe execution limits for student code"],
    whatILearned: ["Building developer tooling", "Designing for offline-first reliability"],
    motif: "stack",
    hue: 14,
  },
  {
    title: "NetLab",
    slug: "netlab",
    tagline: "Computer networks you can practise.",
    shortDescription:
      "A Computer Networks learning platform with structured notes, practical labs, assessments, calculators, progress tracking and a Gemini-powered doubt solver.",
    description:
      "NetLab is part of my series of AI-assisted CS learning platforms. It gives engineering students one place for Computer Networks notes, labs, chapter assessments, calculators and an AI doubt solver.",
    problem: "Networking concepts are abstract and practice tools are scattered across many websites.",
    solution: "Combine notes, diagrams, calculators, labs and assessments with progress tracking and contextual AI help.",
    architecture: "Next.js with TypeScript, Mermaid diagrams, Recharts progress views, Markdown rendering, JWT-based sessions and the Gemini API for doubt solving.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Mermaid", "Recharts", "Gemini API"],
    githubUrl: "https://github.com/nikh240103026-debug/NetLab",
    liveUrl: "https://net-lab-gamma.vercel.app",
    featured: false,
    category: "AI / Education",
    domain: "AI & EdTech",
    status: "Live",
    year: "2026",
    features: ["Structured notes", "Practical labs", "Chapter assessments", "Network calculators", "AI doubt solver"],
    challenges: ["Making protocols and layers tangible", "Reusing a learning-platform architecture across subjects"],
    whatILearned: ["Building a reusable platform pattern for a product series"],
    motif: "wave",
    hue: 172,
  },
  {
    title: "SevaAI Manipur",
    slug: "sevaai-manipur",
    tagline: "Find where public services fall short.",
    shortDescription:
      "A decision-support platform that finds welfare and public-service gaps with coverage-gap analysis, anomaly detection and area prioritisation for officials.",
    description:
      "SevaAI Manipur is an intelligence and decision-support layer for welfare and public-service data. It combines service data, performs coverage-gap analysis, detects unusual patterns, prioritises areas, explains AI results and supports intervention tracking.",
    problem:
      "Welfare and public-service information is fragmented across schemes and systems, making it hard for officials to see areas with multiple service gaps and prioritise interventions.",
    solution:
      "A unified analytics layer that scores coverage gaps per area, flags anomalies and explains why an area is prioritised, built on synthetic data that is clearly labelled as such.",
    architecture: "Next.js + TypeScript frontend with a FastAPI (Python) backend; PostGIS, scikit-learn and Leaflet maps planned.",
    technologies: ["Python", "FastAPI", "Next.js", "TypeScript", "Data Analytics"],
    githubUrl: "https://github.com/nikh240103026-debug/sevaai-manipur",
    liveUrl: "https://sevaai-manipur-psi.vercel.app",
    featured: false,
    category: "Civic Tech / Analytics",
    domain: "Civic Tech",
    status: "Prototype",
    year: "2026",
    features: ["Coverage-gap analysis", "Anomaly detection", "Area prioritisation", "Explainable results", "Intervention tracking"],
    challenges: ["Responsible use of synthetic data", "Keeping personally identifiable information out by design"],
    whatILearned: ["Designing analytics for decision-makers", "Privacy-first civic data products"],
    motif: "grid",
    hue: 184,
  },
  {
    title: "YuvrajFX Agency OS",
    slug: "yuvrajfx-agency-os",
    tagline: "The operating system for a video agency.",
    shortDescription:
      "Clients, projects, deliverables, invoices, payments, a sales pipeline, tasks and a client portal for a video editing and motion design agency.",
    description:
      "YuvrajFX Agency OS runs a video editing and motion design agency. The React frontend and Express API ship as one application backed by PostgreSQL, with approval-gated automations so nothing goes out without the owner's consent.",
    problem: "Small creative agencies juggle clients, deliverables, invoices and leads across spreadsheets and chats.",
    solution:
      "One app for the whole business: every dashboard figure is calculated from records, multi-currency invoicing, reminders become drafts that wait for approval, and demo data is clearly badged and removable.",
    architecture: "React + Express monolith on PostgreSQL, owner setup flow, optional SMTP for approved emails, Windows one-click launcher.",
    technologies: ["React", "Express", "Node.js", "PostgreSQL", "TypeScript"],
    githubUrl: "https://github.com/nikh240103026-debug/yuvrajfx-agency-os",
    liveUrl: "#",
    featured: false,
    category: "Product / SaaS",
    domain: "Product",
    status: "Completed",
    year: "2026",
    features: ["Client & project management", "Invoices, payments and money reports", "Sales pipeline", "Client portal", "Approval-gated automations"],
    challenges: ["Multi-currency reporting", "Safe demo data that never mixes with real records"],
    whatILearned: ["Building software for a real business owner", "Designing human approval into automation"],
    motif: "stack",
    hue: 330,
  },
  {
    title: "ReelReview",
    slug: "reel-review",
    tagline: "Structured feedback for video editors.",
    shortDescription: "Video review, client feedback and editing-job management for an editing agency, with an AI review draft mode.",
    description:
      "ReelReview lets editors share cuts, collect client feedback and manage editing jobs. It uses an embedded PGlite database locally and Supabase PostgreSQL plus S3-compatible storage in production, with short-lived signed URLs for video transfers.",
    problem: "Video feedback over chat and email is vague, scattered and hard to track against versions.",
    solution: "A dedicated review tool with structured feedback, editor access keys, multipart uploads and an optional AI review assistant.",
    architecture: "Next.js app, PGlite (local) / Supabase Postgres (prod), S3-compatible object storage with presigned URLs, ffmpeg tooling for tests.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Supabase", "S3 Storage"],
    githubUrl: "https://github.com/nikh240103026-debug/reel-review",
    liveUrl: "https://reel-review-eta.vercel.app",
    featured: false,
    category: "Product / Media",
    domain: "Product",
    status: "Live",
    year: "2026",
    features: ["Video uploads with signed URLs", "Client feedback threads", "Editing-job management", "AI review drafts"],
    challenges: ["Durable storage on serverless hosting", "Large file uploads within free-tier limits"],
    whatILearned: ["Media pipelines on the web", "Object storage security patterns"],
    motif: "wave",
    hue: 350,
  },
  {
    title: "Fraud Transaction Detection",
    slug: "fraud-detection",
    tagline: "Catching the rare signal in noisy data.",
    imageUrl: "/images/Banking%20Fraud%20Detection%20Showcase.png",
    shortDescription: "Machine learning system for identifying suspicious or fraudulent credit card transactions in real time.",
    description: "A classification-focused project designed to detect anomalous patterns in financial data and surface risk signals early.",
    problem: "Financial fraud detection depends on identifying subtle, rare anomalies in large transaction datasets.",
    solution: "This project combines data preprocessing, feature engineering, and ML classification to separate legitimate and suspicious behavior.",
    architecture: "A structured ML pipeline from data ingestion through feature selection, model training, validation, and insight visualization.",
    technologies: ["Python", "Pandas", "Scikit-learn", "Matplotlib", "Feature Engineering"],
    githubUrl: "https://github.com/nikh240103026-debug/Fraud-Detection-System",
    liveUrl: "#",
    featured: false,
    category: "AI / Data Science",
    domain: "FinTech & ML",
    status: "Completed",
    year: "2026",
    features: ["Anomaly detection flow", "Feature engineering", "Model evaluation", "Risk signal visualization"],
    challenges: ["Handling imbalanced class data", "Choosing meaningful features", "Interpreting model behavior"],
    whatILearned: ["ML pipeline design", "Data quality and model interpretation", "Risk-based analytics thinking"],
    motif: "graph",
    hue: 0,
  },
  {
    title: "Credit Default Risk",
    slug: "credit-default-risk",
    tagline: "Who repays, and why.",
    imageUrl: "/images/Credit%20Risk%20Dashboard%20Showcase.png",
    shortDescription: "Risk model that predicts whether a borrower will default on a loan within two years.",
    description: "A credit risk project centered on building analytical workflows and prediction models for borrower evaluation.",
    problem: "Credit risk assessment depends on understanding borrower behavior and risk exposure from historical data.",
    solution: "This project builds risk profiles using structured data and classification techniques for practical evaluation.",
    architecture: "An analytical pipeline covering preprocessing, modeling, and interpretation for lending risk classification.",
    technologies: ["Python", "Pandas", "Scikit-learn", "Imbalanced Data", "Risk Analytics"],
    githubUrl: "https://github.com/nikh240103026-debug/credit-default-risk",
    liveUrl: "#",
    featured: false,
    category: "AI / Finance",
    domain: "FinTech & ML",
    status: "Completed",
    year: "2026",
    features: ["Risk scoring", "Classification model", "Feature evaluation", "Decision insight"],
    challenges: ["Dealing with class imbalance", "Selecting relevant variables", "Model optimization under business constraints"],
    whatILearned: ["Finance-oriented data thinking", "Modeling under uncertainty", "Risk metrics interpretation"],
    motif: "bars",
    hue: 222,
  },
  {
    title: "Customer Segmentation",
    slug: "customer-segmentation-system",
    tagline: "Five segments, one clear strategy.",
    imageUrl: "/images/Customer%20Segmentation%20Dashboard%20Showcase.png",
    shortDescription: "Groups customers into five behavioral segments with K-Means clustering and turns them into business insight.",
    description: "A segmentation-driven analytics project focused on turning customer data into meaningful clusters and business insights.",
    problem: "Businesses need actionable customer groups to target campaigns and improve retention strategies.",
    solution: "The project applies clustering and exploratory data analysis to segment users into distinct, interpretable groups.",
    architecture: "A data analysis pipeline covering preprocessing, feature scaling, clustering, and result interpretation for decision support.",
    technologies: ["Python", "Pandas", "NumPy", "Scikit-learn", "Plotly", "Data Analysis"],
    githubUrl: "https://github.com/nikh240103026-debug/customer-segmentation",
    liveUrl: "#",
    featured: false,
    category: "Data Science",
    domain: "FinTech & ML",
    status: "Completed",
    year: "2026",
    features: ["Customer clustering", "Behavioral profiling", "Data visualization", "Buyer segmentation insight"],
    challenges: ["Choosing segmentation strategy", "Validating cluster quality", "Making output interpretable"],
    whatILearned: ["Practical unsupervised learning", "Insight-driven analytics", "Visualization as communication"],
    motif: "nodes",
    hue: 45,
  },
  {
    title: "Loan Prediction",
    slug: "loan-prediction",
    tagline: "Decision support for lending.",
    imageUrl: "/images/Loan%20Prediction%20System%20Dashboard.png",
    shortDescription: "Machine learning application for predicting loan approval outcomes based on applicant attributes.",
    description: "A supervised learning project designed to predict creditworthiness and provide a structured decision support workflow.",
    problem: "Loan approval decisions involve multiple risk factors and require data-driven support to reduce uncertainty.",
    solution: "The project builds a classification model using applicant data and evaluates performance for a practical business scenario.",
    architecture: "Pipeline-driven ML workflow with cleaning, encoding, model selection, evaluation, and feature importance analysis.",
    technologies: ["Python", "Scikit-learn", "Pandas", "Feature Engineering", "Classification"],
    githubUrl: "",
    liveUrl: "#",
    featured: false,
    category: "Machine Learning",
    domain: "FinTech & ML",
    status: "Completed",
    year: "2026",
    features: ["Risk classification", "Model comparison", "Feature analysis", "Decision-support output"],
    challenges: ["Handling mixed data types", "Balancing explainability and accuracy", "Understanding model trade-offs"],
    whatILearned: ["Model selection for business use cases", "Transparent evaluation metrics", "Feature importance interpretation"],
    motif: "bars",
    hue: 140,
  },
  {
    title: "Titanic Survival Predictor",
    slug: "titanic-survival-predictor",
    tagline: "The classic, done carefully.",
    imageUrl: "/images/titanic-survival-predictor.png",
    shortDescription: "Classification project for predicting survival outcomes from historical Titanic passenger data.",
    description: "A classic data science classification problem used to sharpen feature handling, evaluation, and model interpretation.",
    problem: "Historical passenger data contains patterns that reveal survival likelihood, but the relationships are mixed and noisy.",
    solution: "The project uses supervised learning and data preprocessing to build a reliable predictive model from the dataset.",
    architecture: "A compact data science workflow with cleaning, feature engineering, model training, and performance comparison.",
    technologies: ["Python", "Pandas", "Scikit-learn", "Classification", "Data Cleaning"],
    githubUrl: "https://github.com/nikh240103026-debug/titanic-survival-predictor",
    liveUrl: "#",
    featured: false,
    category: "Machine Learning",
    domain: "FinTech & ML",
    status: "Completed",
    year: "2026",
    features: ["Survival probability model", "Model comparison", "Feature analysis", "Clear performance metrics"],
    challenges: ["Missing value handling", "Feature selection", "Comparing model quality"],
    whatILearned: ["Core ML fundamentals", "Data cleaning discipline", "Accessible model evaluation"],
    motif: "wave",
    hue: 210,
  },
];

export const projectDomains: ProjectDomain[] = ["AI & EdTech", "FinTech & ML", "Civic Tech", "Systems", "Product"];

/** True when a URL is a real, usable link rather than a placeholder. */
export function hasLink(url: string | undefined): url is string {
  return Boolean(url && url !== "#" && !url.startsWith("["));
}

export type JourneyItem = {
  period: string;
  title: string;
  description: string;
  highlights: string[];
};

export const experience: JourneyItem[] = [
  {
    period: "Year 1 · 2024–25",
    title: "Foundation",
    description:
      "Built my foundation in programming, problem solving, and core computing concepts while developing curiosity in software and AI.",
    highlights: ["C, C++ and Python fundamentals", "Problem-solving practice", "First steps into data science"],
  },
  {
    period: "Year 2 · 2025–26",
    title: "DSA, development and a FinTech ML portfolio",
    description:
      "Went deep on data structures and software engineering, joined case competitions and solution challenges, and built a set of finance-focused ML projects.",
    highlights: [
      "GDG on Campus Solution Challenge",
      "eDC IIT Delhi Blueprint 6.0 and the NationBuilding case study competition",
      "Fraud detection, credit default risk, customer segmentation and FinanSafe Pro",
      "Binary tree and BST implementations in C++",
    ],
  },
  {
    period: "Year 3 · 2026–27",
    title: "Full-stack AI products, shipped",
    description:
      "Moved from models to products: AI learning platforms, a C++ matching engine, civic-tech agents and software for real businesses, often leading the team.",
    highlights: [
      "J.P. Morgan Investment Banking job simulation",
      "QuantumLearn AI and the Quant-X engine",
      "Sahayak for the Forge Gen AI Buildathon",
      "COA Lab, CompilerLab and NetLab learning series",
      "YuvrajFX Agency OS and ReelReview for a video agency",
    ],
  },
];

export const certifications: CertificationType[] = [
  {
    title: "Investment Banking Job Simulation",
    issuer: "J.P. Morgan · Forage",
    date: "July 18, 2026",
    description:
      "Completed practical tasks in M&A target research, auction-process analysis, financial analysis, and investment recommendations.",
    certificateImage: "/images/certificates/certificateJPM.jpg",
  },
  {
    title: "GDG on Campus Solution Challenge",
    issuer: "Google Developer Groups On Campus · Hack2skill",
    date: "2025",
    description: "Certificate of Achievement recognizing initiative and contribution to the GDG on Campus Solution Challenge.",
    credentialId: "2025H2SOLGSC-106840",
    certificateImage: "/images/certificates/certificateGDG.jpg",
  },
  {
    title: "NationBuilding Case Study Competition 2026",
    issuer: "Nation With NAMO · Unstop",
    date: "January 18, 2026",
    description: "Participation in the Presentation Submission Round of the NationBuilding Case Study Competition 2026.",
    certificateImage: "/images/certificates/certificateNationBuildingHackathon.jpg",
  },
  {
    title: "eDC's Blueprint 6.0",
    issuer: "eDC, IIT Delhi · Unstop Holiday Fest",
    date: "2025",
    description: "Participation in eDC's Blueprint 6.0 during Unstop Holiday Fest 2025 as a student from IIIT Senapati, Manipur.",
    certificateImage: "/images/certificates/certificateEDCIITD.jpg",
  },
];

export const suggestedPrompts = [
  "Who is Nikhil?",
  "What is Sahayak?",
  "Tell me about QuantumLearn AI",
  "What's his tech stack?",
  "How can I contact him?",
];

export const educationCourses = [
  "Data Structures & Algorithms",
  "Design & Analysis of Algorithms",
  "Operating Systems",
  "Computer Networks",
  "Computer Organization",
  "Compiler Design",
  "Database Systems",
  "Probability & Statistics",
  "Artificial Intelligence",
  "Machine Learning",
];
