// ─── PORTFOLIO CONTENT ───────────────────────────────────────────────────────
// Single source of truth for every piece of text on the site.
// Images: originals live in public/images/, web-optimized copies in public/images/web/.
// Videos: public/videos/.

export const profile = {
  name: "Rayhan Adji Santoso",
  firstName: "Rayhan",
  role: "Data Analyst · Business Intelligence · Full-Stack Developer",
  roles: ["Data Analyst", "Business Intelligence", "Full-Stack Developer"],
  headline: ["Turning Data Into Insights.", "Building Technology Into Impact."],
  intro:
    "I'm a Data Analyst and Full-Stack Developer who transforms complex data into actionable business insights and builds intelligent web applications that solve real-world problems.",
  photo: "/images/web/profile.jpg",
  photoOriginal: "/images/profile.jpg",
  location: "Bandung, Indonesia",
  email: "rayhanadjis@gmail.com",
  phone: "+62 812-2240-4877",
  whatsapp: "https://wa.me/6281222404877",
  linkedin: "https://www.linkedin.com/in/rayhan-adji-santoso",
  github: "https://github.com/RayhanAdjiSantoso",
  instagram: "https://instagram.com/rayhanadjii",
  // Set to a file in /public (e.g. "/cv/Rayhan-Adji-Santoso-CV.pdf") to show a "Download CV" link.
  cv: "",
};

export const highlights = [
  {
    kind: "count",
    value: 33,
    suffix: "",
    label: "Active clients",
    detail: "Served by ATLAS, the internal analytics & automation platform I built and deployed.",
  },
  {
    kind: "shift",
    from: "1–2 hrs",
    to: "~5 min",
    label: "Performance reporting",
    detail: "Automated report generator for Meta Ads, Shopee Ads and TikTok Ads.",
  },
  {
    kind: "count",
    value: 500,
    suffix: "+",
    label: "Residential units",
    detail: "Payment tracking digitalized by the IPL Management System.",
  },
  {
    kind: "shift",
    from: "30–60 min",
    to: "Seconds",
    label: "Shopee Ads workflow",
    detail: "Manual optimization replaced by custom browser extensions.",
  },
];

export const about = {
  lead: "I bridge the gap between data analytics and software engineering.",
  paragraphs: [
    "Most business problems sit somewhere between the data and the tools people use every day. I work on both sides: I dig into the numbers to understand what is really happening, then build the applications, pipelines and dashboards that make the answer usable.",
    "That combination has shaped everything I've shipped, from a reporting platform serving 33 clients at a digital marketing consultancy, to a payment system for a 500+ unit apartment complex, to a routing tool for package couriers. Each started as an analytical question and ended as working software.",
  ],
  education: {
    school: "Parahyangan Catholic University (UNPAR)",
    field: "Informatics",
    status: "Graduate",
    gpa: "2.92 / 4.00",
    location: "Bandung, Indonesia",
  },
  strengths: [
    "Analytical thinking",
    "Business problem-solving",
    "Data-driven decision-making",
    "Full-stack development",
    "System integration",
    "Process automation",
  ],
  process: [
    { step: "01", title: "Understand", text: "Frame the business problem and the decision it needs to support." },
    { step: "02", title: "Analyze", text: "Query, clean and model the data to find what actually matters." },
    { step: "03", title: "Build", text: "Design and develop the application, dashboard or pipeline." },
    { step: "04", title: "Automate", text: "Remove manual steps so insight arrives in minutes, not hours." },
  ],
};

export const expertise = [
  {
    id: "data",
    eyebrow: "Expertise 01",
    title: "Data Analytics & Business Intelligence",
    summary:
      "Turning raw, scattered data into dashboards, reports and analyses that people use to make decisions.",
    items: [
      "Data Analysis",
      "SQL & Database Querying",
      "Statistical Analysis",
      "Data Visualization",
      "Dashboard Development",
      "Business Intelligence",
      "Digital Advertising Analytics",
      "Performance Monitoring",
      "Data-Driven Decision Making",
    ],
    tools: ["Python", "R", "SQL", "Plotly", "Streamlit", "PostgreSQL"],
  },
  {
    id: "dev",
    eyebrow: "Expertise 02",
    title: "Full-Stack Web Development",
    summary:
      "Building and deploying production web applications, integrations and automation tools end to end.",
    items: [
      "Frontend Development",
      "Backend Development",
      "Database Design",
      "REST API Development",
      "System Integration",
      "Web Application Development",
      "Workflow Automation",
      "Browser Extension Development",
    ],
    tools: ["React.js", "Node.js", "Express", "JavaScript", "PostgreSQL", "MySQL"],
  },
];

