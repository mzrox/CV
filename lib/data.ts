import { SHOTS } from "./shots";

// All site content lives here. Previews: "shot" = a real screenshot, "art" = an illustration of what the project does.

export type Preview = { src: string; kind: "shot" | "art"; caption?: string };
export type Project = {
  slug: string;
  title: string;
  tagline: string;
  group: "ai" | "open" | "engineering" | "client" | "creative";
  summary: string;
  points: string[];
  stack: string[];
  preview: Preview;
  gallery?: Preview[];
  repo?: string;
  note?: string;
  flagship?: boolean;
};

const art = (slug: string): Preview => ({ src: `/previews/${slug}.svg`, kind: "art" });
const shot = (name: string, caption?: string): Preview => ({ src: `/shots/${name}.webp`, kind: "shot", caption });
const gh = (r: string) => `https://github.com/mzrox/${r}`;

export const profile = {
  name: "Muhammad Muzammil Tahir",
  title: "AI Developer & Automation Engineer",
  location: "Lahore, Pakistan",
  email: "mztahir1234@gmail.com",
  github: "https://github.com/mzrox",
  cv: "/files/Muhammad-Muzammil-Tahir-CV.pdf",
  portfolio: "/files/Muhammad-Muzammil-Tahir-AI-Portfolio.pdf",
  roles: [
    "building RAG chatbots for real businesses",
    "shipping real-time voice AI agents",
    "wiring agentic AI workflows and MCP tools",
    "automating SEO and AI-search (GEO)",
    "running LLMs on-device",
  ],
  intro:
    "I build production AI systems for US-based businesses: LLM chatbots, real-time voice agents and SEO / AI-search automation. I own projects end to end, from requirements to deployment and client communication.",
  about: [
    ["Production AI for US clients", "chatbots, voice agents, SEO and AI-search automation"],
    ["RAG, agents and MCP tools", "on cloud LLM APIs and local models running on-device"],
    ["Owns projects end to end", "requirements → architecture → code → deploy → client"],
    ["Gold Medalist, BS Computer Science", "Riphah International University · CGPA 3.94 / 4.00"],
    ["Guest speaker, Riphah AI Community", "“AI Agents and Automation”, August 2026"],
    ["Designer and video editor", "branding, photo and video editing, 2D/3D animation since 2017"],
  ],
};

export const projects: Project[] = [
  // ── featured AI systems ─────────────────────────────────────────────────
  {
    slug: "rag-chatbot-saas", group: "ai", flagship: true,
    title: "RAG AI Chatbot SaaS", tagline: "Multi-tenant chatbot platform: each business configures its own AI assistant, no code.",
    summary: "A production chatbot platform built at WESOLVD with a small team. I worked across the backend, the AI pipeline and the client editions, including a lead-generation edition.",
    points: [
      "Retrieval-augmented generation over each client's knowledge base with a Chroma vector store and GPT-4 answers",
      "Intent classification qualifies leads during the conversation",
      "Client dashboard: system prompt, knowledge base, FAQs, widget look, multi-admin; embedded by shortcode or iframe",
      "One backend for the website widget, WhatsApp, Instagram, Facebook and Discord",
      "CRM sync to HubSpot and Method CRM, conversation logs and an analytics dashboard",
      "100+ commits on the core platform and 20 on the lead-generation edition (2025–2026)",
    ],
    stack: ["FastAPI", "SQLAlchemy", "Next.js", "React", "Chroma", "GPT-4", "Docker", "Nginx"],
    preview: shot("chatbot-inbox"), gallery: [shot("chatbot-analytics")], note: "Client platform, code is private",
  },
  {
    slug: "cobra-command", group: "ai", flagship: true,
    title: "COBRA Command", tagline: "A private on-device command centre for Linux with a local AI agent and teams of agents.",
    summary: "One window that replaces a dozen apps: launcher, dashboard, local AI agent with voice, work cockpit, planner, system care and an encrypted locker. It runs small open models on a laptop CPU and acts on the computer, not just chats.",
    points: [
      "Local LLMs through Ollama with a selectable head model; strict-JSON step loop that checks every action before it runs",
      "Teams of agents built in the UI: planner, architect, coder, tester and quality check, each with its own model and tools, run by a head",
      "Browser automation in its own Chromium, desktop control through the accessibility tree, web search, files and shell",
      "Offline dictation with faster-whisper and spoken replies with Kokoro",
      "Clients, jobs and payments with PDFs, Wi-Fi-aware workspaces, time tracking and site monitoring",
      "AES-256-GCM encryption at rest with the key in the system keyring; idles at about 0% CPU",
    ],
    stack: ["Python", "PySide6", "QML", "Ollama", "faster-whisper", "Kokoro", "AT-SPI"],
    preview: shot("cobra-assistant"), gallery: [shot("cobra-teams"), shot("cobra-settings")], repo: gh("cobra-command"),
  },
  {
    slug: "voice-agent-platform", group: "ai",
    title: "Real-Time Voice Agent Platform", tagline: "White-label voice AI that owns the whole pipeline, built for 200–400 ms responses.",
    summary: "A multi-tenant voice agent SaaS that runs its own streaming pipeline instead of wrapping a voice-agent vendor.",
    points: [
      "Fully streaming: speech-to-text, the LLM and text-to-speech run in parallel",
      "Deepgram streaming STT, GPT-4o streaming responses, ElevenLabs or Cartesia low-latency voices",
      "Twilio or Telnyx phone lines; per-agent knowledge bases and system prompts",
      "WebSocket voice server, super-admin → client → agent hierarchy, call logs, analytics and usage billing",
      "TypeScript monorepo with pnpm, Turborepo and Docker",
    ],
    stack: ["TypeScript", "WebSockets", "Deepgram", "GPT-4o", "ElevenLabs", "Twilio", "Turborepo", "Docker"],
    preview: shot("va-overview"), gallery: [shot("va-calls"), shot("va-admin"), shot("va-clients")], note: "Private repository",
  },
  {
    slug: "voice-ai-saas", group: "ai",
    title: "Multi-Tenant Voice AI SaaS", tagline: "AI phone agents for several businesses from one system.",
    summary: "A platform that runs LLM voice agents with their own knowledge base and system prompt for each business. Live for a US environmental services company and a judgment-recovery firm, whose agents I wrote.",
    points: [
      "Retell AI voice agents with per-tenant knowledge bases and prompts",
      "FastAPI backend, React admin and customer dashboards, JWT authentication",
      "Also built client agents on ElevenLabs, AIVoiceWrapper and ChatDash",
    ],
    stack: ["Retell AI", "ElevenLabs", "FastAPI", "React", "JWT"],
    preview: shot("voice-agents"), gallery: [shot("voice-calls"), shot("voice-customers"), shot("voice-leads")], note: "Client platform, code is private",
  },
  {
    slug: "seo-geo-automation", group: "ai",
    title: "SEO & AI-Search Automation", tagline: "Quarterly SEO and generative-engine (GEO) campaigns that run themselves, with a human approval step.",
    summary: "A live system that runs quarterly SEO and AI-search campaigns for client websites, including a US travel company and a timeshare-exit firm, plus my own sites.",
    points: [
      "LLM keyword relevance checks against the brand's own facts, topic clustering, planning and drafting with a three-way check",
      "Fixed 90-day cycle: keyword mapping with DataForSEO, a 12-week plan approved once, drafts pushed to WordPress as Pending Review",
      "15 n8n workflows on PostgreSQL: cycle tick, router, mapping, planning, weekly runs, crawls, audits, analytics, social and alerts",
      "AI-search tracking: buyer questions asked to ChatGPT, Perplexity, Gemini and Google AI Overviews, recording brand mentions",
      "Page inventory with an action per page, technical crawls and a 21-factor scored audit; daily Search Console and GA4 data",
      "Client dashboard with a ‘Needs your OK’ queue, results, AI answers, site health and a downloadable report",
    ],
    stack: ["n8n", "PostgreSQL", "LLM APIs", "DataForSEO", "WordPress", "Docker"],
    preview: shot("seo-overview"), gallery: [shot("seo-pages")], note: "Client system, code is private",
  },
  {
    slug: "seo-page-generator", group: "ai",
    title: "SEO Page Generator", tagline: "Unique landing-page copy for every city × service combination.",
    summary: "A Python command-line tool for SEO agencies, used for a logistics company and a scuba diving business.",
    points: [
      "Programmatic LLM prompting that keeps content non-duplicate at scale",
      "Per-industry configs: dental, HVAC, landscaping, plumbing, roofing",
      "Publishes drafts to WordPress / Elementor with Yoast or RankMath metadata",
    ],
    stack: ["Python", "LLM API", "WordPress", "Elementor"],
    preview: shot("seo-generator"), note: "Client tool, code is private",
  },
  {
    slug: "rapid-website-pipeline", group: "ai",
    title: "Rapid Website Pipeline", tagline: "An agentic AI pipeline that turns a sales intake into a website draft in one session.",
    summary: "A multi-step AI agent that researches the business, builds an Elementor-style static site and stages it for review.",
    points: ["Web research restricted to page fetching", "Automated site generation", "Research → static build → staging review → production"],
    stack: ["AI agents", "MCP", "Static sites", "Elementor"],
    preview: art("rapid-website-pipeline"), note: "Internal tool, code is private",
  },
  {
    slug: "social-media-automation", group: "ai",
    title: "AI Social Media Automation", tagline: "Context-aware replies to DMs and comments on four platforms.",
    summary: "Built for a fitness coaching business: replies to TikTok, Instagram, Facebook and YouTube DMs and comments, and later reused for a larger client project.",
    points: ["GPT-4o replies with keyword triggers", "Anti-spam delays so replies look natural", "Orchestrated in n8n and GoHighLevel"],
    stack: ["n8n", "GoHighLevel", "GPT-4o"],
    preview: art("social-media-automation"), note: "Client automation, private",
  },
  {
    slug: "lead-qualification-chatbot", group: "ai",
    title: "AI Lead Qualification Chatbot", tagline: "Qualifies leads for a coaching business and writes them to a CRM sheet.",
    summary: "A working chatbot with conversation memory that asks the right questions and records qualified leads.",
    points: ["GPT-4o-mini with window-buffer memory", "Qualified leads written to a Google Sheets CRM"],
    stack: ["GPT-4o-mini", "n8n", "Google Sheets"],
    preview: art("lead-qualification-chatbot"), note: "Client automation, private",
  },
  {
    slug: "meeting-transcription", group: "ai",
    title: "Meeting & Audio Transcription", tagline: "Record, transcribe and summarise meetings in the browser.",
    summary: "Speech-to-text tools built for my final year project and as standalone utilities.",
    points: [
      "Meeting Transcriber: automatic recording, transcription and AI summaries, Docker-first",
      "Audio Transcriber: records in the browser, transcribes with AI and writes a clean summary",
      "Just Meeting: a WebRTC meeting app (video, audio, screen sharing) that records audio for transcription",
    ],
    stack: ["Python", "Flask", "Docker", "WebRTC", "Socket.IO"],
    preview: shot("meeting"), repo: gh("meeting-module"),
  },
  {
    slug: "ai-coach", group: "ai",
    title: "AI Coach with a Persona", tagline: "A nurturing father-figure coach and legal-research mentor for fathers.",
    summary: "A client AI coach with a carefully designed persona and system prompt, called server-side.",
    points: ["Persona and system-prompt design on the Gemini API", "React + Vite front end with an Express server"],
    stack: ["Gemini API", "React", "Vite", "TypeScript", "Express"],
    preview: shot("coach"), note: "Client project, private",
  },
  {
    slug: "elementor-mcp-connector", group: "ai",
    title: "Elementor MCP Connector", tagline: "A WordPress plugin that lets an AI assistant build and edit real Elementor pages.",
    summary: "Built for a home-services client. It exposes the site to an LLM as tools (Model Context Protocol) while keeping the site's own design.",
    points: [
      "The model inspects pages, plans changes as a dry run, then clones, composes or edits pages",
      "Clones pages or templates, composes from the site's own blocks, builds new sections in the site's colours and fonts",
      "Edits text and images in place and fixes image SEO; one-step revert",
      "About 4,600 lines of PHP with REST endpoints and Application Password or token auth",
    ],
    stack: ["PHP", "WordPress", "Elementor", "MCP", "REST"],
    preview: art("elementor-mcp-connector"), note: "Client plugin, private",
  },

  // ── open source ─────────────────────────────────────────────────────────
  {
    slug: "covertor", group: "open",
    title: "Covertor", tagline: "Self-hosted file converter: drop in a file, get almost any format.",
    summary: "About 208 formats and 7,500 conversion pairs. It routes each job to the best installed tool and chains tools when no single one can convert.",
    points: ["Video, audio, images, documents, spreadsheets, ebooks, archives, data and fonts", "Chains FFmpeg, ImageMagick, LibreOffice, Ghostscript, Poppler and Tesseract", "Web UI plus a plain HTTP API; Docker image"],
    stack: ["Node.js", "Express", "FFmpeg", "LibreOffice", "Docker"],
    preview: shot("covertor"), repo: gh("covertor"),
  },
  {
    slug: "fyp-management-portal", group: "open",
    title: "FYP Management Portal", tagline: "My BSCS final year project: one portal for students, supervisors and managers.",
    summary: "Automates the whole final-year-project workflow, built in a team of two, with AI modules for meetings, market scoring and project suggestions.",
    points: ["Separate dashboards for students, supervisors and managers", "Proposal, meeting and progress tracking", "AI modules: meeting transcription and summaries, NLP market scoring, semantic project suggestions"],
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Django", "Docker"],
    preview: shot("fyp"), repo: gh("fyp-management-portal"),
  },
  {
    slug: "agentic-ai-chatbot", group: "open",
    title: "Agentic AI Chatbot", tagline: "Ask the portal's database questions in plain language.",
    summary: "An agent for supervisors and managers that picks tools and queries the FYP portal's data to answer questions.",
    points: ["LLM tool calling over the portal database", "Supervisor and manager views", "FastAPI service"],
    stack: ["Python", "FastAPI", "LLM tools", "PostgreSQL"],
    preview: art("agentic-ai-chatbot"), repo: gh("agentic-ai-fyp"),
  },
  {
    slug: "market-analysis", group: "open",
    title: "FYP Market Analysis", tagline: "Scores project proposals for market potential.",
    summary: "Categorises final-year-project proposals and estimates their commercial viability from DistilBERT embeddings and live news signals.",
    points: ["DistilBERT text understanding", "Keyword extraction and news-based market interest", "React front end over a Python API"],
    stack: ["Python", "DistilBERT", "PyTorch", "Transformers", "React"],
    preview: shot("market"), repo: gh("Market_Annalysis"),
  },
  {
    slug: "project-suggestion-rag", group: "open",
    title: "Project Suggestion RAG", tagline: "Suggests final-year-project ideas from a student's interests.",
    summary: "Semantic search with sentence-transformers over a database of projects, ranked by cosine similarity.",
    points: ["sentence-transformers embeddings", "Cosine-similarity ranking", "Simple web front end; Docker"],
    stack: ["Python", "sentence-transformers", "RAG", "Docker"],
    preview: shot("suggestion"), repo: gh("project-suggesion-fyp"),
  },
  {
    slug: "availability-extractor", group: "open",
    title: "AI Availability Extractor", tagline: "Pulls teacher availability out of timetable PDFs.",
    summary: "Reads timetable PDFs with Gemini and exports clean availability as CSV or JSON.",
    points: ["PDF parsing with pdfplumber and PyMuPDF", "Gemini extraction", "Flask web app, Docker"],
    stack: ["Python", "Gemini", "Flask", "Docker"],
    preview: shot("availability"), repo: gh("ai-availability-extractor-fyp"),
  },
  {
    slug: "task-manager", group: "open",
    title: "Task Manager", tagline: "Clients, credentials, tasks and subtasks with a built-in AI assistant.",
    summary: "A Next.js app for running client work, with a multi-provider AI assistant and API keys managed in settings.",
    points: ["Clients, credentials, tasks and subtasks", "Multi-provider AI assistant with streaming", "Local JSON data store"],
    stack: ["Next.js", "TypeScript", "Tailwind"],
    preview: shot("tasks"), repo: gh("task-management"),
  },
  {
    slug: "emailwatch", group: "open",
    title: "EmailWatch", tagline: "Bulk email over any SMTP provider, with open tracking.",
    summary: "Per-recipient personalisation, open tracking and a simple dashboard.",
    points: ["Any SMTP provider", "Open tracking pixel", "Streamlit dashboard"],
    stack: ["Python", "FastAPI", "SQLAlchemy", "Streamlit"],
    preview: shot("emailwatch-campaigns"), gallery: [shot("emailwatch-recipients")], repo: gh("emailwatch"),
  },
  {
    slug: "qpoll", group: "open",
    title: "QPOLL", tagline: "Mobile voting app with public and private polls.",
    summary: "Candidates can register themselves in public polls; images are stored with public links.",
    points: ["Public and private voting", "Candidate self-registration", "Firebase data, Supabase storage"],
    stack: ["Flutter", "Firebase", "Supabase"],
    preview: art("qpoll"), repo: gh("QPOLL"),
  },
  {
    slug: "criminal-record-system", group: "open",
    title: "Criminal Record System", tagline: "Desktop record management with search and reports.",
    summary: "A Java desktop application for managing criminal records, searching them and producing reports.",
    points: ["Record management", "Search", "Report generation"],
    stack: ["Java", "Swing"],
    preview: shot("criminal"), repo: gh("CriminalRecordSystem"),
  },
  {
    slug: "nexos", group: "open",
    title: "NexOS", tagline: "A visual operating-system simulator.",
    summary: "Shows process scheduling and memory management visually.",
    points: ["Scheduling algorithms", "Memory management views"],
    stack: ["Java"],
    preview: shot("nexos"), repo: gh("OperatingSystem"),
  },

  // ── more engineering ────────────────────────────────────────────────────
  { slug: "inventory-planner", group: "engineering", title: "Inventory Planner", tagline: "Multi-store Shopify inventory, purchasing and replenishment for three brands.", summary: "Sales-velocity replenishment, purchase orders, cost and margin analytics and role-based access.", points: ["Sales-velocity replenishment", "Purchase orders", "Cost and margin analytics", "Role-based access"], stack: ["FastAPI", "SQLAlchemy", "React 19", "Vite", "MUI"], preview: shot("inventory-replenish"), gallery: [shot("inventory-lostsales")], note: "Client system, private" },
  { slug: "report-portal", group: "engineering", title: "Financial Report Portal", tagline: "Quarterly net-worth and cashflow reports, generated in minutes.", summary: "Automates the calculations and PDF reports for a financial planning team, replacing a full day of manual work per client.", points: ["Net-worth and cashflow calculations", "PDF reports with ReportLab"], stack: ["Flask", "SQLite", "ReportLab"], preview: art("report-portal"), note: "Client system, private" },
  { slug: "inventory-converter", group: "engineering", title: "Inventory Converter", tagline: "Turns wine-distributor files into Shopify imports.", summary: "Conversion history, vendor reconciliation and a direct push to Shopify.", points: ["File conversion and history", "Vendor reconciliation", "Direct Shopify push"], stack: ["FastAPI", "PostgreSQL", "React", "Docker"], preview: shot("portal"), note: "Client system, private" },
  { slug: "company-management", group: "engineering", title: "Company Management System", tagline: "Roles, employees, leave, attendance and documents.", summary: "Dynamic role-based access control with employee records and document storage.", points: ["Dynamic RBAC", "Leave and attendance", "Document storage"], stack: ["NestJS", "React 19", "PostgreSQL", "Prisma", "Docker"], preview: shot("cms-dashboard"), gallery: [shot("cms-employees")], note: "Private" },
  { slug: "lead-attribution", group: "engineering", title: "Lead Attribution Plugin", tagline: "Where every order, form, call and WhatsApp tap came from.", summary: "A WordPress plugin that records the ad, keyword or AI assistant behind each conversion, with a 90-day multi-touch trail.", points: ["Orders, forms, call and WhatsApp taps", "Ads, keywords and AI assistants as sources", "90-day multi-touch trail"], stack: ["PHP", "WordPress", "WooCommerce"], preview: art("lead-attribution"), note: "Private" },
  { slug: "osint-monitoring", group: "engineering", title: "OSINT Forum Monitoring", tagline: "Threat-intelligence scrapers, Telegram bots and a dashboard.", summary: "Tracks leak and dark-web forums with many scripts running concurrently.", points: ["Concurrent scrapers", "Telegram bot automations", "Monitoring dashboard"], stack: ["Python", "Scraping", "SQLite", "Docker"], preview: shot("osint"), note: "Company project, private" },
  { slug: "auto-schema", group: "engineering", title: "Auto Schema AI", tagline: "Shopify app that adds JSON-LD for search and AI visibility.", summary: "Outputs Product, BreadcrumbList and Organization structured data through a theme app extension.", points: ["JSON-LD structured data", "Theme app extension"], stack: ["Remix", "TypeScript", "Prisma", "Shopify"], preview: art("auto-schema"), note: "Private" },
  { slug: "agency-site", group: "engineering", title: "Agency Site & Lead API", tagline: "Marketing site and lead capture for a performance-marketing agency.", summary: "Booking and lead notifications, plus a custom WordPress theme with an ACF Pro flexible-content page builder.", points: ["Lead-capture API with notifications", "Custom ACF Pro WordPress theme"], stack: ["Next.js", "Fastify", "Prisma", "PostgreSQL", "WordPress"], preview: shot("agency"), note: "Client project, private" },
  { slug: "audition-portal", group: "engineering", title: "Audition Portal", tagline: "Replaced a JotForm, Zapier and Airtable flow with native code.", summary: "Audition code redemption, membership-level gating and a video assessment form.", points: ["Code redemption", "Membership gating", "Video assessment form"], stack: ["PHP", "MySQL"], preview: art("audition-portal"), note: "Client project, private" },
  { slug: "dual-storefront", group: "engineering", title: "Dual Storefront Sync", tagline: "Webhook-driven inventory sync and a returns service.", summary: "Keeps two Shopify storefronts in sync and puts returned items back into stock.", points: ["Webhook inventory sync", "Returns back to stock"], stack: ["FastAPI", "systemd", "Nginx", "Shopify"], preview: art("dual-storefront"), note: "Client system, private" },
  { slug: "product-pipeline", group: "engineering", title: "WooCommerce Product Pipeline", tagline: "Scrapes products and uploads variable products automatically.", summary: "Headless Chrome scraping and colour/size variations through the WooCommerce REST API.", points: ["Selenium scraping", "Variable products via REST"], stack: ["Python", "Selenium", "WooCommerce API"], preview: art("product-pipeline"), note: "Client tool, private" },
  { slug: "css-inspector", group: "engineering", title: "CSS / HTML Inspector", tagline: "Inspect and copy page styles and markup.", summary: "A browser tool for inspecting elements and copying their styles and markup.", points: ["Element inspection", "Copy styles and markup"], stack: ["Next.js", "TypeScript"], preview: shot("inspector"), note: "Private" },
  { slug: "3d-website", group: "engineering", title: "3D Website", tagline: "A site with an animated 3D hero section.", summary: "Three.js scene with GSAP motion.", points: ["Three.js hero", "GSAP animation"], stack: ["Next.js", "Three.js", "GSAP", "Tailwind"], preview: art("3d-website"), note: "Private" },
  { slug: "apps-script-portal", group: "engineering", title: "Employee Web Portal", tagline: "A full web portal built entirely in Google Apps Script.", summary: "Google Sheets as the database, replacing manual employee workflows; plus Sheets automation scripts for clients.", points: ["Front end and back end in Apps Script", "Sheets as the data layer", "Automation scripts"], stack: ["Google Apps Script", "Google Sheets"], preview: art("apps-script-portal"), note: "Client work" },
  { slug: "client-websites", group: "engineering", title: "Client Websites & Stores", tagline: "WordPress, Shopify and PHP sites for 10+ clients.", summary: "WordPress builds and fixes for 8+ sites, custom Shopify Liquid sections and a theme from scratch, PHP course and bootcamp sites, and a corporate site for an investment firm.", points: ["WordPress and Elementor", "Custom Shopify themes and sections", "PHP sites and application portals"], stack: ["WordPress", "Elementor", "WooCommerce", "Shopify Liquid", "PHP"], preview: art("client-websites"), note: "Client work" },
  { slug: "emission-analyzer", group: "engineering", title: "Emission Analyzer Integration", tagline: "Connecting vehicle emission analyzers to a government testing SDK.", summary: "Working from the device communication protocol for Punjab emission testing. In progress.", points: ["Device protocol integration", "SDK connection"], stack: ["Device protocols"], preview: art("emission-analyzer"), note: "In progress" },

  // ── client automation ───────────────────────────────────────────────────
  { slug: "order-fulfilment", group: "client", title: "Order Fulfilment Pipeline", tagline: "WooCommerce → HubSpot, labels and shipping for a US home retailer.", summary: "Plus an SEO audit, PCI-DSS vulnerability fixes and ongoing support.", points: ["WooCommerce to HubSpot", "Label printing and shipping", "PCI-DSS fixes"], stack: ["WooCommerce", "HubSpot", "PrintNode", "Shippo", "Zapier"], preview: art("order-fulfilment") },
  { slug: "email-automation", group: "client", title: "Email Automation, Two Brands", tagline: "6 automations and 22+ templates for a conservation foundation.", summary: "Also fixed a domain authentication problem.", points: ["6 automations", "22+ templates", "Domain authentication fix"], stack: ["MailerLite"], preview: art("email-automation") },
  { slug: "camp-registration", group: "client", title: "Camp Registration", tagline: "Multi-child registration with payments for a farm camp.", summary: "Delivered in four milestones.", points: ["Multi-child form logic", "Stripe payments"], stack: ["Jotform", "Stripe", "Squarespace"], preview: art("camp-registration") },
  { slug: "merch-store", group: "client", title: "Merch Store Upgrades", tagline: "YouTube Shopping, personalisation, upsells and return labels.", summary: "For a storm-chasing media brand's merchandise store.", points: ["YouTube Shopping integration", "Product personalisation", "Upsells and return labels"], stack: ["WooCommerce"], preview: art("merch-store") },
  { slug: "boarding-automation", group: "client", title: "Boarding Automation", tagline: "From booking form to point of sale and label printing.", summary: "For an animal boarding business.", points: ["Booking to POS", "Label printing"], stack: ["Typeform", "Zapier", "Lightspeed", "PrintNode"], preview: art("boarding-automation") },
  { slug: "store-audit", group: "client", title: "Store Audit & Fix", tagline: "Payments, email delivery, attributes and filtering for a collectibles store.", summary: "Stripe payment checks, SMTP delivery, product attributes and a filtering plugin.", points: ["Stripe checks", "Email delivery", "Product filtering"], stack: ["WooCommerce", "Stripe", "SMTP"], preview: art("store-audit") },

  // ── creative ────────────────────────────────────────────────────────────
  { slug: "design-work", group: "creative", title: "Design & Video", tagline: "Logos, branding, photo and video editing, 2D/3D animation.", summary: "Freelance since 2017 for business and personal clients.", points: ["Logos and branding", "Photo and video editing", "2D/3D animation"], stack: ["Design", "Video", "Animation"], preview: art("design-work") },
];