// ─── PROJECTS ────────────────────────────────────────────────────────────────
// Order = display order (most impactful first).
// `featured: true` renders the project as a large card with its demo video.
// `group: "mil"` = production work at MIL Digital; everything else is listed under "Earlier projects".
// Demo videos: public/videos/demos/ (H.264, 1080p30), posters: public/images/demos/ (1280×720).
// `previewStart` = second of the demo the muted hover preview starts from (skips the title card).
export const projects = [
  {
    id: "atlas",
    featured: true,
    group: "mil",
    title: "ATLAS",
    subtitle: "Internal Analytics & Automation Platform",
    context: "MIL Digital Marketing Consultant",
    category: "Analytics + Full-Stack",
    description:
      "A full-stack internal platform that brings analytics, performance reporting and advertising automation together for 33 active clients.",
    problem:
      "Client reporting across Meta Ads, Shopee Ads and TikTok Ads was manual and took 1–2 hours, and Shopee Ads optimization took 30–60 minutes of repetitive work.",
    contribution: "Built and deployed the platform end to end, from database to dashboard.",
    solution:
      "One platform that collects advertising data automatically, monitors performance across every client in a single dashboard, and generates reports on demand.",
    features: [
      "Cross-client performance dashboard",
      "Automated Performance Report Generator for Meta Ads, Shopee Ads and TikTok Ads, with AI insights",
      "Automated Meta Ads data pipelines using the Meta Marketing API and Google Apps Script",
      "Shopee Ads optimization browser extensions",
    ],
    implementation:
      "React frontend, Node.js backend and PostgreSQL database, integrated with the Meta Marketing API and Google Apps Script pipelines.",
    impact: [
      { value: "33", label: "active clients on the platform" },
      { value: "1–2 hrs → ~5 min", label: "reporting time" },
      { value: "30–60 min → secs", label: "Shopee Ads workflows" },
    ],
    tech: ["React", "Node.js", "PostgreSQL", "Meta Marketing API", "Google Apps Script", "Browser Extensions"],
    videoUrl: "/videos/demos/atlas.mp4",
    thumbnail: "/images/demos/atlas.jpg",
    videoDuration: "0:56",
    previewStart: 5,
  },
  {
    id: "shopee-ads",
    featured: true,
    group: "mil",
    title: "Shopee Ads Optimizer",
    subtitle: "Chrome extension for Shopee Seller Centre ads",
    context: "MIL Digital Marketing Consultant",
    category: "Browser Extension",
    description:
      "A Manifest V3 Chrome extension that reads ad performance straight from Shopee Seller Centre, computes a Rate-of-Target baseline from three months of data, and labels every running ad with its next action.",
    problem:
      "Optimizing Shopee ads meant exporting data, rebuilding targets in spreadsheets and judging every ad by hand: 30–60 minutes of repetitive work per account.",
    contribution: "Designed and built the extension: DOM scraping, ROT and index logic, on-page labels and Excel export.",
    solution:
      "A side panel that captures the account's baseline once, then injects Final Action labels (budget or Target ROAS changes, kill candidates) next to every running ad and exports a formatted Excel dashboard.",
    features: [
      "ROT (Rate of Target) for ROAS and cost-per-order from 3 completed months",
      "Final Action label on every running ad, with suggested budget or Target ROAS",
      "Data-driven ROAS : CPP index weighting and a break-even CPP guard",
      "One-click Excel dashboard export (ExcelJS) and daily spend tracking",
    ],
    implementation:
      "Plain JavaScript Chrome MV3 extension with a side panel, content scripts that read Seller Centre's ad table, and ExcelJS for in-browser workbook generation. Covered by Node test suites for the ROT and action logic.",
    impact: [
      { value: "30–60 min → secs", label: "per-account optimization" },
      { value: "3 months", label: "of data behind every target" },
    ],
    tech: ["JavaScript", "Chrome MV3", "Side Panel API", "ExcelJS", "DOM analysis"],
    videoUrl: "/videos/demos/shopee-ads-optimizer.mp4",
    thumbnail: "/images/demos/shopee-ads-optimizer.jpg",
    videoDuration: "0:38",
    previewStart: 18,
    demoNote: "Recorded on a simulated Seller Centre page with dummy data; the side panel and on-page labels are the extension's real output.",
  },
  {
    id: "academy",
    group: "mil",
    title: "MIL Digital Academy",
    subtitle: "Gamified onboarding & training platform",
    context: "MIL Digital Marketing Consultant",
    category: "Full-Stack + EdTech",
    description:
      "A gamified learning platform for new strategists: 9 tracks, 39 modules and 361 quiz questions, with Miles (XP), levels, streaks, badges and collectible insight cards.",
    problem:
      "Onboarding depended on senior staff explaining the same frameworks repeatedly, with no consistent way to see whether a trainee was ready.",
    contribution: "Built the learning app, quiz engine, progress system and content tooling.",
    solution:
      "A self-paced curriculum where a module unlocks only after an 80% quiz pass and a mentor-reviewed practical task, with progress visible to mentors.",
    features: [
      "Curriculum map with gated modules across 9 tracks",
      "Quiz engine with per-answer coaching and score review",
      "Miles, levels, streaks, badges and Aha! cards",
      "Framework Finder, mentor review console and Content Studio",
    ],
    implementation:
      "React 18 + TypeScript (Vite) frontend with a Node.js API on PostgreSQL, session auth and optional SSO via the Workplace OIDC provider.",
    impact: [
      { value: "39 modules", label: "across 9 learning tracks" },
      { value: "361", label: "quiz questions with explanations" },
    ],
    tech: ["React", "TypeScript", "Vite", "Node.js", "PostgreSQL"],
    videoUrl: "/videos/demos/mil-digital-academy.mp4",
    thumbnail: "/images/demos/mil-digital-academy.jpg",
    videoDuration: "0:44",
    previewStart: 16,
  },
  {
    id: "workplace",
    group: "mil",
    title: "MIL Digital Workplace",
    subtitle: "Company OS for a hybrid team",
    context: "MIL Digital Marketing Consultant",
    category: "Full-Stack",
    description:
      "An internal operating system covering WFO/WFH work plans, leave and approvals, attendance, client portfolio, workload capacity and company hub.",
    problem:
      "Hybrid-work plans, leave requests and approvals lived in chats and spreadsheets, with no single view of compliance or team capacity.",
    contribution: "Built the application end to end, from data model and server actions to UI.",
    solution:
      "One system where employees plan their month against policy, leaders approve in two layers, and management sees workload and client coverage.",
    features: [
      "Policy-aware monthly planner with auto-generate",
      "Two-layer approvals with delegation",
      "Workload & capacity planning per person and client",
      "Client portfolio, internal events and company hub",
    ],
    implementation:
      "Next.js 15 App Router with Server Actions, React 19, Prisma on PostgreSQL, Tailwind and Radix UI, tested with Vitest.",
    impact: [{ value: "2-layer", label: "auditable approval workflow" }],
    tech: ["Next.js", "React", "Prisma", "PostgreSQL", "Tailwind CSS"],
    videoUrl: "/videos/demos/mil-digital-workplace.mp4",
    thumbnail: "/images/demos/mil-digital-workplace.jpg",
    videoDuration: "0:46",
    previewStart: 10,
  },
  {
    id: "landing-cms",
    group: "mil",
    title: "Landing Page & CMS",
    subtitle: "Marketing site with custom CMS and analytics",
    context: "MIL Digital Marketing Consultant",
    category: "Web + CMS",
    description:
      "MIL Digital's marketing site rebuilt on a custom CMS: schema-driven section editor with draft and publish, first-party analytics with heatmaps, and a drag-and-drop landing page builder.",
    problem: "Every copy or campaign-page change on the website required a developer.",
    contribution: "Built the server-rendered site, the CMS, analytics pipeline and page builder.",
    solution:
      "A pixel-faithful server-rendered site whose content, campaign pages and analytics are managed by the marketing team in the CMS.",
    features: [
      "Section editor with draft, preview, publish and version history",
      "First-party analytics: traffic, CTA clicks, video and heatmaps",
      "Template-based landing page builder (Puck)",
      "Row-level security in PostgreSQL",
    ],
    implementation:
      "Next.js 16 and React 19 with Better Auth, PostgreSQL with RLS, S3-compatible object storage and the Puck visual editor.",
    impact: [],
    tech: ["Next.js", "React", "TypeScript", "PostgreSQL", "Better Auth", "Puck"],
    videoUrl: "/videos/demos/landing-page-cms.mp4",
    thumbnail: "/images/demos/landing-page-cms.jpg",
    videoDuration: "0:43",
    previewStart: 5,
  },
  {
    id: "brand-check",
    group: "mil",
    title: "Brand Potential Check",
    subtitle: "Gamified diagnostic quiz & lead magnet",
    context: "MIL Digital Marketing Consultant",
    category: "Web + Lead Gen",
    description:
      "A 14-question interactive diagnostic that identifies which growth gap holds a brand back, then exchanges a tailored PDF playbook for a scored lead.",
    problem: "Inbound leads arrived with little context about the brand's real problem.",
    contribution: "Built the quiz flow, result logic, lead capture, CRM and funnel analytics.",
    solution:
      "Brand owners get a personalised diagnosis; the sales team gets a qualified lead with answers, gap and score.",
    features: [
      "Branching quiz with answer review",
      "Gap diagnosis with Growth Map and priorities",
      "Lead form with validation and lead scoring",
      "Leads CRM and funnel statistics in the CMS",
    ],
    implementation:
      "Server-rendered Next.js 16 page with vanilla JS quiz logic, PostgreSQL for leads and stats, and a CMS for gaps, PDF variants and industry rules.",
    impact: [{ value: "6 gaps", label: "diagnosed with matching PDF variants" }],
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Lead scoring"],
    videoUrl: "/videos/demos/brand-potential-check.mp4",
    thumbnail: "/images/demos/brand-potential-check.jpg",
    videoDuration: "0:52",
    previewStart: 5,
  },
  {
    id: "linktree",
    group: "mil",
    title: "Link Tree Studio",
    subtitle: "Self-hosted link-in-bio with CMS",
    context: "MIL Digital Marketing Consultant",
    category: "Web + CMS",
    description:
      "A self-hosted link-in-bio page with its own studio: editable buttons, draft and publish with version history, responsive preview and cookie-free click analytics.",
    problem: "The bio link depended on a third-party tool with limited branding and no ownership of the data.",
    contribution: "Built the public page, the studio and the analytics.",
    solution: "A fast, on-brand bio page the marketing team edits and measures itself.",
    features: [
      "Reorder, duplicate, hide or retarget buttons",
      "Draft → publish with version notes and rollback",
      "Click analytics per button and traffic source",
      "Responsive preview at four device widths",
    ],
    implementation: "Next.js 16 route handler rendering plain HTML, PostgreSQL, Better Auth for the studio.",
    impact: [],
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Better Auth"],
    videoUrl: "/videos/demos/link-tree.mp4",
    thumbnail: "/images/demos/link-tree.jpg",
    videoDuration: "0:40",
    previewStart: 5,
  },
  {
    id: "tiktok-tracker",
    group: "mil",
    title: "TikTok Spending Tracker",
    subtitle: "Chrome extension for daily GMV Max spend",
    context: "MIL Digital Marketing Consultant",
    category: "Browser Extension",
    description:
      "A Chrome extension that records the TikTok Ads dashboard's own API calls once per account, then replays them to pull daily GMV Max cost for any date range.",
    problem: "Daily ad spend per branch had to be copied by hand from the TikTok Ads dashboard, one date at a time.",
    contribution: "Built the extension: request recording, field detection, replay and side panel.",
    solution: "Record once, then fetch a whole date range in one click and paste it straight into a spreadsheet.",
    features: [
      "One-time per-account API recording",
      "Automatic detection of the Cost field",
      "Date-range batches with live progress",
      "Tab-separated copy for Google Sheets",
    ],
    implementation: "Plain JavaScript Manifest V3 extension with a service worker, page hook for fetch/XHR, and the Side Panel API.",
    impact: [],
    tech: ["JavaScript", "Chrome MV3", "Side Panel API"],
    videoUrl: "/videos/demos/tiktok-spending-tracker.mp4",
    thumbnail: "/images/demos/tiktok-spending-tracker.jpg",
    videoDuration: "0:36",
    previewStart: 5,
  },
  {
    id: "ipl",
    title: "IPL Management System",
    subtitle: "Payment tracking & BI for 500+ residential units",
    context: "The Jarrdin @Cihampelas Apartment",
    category: "Full-Stack + BI",
    description:
      "Full-stack BI web application for Environmental Maintenance Fee (IPL) data visualization with role-based access control and PDF export.",
    problem:
      "IPL payments for 500+ units were tracked in manual spreadsheets, split across two separate systems, and reports took hours to produce.",
    contribution: "Designed and built the full-stack system, including the database integration.",
    solution:
      "A single web application that digitalizes payment tracking, unifies the two siloed systems and produces reports in minutes.",
    features: [
      "Integrated PostgreSQL and MySQL from two previously separate systems",
      "Role-based access control for Admin, Data Analyst and End User",
      "Interactive data visualizations with PDF export",
      "Structured digital input replacing manual spreadsheets to reduce data-entry errors",
    ],
    implementation: "React.js frontend with a Node.js / Express API over PostgreSQL and MySQL.",
    impact: [
      { value: "500+", label: "residential units digitalized" },
      { value: "Hours → minutes", label: "report generation" },
      { value: "2 → 1", label: "siloed systems unified" },
    ],
    tech: ["React.js", "Node.js", "Express", "PostgreSQL", "MySQL"],
    videoUrl: "/videos/4th-Project.mp4",
    thumbnail: "/images/web/thumb-4.jpg",
  },
  {
    id: "routing",
    title: "Package Delivery Routing System",
    subtitle: "Geospatial route optimization for couriers",
    context: "PT Pos Indonesia (Persero)",
    category: "Geospatial + Web",
    description:
      "Web-based system that automates geocoding and route calculation, with interactive map visualizations and QR code-based customer data privacy.",
    problem:
      "Couriers planned delivery routes from memory, with no systematic ordering of destinations by distance or travel time.",
    contribution: "Developed the routing system, map visualizations and QR privacy feature.",
    solution:
      "Addresses are geocoded automatically and destination lists are sorted by distance and travel time, then shown on an interactive map.",
    features: [
      "Automated geocoding with OpenStreetMap Nominatim",
      "Route and travel-time calculation with OSRM",
      "Interactive map visualizations of routes with estimated travel times",
      "QR code-based data privacy for customer information",
    ],
    implementation: "OpenStreetMap, Nominatim and OSRM services, with Excel-based data input.",
    impact: [
      { value: "Memory → data", label: "route planning by distance & travel time" },
      { value: "Near zero", label: "unauthorized data exposure risk via QR privacy" },
    ],
    tech: ["OpenStreetMap", "OSRM", "Nominatim", "QR Code", "Excel"],
    videoUrl: "/videos/3rd-Project.mp4",
    thumbnail: "/images/web/thumb-3.jpg",
  },
  {
    id: "citation",
    title: "Academic Research Analytics Dashboard",
    subtitle: "Citation Data Mining & Visualization",
    context: "Data Science Course Final Project · UNPAR",
    category: "Data Mining + BI",
    description:
      "Mined UNPAR lecturer citation data from Google Scholar and SINTA, and built a BI dashboard web app supporting data-driven academic decision-making.",
    problem:
      "Lecturer citation data was spread across Google Scholar and SINTA, with no consolidated view for academic decision-making.",
    contribution: "Collaborated with the UNPAR Directorate; built the data mining and dashboard application.",
    solution:
      "Automated collection of citation data into a database, explored through a BI dashboard with faculty and major filters.",
    features: [
      "Citation data mining from Google Scholar and SINTA",
      "Automated data collection",
      "BI dashboard with faculty / major filters",
      "Presented as a speaker at the Informatics Department Webinar (April 2026)",
    ],
    implementation: "Python for data mining, React.js and Node.js for the dashboard, PostgreSQL for storage.",
    impact: [{ value: "Speaker", label: "Informatics Department Webinar, April 2026" }],
    tech: ["Python", "React.js", "Node.js", "PostgreSQL", "Google Scholar", "SINTA"],
    videoUrl: "/videos/2nd-Project.mp4",
    thumbnail: "/images/web/thumb-2.jpg",
  },
  {
    id: "runtracker",
    title: "Run Tracker Web Application",
    subtitle: "Activity tracking & race management",
    context: "Web-Based Programming Course",
    category: "Full-Stack",
    description:
      "Web app to record and manage running activities with CRUD, user authentication, activity dashboards with charts, PDF export, and race management with participant rankings.",
    problem: "Runners needed one place to log activities, review their progress and manage races.",
    contribution: "Built the application, from authentication and data model to dashboards.",
    solution: "A web app combining activity logging, chart-based dashboards and race rankings.",
    features: [
      "CRUD for running activities",
      "User authentication",
      "Activity dashboards with charts",
      "PDF export",
      "Race management with participant rankings",
    ],
    implementation: "JavaScript, HTML and CSS frontend with a PostgreSQL database.",
    impact: [],
    tech: ["JavaScript", "HTML", "CSS", "PostgreSQL"],
    videoUrl: "/videos/1st-Project.mp4",
    thumbnail: "/images/web/thumb-1.jpg",
  },
  {
    id: "traffic",
    title: "Bandung Traffic Monitor",
    subtitle: "AI-powered congestion monitoring & prediction",
    context: "Self Project",
    category: "Machine Learning",
    description:
      "Full-stack AI-powered web application to monitor and predict real-time traffic congestion across strategic locations in Bandung.",
    problem: "Monitoring and anticipating traffic congestion across strategic locations in Bandung.",
    contribution: "Built the data collection, prediction model and web application.",
    solution:
      "Real-time traffic and weather data feed a Random Forest Regressor that predicts congestion for each location.",
    features: [
      "Real-time traffic monitoring with the TomTom API",
      "Weather data from OpenWeatherMap",
      "Congestion prediction with a Random Forest Regressor",
    ],
    implementation: "Python, Random Forest, TomTom API, OpenWeatherMap and PostgreSQL.",
    impact: [{ value: "MAE ≈ 1.02 km/h", label: "prediction error" }],
    tech: ["Python", "Random Forest", "TomTom API", "OpenWeatherMap", "PostgreSQL"],
    videoUrl: "/videos/5th-Project.mp4",
    thumbnail: "/images/web/thumb-5.jpg",
  },
  {
    id: "chocolate",
    title: "Chocolate Sales Dashboard",
    subtitle: "End-to-end analytics pipeline",
    context: "Self Project",
    category: "Analytics + ML",
    description:
      "End-to-end analytics pipeline with data cleaning, EDA, machine learning modeling and an interactive dashboard with KPI cards, YoY tracking and hierarchical sales analysis.",
    problem: "Turning raw sales data into clear performance tracking and a predictive model.",
    contribution: "Built the full pipeline, from cleaning and EDA to model and dashboard.",
    solution: "A Streamlit dashboard backed by a cleaned dataset and a Random Forest model.",
    features: [
      "Data cleaning and exploratory data analysis",
      "Machine learning modeling",
      "KPI cards and year-over-year tracking",
      "Hierarchical sales analysis",
    ],
    implementation: "Python, Streamlit and Plotly, developed in Google Colab and served via Ngrok.",
    impact: [{ value: "R² ≈ 0.80", label: "model fit" }],
    tech: ["Python", "Streamlit", "Plotly", "Random Forest", "Google Colab", "Ngrok"],
    videoUrl: "/videos/6th-Project.mp4",
    thumbnail: "/images/web/thumb-6.jpg",
  },
];