// real screenshot sets (tools/shots.py) replace the single preview where they exist
for (const p of projects) {
  const s = SHOTS[p.slug];
  if (s?.length) { const [first, ...rest] = s.map((x) => ({ src: x.src, kind: "shot" as const, caption: x.caption })); p.preview = first; p.gallery = rest; }
}

export const artKinds: Record<string, string> = {
  "rag-chatbot-saas": "chat", "voice-agent-platform": "voice", "voice-ai-saas": "calls", "seo-geo-automation": "seo",
  "seo-page-generator": "pages", "rapid-website-pipeline": "site", "social-media-automation": "social",
  "lead-qualification-chatbot": "leads", "ai-coach": "coach", "elementor-mcp-connector": "blocks",
  "agentic-ai-chatbot": "agent-sql", "market-analysis": "chart", emailwatch: "email", qpoll: "mobile",
  "criminal-record-system": "table", nexos: "terminal", "inventory-planner": "table", "report-portal": "report",
  "inventory-converter": "convert", "company-management": "org", "lead-attribution": "attribution", "osint-monitoring": "radar",
  "auto-schema": "schema", "agency-site": "site", "audition-portal": "form", "dual-storefront": "store",
  "product-pipeline": "scrape", "css-inspector": "inspect", "3d-website": "3d", "apps-script-portal": "sheet",
  "client-websites": "sites", "emission-analyzer": "device", "order-fulfilment": "fulfil", "email-automation": "email2",
  "camp-registration": "form", "merch-store": "store", "boarding-automation": "booking", "store-audit": "audit",
  "design-work": "design",
};

export const experience = [
  { when: "Sep 2025 – now", role: "AI Developer & Automation Engineer", org: "WESOLVD", where: "Lahore · on-site", now: true,
    points: ["RAG chatbot SaaS, multi-tenant voice AI and an in-house real-time voice pipeline", "SEO and AI-search automation on 15 n8n workflows", "Agentic AI tools and an Elementor MCP connector", "Senior contributor: mentoring, code review and direct client communication"] },
  { when: "2025", role: "Project Lead & Python Developer", org: "OSINTLEAK", where: "Karachi · remote",
    points: ["Dashboards, Telegram bot automations and web scrapers for intelligence gathering", "Concurrent Python scripts for large-scale data processing; Docker deployments"] },
  { when: "2021 – 2024", role: "Google Apps Script Developer", org: "Freelance", where: "remote",
    points: ["A full web portal built in Apps Script with Sheets as the database", "Sheets automation scripts for clients; parts of a textile-factory dashboard"] },
  { when: "2022 – 2023", role: "Call Reviewer", org: "Hired Support", where: "Lahore · on-site",
    points: ["Reviewed customer call recordings for quality and compliance", "Recommended workflow improvements"] },
  { when: "2017 – now", role: "Graphic Designer & Video Editor", org: "Freelance", where: "remote",
    points: ["Logos, branding and marketing assets; photo and video editing"] },
];