// ─── EXPERIENCE ──────────────────────────────────────────────────────────────
export const experience = [
  {
    title: "Tech Support",
    company: "MIL Digital Marketing Consultant",
    period: "May 2026 – Present",
    location: "Bandung, Indonesia",
    current: true,
    summary:
      "Building the internal systems and automation tools behind the agency's analytics and advertising operations.",
    achievements: [
      "Built and deployed ATLAS, a full-stack internal platform (React, Node.js, PostgreSQL) integrating analytics, reporting and advertising automation for 33 active clients.",
      "Developed a cross-client performance dashboard.",
      "Built an automated Performance Report Generator for Meta Ads, Shopee Ads and TikTok Ads with AI insights, cutting reporting time from 1–2 hours to about 5 minutes.",
      "Developed automated Meta Ads data pipelines using the Marketing API and Google Apps Script.",
      "Built Shopee Ads optimization browser extensions that reduced manual workflows from 30–60 minutes to seconds.",
    ],
    metrics: [
      { value: "33", label: "active clients" },
      { value: "~5 min", label: "per report, from 1–2 hrs" },
      { value: "Seconds", label: "Shopee workflows, from 30–60 min" },
    ],
    tech: ["React", "Node.js", "PostgreSQL", "Meta Marketing API", "Google Apps Script", "Browser Extensions"],
  },
  {
    title: "Junior Analyst & Web Developer Intern",
    company: "PT Pos Indonesia (Persero)",
    period: "Aug 2025 – Dec 2025",
    location: "Bandung, Indonesia",
    achievements: [
      "Engineered a web-based package delivery routing optimization system, replacing memory-based courier routing with destination lists sorted by distance and travel time.",
      "Automated geocoding and route calculation with OpenStreetMap (Nominatim) and OSRM.",
      "Built interactive map visualizations of routes and estimated travel times.",
      "Implemented a QR code-based data privacy feature that reduced unauthorized data exposure risk to near zero.",
    ],
    tech: ["OpenStreetMap", "Nominatim", "OSRM", "QR Code"],
  },
  {
    title: "Data Analyst & Web Developer Intern",
    company: "The Jarrdin @Cihampelas Apartment",
    period: "Jan 2025 – Aug 2025",
    location: "Bandung, Indonesia",
    achievements: [
      "Built a full-stack IPL (Environmental Maintenance Fee) management system digitalizing payment tracking for 500+ residential units.",
      "Unified two siloed systems by integrating PostgreSQL and MySQL.",
      "Cut report generation from hours to minutes with interactive PDF visualizations.",
      "Replaced manual spreadsheets with structured digital input to reduce data-entry errors.",
    ],
    tech: ["React.js", "Node.js", "Express", "PostgreSQL", "MySQL"],
  },
  {
    title: "IT Support Intern",
    company: "PT LSP IND Logistik Indonesia",
    period: "Jul 2024 – Sep 2024",
    location: "Bandung, Indonesia",
    achievements: [
      "Managed certification information systems and data.",
      "Maintained and developed IT-based applications.",
      "Provided technical assistance for certification activities.",
    ],
    tech: [],
  },
];