export const certificates = [
  ["Meta", "Introduction to Front-End Development", "Dec 2023"],
  ["IBM", "Introduction to Software Engineering", "Dec 2023"],
  ["IBM", "Web Development with HTML, CSS, JavaScript", "Dec 2023"],
  ["IBM", "Databases and SQL for Data Science with Python", "Dec 2023"],
  ["UC San Diego", "Object Oriented Programming in Java", "Jun 2024"],
  ["UC San Diego", "Introduction to Graph Theory", "Apr 2024"],
  ["UC San Diego", "Data Structures", "Jun 2023"],
  ["Illinois Urbana-Champaign", "Object-Oriented Data Structures in C++", "Dec 2022"],
  ["University of Alberta", "Design Patterns", "Dec 2023"],
  ["Yonsei University", "Introduction to TCP/IP", "May 2024"],
  ["CU Boulder", "Methods for Solving Problems", "Dec 2022"],
  ["28DIGITAL", "Approximation Algorithms", "Jun 2024"],
  ["Coursera Project Network", "Linux Processes & Resource Management for DevOps", "May 2024"],
  ["Coursera Project Network", "Data Forwarding Across Computer Networks", "May 2024"],
  ["Coursera Project Network", "Shortest Path with a C++ Adjacency List", "Apr 2024"],
];