// ─── TOOLKIT ─────────────────────────────────────────────────────────────────
export const toolkit = [
  {
    group: "Programming Languages",
    icon: "code",
    items: ["Python", "R", "SQL", "JavaScript", "Java", "HTML & CSS"],
  },
  {
    group: "Data Analytics",
    icon: "chart",
    items: ["Data Analysis", "Statistical Analysis", "Data Visualization", "Machine Learning", "EDA", "Random Forest"],
  },
  {
    group: "Business Intelligence",
    icon: "dashboard",
    items: [
      "Dashboard Development",
      "Digital Ads Analytics (Meta · Shopee · TikTok · Google Ads)",
      "Automated Reporting",
      "Performance Monitoring",
      "Streamlit",
      "Plotly",
    ],
  },
  {
    group: "Web Development",
    icon: "layers",
    items: [
      "React.js",
      "Node.js",
      "Express",
      "REST API",
      "Full-Stack Development",
      "Responsive Design",
      "Browser Extension Development",
      "Workflow Automation",
    ],
  },
  {
    group: "Databases",
    icon: "database",
    items: ["PostgreSQL", "MySQL"],
  },
  {
    group: "Tools & Platforms",
    icon: "tool",
    items: ["Meta Marketing API", "Google Apps Script", "OpenStreetMap", "OSRM", "Nominatim", "Google Colab"],
  },
];

// ─── CREDENTIALS ─────────────────────────────────────────────────────────────
// issuer / url: fill in only when known; empty values are hidden.
export const certifications = [
  { name: "R for Data Science", issuer: "", category: "Data Science", url: "" },
  { name: "Data Visualization with R", issuer: "", category: "Data Science", url: "" },
  { name: "SQL and Relational Databases 101", issuer: "", category: "Database", url: "" },
  { name: "Intro to Data Analytics", issuer: "RevoU", category: "Analytics", url: "" },
  { name: "Google Cloud Computing Foundations", issuer: "Google Cloud", category: "Cloud", url: "" },
];

export const languages = [
  { name: "English", detail: "TOEFL 557 · TOEIC 790" },
  { name: "Japanese", detail: "JLPT N4" },
];

export const navLinks = [
  { id: "about", label: "About" },
  { id: "expertise", label: "Expertise" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "toolkit", label: "Toolkit" },
  { id: "credentials", label: "Certification" },
  { id: "contact", label: "Contact" },
];