export const skills: [string, string[]][] = [
  ["AI & LLMs", ["GPT-4 / 4o", "Gemini", "RAG", "LangChain", "LangGraph", "CrewAI", "MCP", "Function calling", "Embeddings", "Pinecone", "Chroma", "pgvector", "Prompt engineering", "LLM evaluation"]],
  ["Local models & ML", ["Ollama", "Qwen", "Hugging Face", "DistilBERT", "sentence-transformers", "PyTorch", "scikit-learn", "pandas"]],
  ["Voice & automation", ["Retell", "ElevenLabs", "Deepgram", "Whisper", "Kokoro / Piper", "Twilio", "Telnyx", "n8n", "GoHighLevel", "Zapier", "Make", "Selenium"]],
  ["Languages", ["Python", "TypeScript", "JavaScript", "PHP", "SQL", "C++", "C#", "Java", "Dart", "QML", "Solidity"]],
  ["Frameworks", ["React", "Next.js", "Node.js", "FastAPI", "NestJS", "Flask", "Express", "Fastify", "Flutter", "PySide6 / Qt", "Tailwind", "Three.js / GSAP", "Streamlit"]],
  ["Data & DevOps", ["PostgreSQL", "MySQL", "SQLite", "MongoDB", "Firebase", "Supabase", "Prisma", "SQLAlchemy", "Docker", "Nginx", "systemd", "Linux", "GitHub", "JWT / OAuth2"]],
  ["Web & commerce", ["Shopify · Liquid", "WordPress", "WooCommerce", "Elementor", "ACF Pro", "SEO", "GEO", "Search Console & GA4", "DataForSEO", "PCI-DSS fixes"]],
  ["Design", ["UI/UX", "Logo design", "Video editing", "Photo editing", "2D/3D animation"]],
];

// Home page shows only these; the full list lives at /projects.
// AI: the production chatbot SaaS, the in-house real-time voice pipeline, my own open-source agent app, and GEO automation.
export const featuredAI = ["rag-chatbot-saas", "voice-agent-platform", "cobra-command", "seo-geo-automation"];
// More work: the gold-medal FYP (open source), a real multi-store business system, and a polished open-source tool.
export const featuredMore = ["fyp-management-portal", "inventory-planner", "covertor"];

export const groups: { key: Project["group"]; title: string; sub: string }[] = [
  { key: "ai", title: "AI systems", sub: "Production AI I designed and built, most of it used by real businesses" },
  { key: "open", title: "Open source", sub: "Public code on GitHub" },
  { key: "engineering", title: "More engineering", sub: "Full-stack systems, plugins and tools" },
  { key: "client", title: "Client automation", sub: "Integrations and fixes for small businesses, mostly in the US" },
  { key: "creative", title: "Creative", sub: "Design and video since 2017" },
];
