export const SITE_URL = "https://abdulrehman-undercraft.vercel.app";

export const profile = {
  name: "Abdul Rehman",
  title: "AI Web Developer & Agentic AI Engineer",
  valueProp:
    "I design, build and ship production web apps, AI agents and online stores, from the first idea to a live URL.",
  location: "Karachi, Pakistan",
  region: "Working with clients in Qatar & the Gulf",
  whatsapp: "923174720280",
  whatsappLabel: "+92 317 4720280",
  github: "https://github.com/rahmangamer12",
  linkedin: "https://www.linkedin.com/in/abdulrehman-undercraft/",
  undercraft: "https://undercraftstudio.com",
  velcarro: "https://velcarro.com",
};

export type AiRole = { kind: "worker" | "agent"; job: string };

export type Owner = "own" | "client" | "demo";

export type CaseStudy = {
  ai?: AiRole;
  owner: Owner;
  slug: string;
  name: string;
  kicker: string;
  url: string;
  image: string;
  mobile: string;
  summary: string;
  facts: { value: string; label: string }[];
  problem: string;
  built: string[];
  stack: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    owner: "client",
    slug: "autoreview",
    ai: { kind: "worker", job: "Every night it pulls new Google and Facebook reviews and drafts a reply for each one. Nothing is posted until a person approves it." },
    name: "AutoReview AI",
    kicker: "AI SaaS · Review management",
    url: "https://ai-review-writer.vercel.app",
    image: "/work/autoreview.jpg",
    mobile: "/work/autoreview-m.jpg",
    summary:
      "A review-management SaaS that drafts on-brand AI replies a person approves before they go live.",
    facts: [{ value: "1,500+", label: "automated tests" }, { value: "Human-approved", label: "AI replies, never auto-posted" }, { value: "Polar", label: "subscriptions & refunds" }],
    problem:
      "Restaurants, clinics, salons and repair shops get reviews every day, but nobody has time to answer each one well, and slow or angry replies cost them customers.",
    built: [
      "A full SaaS that pulls in reviews, analyses sentiment and drafts on-brand AI replies a person approves before they go live",
      "Multi-model AI with automatic fallback between providers, plus usage limits and credits per plan",
      "Subscriptions and refunds through Polar, database migrations on Neon, and a browser extension",
      "Backed by 1,500+ automated tests",
    ],
    stack: ["Next.js 16", "TypeScript", "Clerk", "Prisma", "Neon Postgres", "Polar", "Claude / Gemini / Groq"],
  },
  {
    owner: "own",
    slug: "velcarro",
    name: "Velcarro",
    kicker: "My own brand · E-commerce",
    url: "https://velcarro.com",
    image: "/work/velcarro.jpg",
    mobile: "/work/velcarro-m.jpg",
    summary:
      "My own premium online store, built from scratch and running in 12 languages.",
    facts: [{ value: "12", label: "languages" }, { value: "RTL", label: "Arabic & Urdu layouts" }, { value: "Auto", label: "deploys on every push" }],
    problem:
      "I wanted a store that feels premium and works for shoppers anywhere, not a template that only speaks one language.",
    built: [
      "A complete storefront with catalogue, cart, checkout, accounts and an admin panel",
      "12 languages, including right-to-left Arabic and Urdu",
      "Custom domain with email routing, deployed automatically on every push",
    ],
    stack: ["Next.js 16", "React 19", "Tailwind CSS v4", "Clerk", "Supabase", "Vercel"],
  },
  {
    owner: "client",
    slug: "jawab-desk",
    ai: { kind: "agent", job: "Drafts review replies in the customer's own language when staff ask, and a person approves every reply." },
    name: "Jawab Desk Pro",
    kicker: "Web app · Local businesses in Qatar",
    url: "https://jawab-desk-pro.vercel.app",
    image: "/work/jawab-desk.jpg",
    mobile: "/work/jawab-desk-m.jpg",
    summary:
      "Google-profile and website care for service companies in Qatar, with a client portal and admin.",
    facts: [{ value: "9", label: "built-in languages" }, { value: "Portal + admin", label: "for clients and staff" }, { value: "PDF", label: "monthly reports in AR / UR" }],
    problem:
      "AC and service companies in Qatar lose leads to wrong Google details, unanswered reviews and fake-review attacks, and their customers speak many different languages.",
    built: [
      "A marketing site plus client portal and admin: review replies with approval, a profile health score, website checks and monthly reports",
      "Readable in 9 built-in languages (English, Arabic, Urdu, Hindi, Malayalam and more), with AI translation for any other",
      "PDF reports with Arabic and Urdu fonts, and email sent through my own Rehman Mail API",
    ],
    stack: ["Next.js", "TypeScript", "Neon Postgres", "Better Auth", "Groq", "Vercel"],
  },
  {
    owner: "own",
    slug: "rehman-mail",
    ai: { kind: "agent", job: "An AI copilot writes and plans campaigns when you ask. Sending and automations then run on their own schedule." },
    name: "Rehman Mail",
    kicker: "SaaS · Email marketing",
    url: "https://rehman-mail.vercel.app",
    image: "/work/rehman-mail.jpg",
    mobile: "/work/rehman-mail-m.jpg",
    summary:
      "An email-marketing SaaS: campaigns, automations and an AI copilot, sending through your own SMTP.",
    facts: [{ value: "5", label: "free AI providers with fallback" }, { value: "Any SMTP", label: "you already own" }, { value: "RTL", label: "Urdu & Arabic templates" }],
    problem:
      "Small teams want Brevo-style campaigns without being locked into one sending provider or paying per contact.",
    built: [
      "Campaigns, audiences, automations, A/B subject tests, signup forms, landing pages and a preference centre",
      "Sends through any SMTP the user owns, with provider limits and a scheduled worker queue",
      "An AI copilot with five free AI providers and automatic fallback, plus RTL Urdu and Arabic templates",
    ],
    stack: ["Next.js 16", "TypeScript", "Neon Postgres", "Better Auth", "Vercel AI SDK", "pg_cron"],
  },
  {
    owner: "own",
    slug: "siteproof",
    ai: { kind: "agent", job: "Turns a technician's voice note and photos into a signed English and Arabic report, each time one is recorded." },
    name: "SiteProof",
    kicker: "AI app · Field service",
    url: "https://siteproof-app.vercel.app",
    image: "/work/siteproof.jpg",
    mobile: "/work/siteproof-m.jpg",
    summary:
      "A technician speaks in Urdu, Hindi or Malayalam; the client gets a signed English and Arabic report.",
    facts: [{ value: "EN + AR", label: "signed job reports" }, { value: "Voice in", label: "Urdu, Hindi, Malayalam" }, { value: "No database", label: "data stays on the device" }],
    problem:
      "Technicians in the Gulf often speak Urdu, Hindi or Malayalam, but their clients expect a written job report in English and Arabic.",
    built: [
      "The technician records a voice note and adds photos; the app returns a signed job report in English and Arabic",
      "Speech-to-text with Whisper, then a chain of language models with fallback",
      "Private by design: no database, everything stays on the device except the audio being transcribed",
    ],
    stack: ["Next.js", "TypeScript", "Groq Whisper", "Cerebras", "Gemini", "PWA"],
  },
  {
    owner: "demo",
    slug: "dar-al-zahra",
    ai: { kind: "agent", job: "An AI style assistant answers shoppers when they ask." },
    name: "Dar Al Zahra",
    kicker: "Bilingual store · Tailoring house, Qatar",
    url: "https://daralzahra.vercel.app",
    image: "/work/dar-al-zahra.jpg",
    mobile: "/work/dar-al-zahra-m.jpg",
    summary:
      "A bilingual English / Arabic store for a tailoring house in Qatar, with bookings and order tracking.",
    facts: [{ value: "EN / AR", label: "full right-to-left" }, { value: "Bookings", label: "tailoring + order tracking" }, { value: "PWA", label: "installable, push alerts" }],
    problem:
      "A ladies clothing and tailoring house in Al Rayyan needed customers to browse, book tailoring and track orders in Arabic or English.",
    built: [
      "Full English / Arabic store with a one-tap switch and complete right-to-left layout",
      "Tailoring bookings, order tracking by number and phone, and an admin kanban board with WhatsApp templates",
      "Installable PWA with push notifications and an AI style assistant",
    ],
    stack: ["Next.js", "TypeScript", "Neon Postgres", "Drizzle", "Clerk", "PWA"],
  },
];

export type Project = {
  ai?: AiRole;
  name: string;
  url: string;
  image: string;
  blurb: string;
  tags: string[];
  category: "WordPress" | "Web app" | "Store";
};

export const moreProjects: Project[] = [
  {
    name: "Diwan Golconda",
    category: "WordPress",
    url: "https://wordpress-1620210-6758184.cloudwaysapps.com/",
    image: "/work/diwan.jpg",
    blurb: "Bilingual English / Arabic restaurant website for a Hyderabadi restaurant in Qatar.",
    tags: ["WordPress", "Elementor", "Child theme"],
  },
  {
    name: "Momocha Hibachi",
    category: "WordPress",
    url: "https://wordpress-1620210-6757380.cloudwaysapps.com/",
    image: "/work/momocha.jpg",
    blurb: "Restaurant website with online pickup ordering and a live kitchen screen for staff.",
    tags: ["WordPress", "Elementor", "PHP"],
  },
  {
    name: "Renewlo",
    ai: { kind: "agent", job: "Reads imported document lists and answers questions about your renewals when you ask." },
    category: "Web app",
    url: "https://renewlo.vercel.app",
    image: "/work/renewlo.jpg",
    blurb: "Never miss a renewal: health cards, licences, Istimara and contracts in one list, with WhatsApp reminders.",
    tags: ["Next.js", "Neon", "Clerk", "PWA"],
  },
  {
    name: "Rayyan Fragrance",
    category: "Store",
    url: "https://rayyan-fragrance.vercel.app",
    image: "/work/rayyan.jpg",
    blurb: "Perfume store with EasyPaisa / JazzCash checkout, coupons, admin and a 3D product view.",
    tags: ["Next.js 16", "Supabase", "Clerk", "Three.js"],
  },
  {
    name: "Inkora",
    ai: { kind: "agent", job: "Suggests print designs and ideas when a customer asks." },
    category: "Store",
    url: "https://inkorastudio.vercel.app",
    image: "/work/inkora.jpg",
    blurb: "Design your own tee, hoodie, cap or mug with AI ideas and Urdu fonts, printed and delivered in Pakistan.",
    tags: ["Next.js", "Neon", "AI designer"],
  },
  {
    name: "Zayvra",
    category: "Store",
    url: "https://zayvra.vercel.app",
    image: "/work/zayvra.jpg",
    blurb: "Fashion store for stitched and unstitched clothing, shoes and watches, with an advanced admin.",
    tags: ["Next.js", "Neon", "Clerk"],
  },
];

export type Service = {
  title: string;
  forWho: string;
  body: string;
  points: string[];
  logos: string[];
  gulfFrom: string;
  worldFrom: string;
};

export const services: Service[] = [
  {
    title: "Business website",
    forWho: "For shops, restaurants, clinics, salons and small companies.",
    body: "A clean site that tells people who you are, shows your menu or services and sends them to WhatsApp, a call or a booking. Built on WordPress or Next.js, and you can edit the text and photos yourself.",
    points: ["Up to 5 pages, mobile first", "English + Arabic or Urdu", "WhatsApp, map & contact form"],
    logos: ["wordpress", "nextjs", "elementor", "cloudflare"],
    gulfFrom: "QAR 600",
    worldFrom: "$120",
  },
  {
    title: "Online store",
    forWho: "For anyone selling products: clothes, perfume, gifts, printing.",
    body: "A store with a product catalogue, cart, checkout or WhatsApp ordering, and an admin panel where you add products and see orders. Arabic right-to-left layout when you need it.",
    points: ["Catalogue, cart & checkout", "Admin panel for orders", "Cash on delivery & local payments"],
    logos: ["react", "supabase", "clerk", "whatsapp"],
    gulfFrom: "QAR 1,800",
    worldFrom: "$300",
  },
  {
    title: "AI assistant or AI worker",
    forWho: "For businesses that answer the same messages or do the same task every day.",
    body: "An assistant that answers customers from your own information, or an AI worker that does one job every day, like review replies or email campaigns. A person approves anything risky before it goes out.",
    points: ["Trained on your own info", "Website, WhatsApp or email", "Human approval on risky steps"],
    logos: ["claude", "mcp", "gemini", "groq"],
    gulfFrom: "QAR 1,500",
    worldFrom: "$400",
  },
  {
    title: "Web app or SaaS",
    forWho: "For founders and teams who need a full product, not a brochure site.",
    body: "Logins, roles, dashboards, billing and a real database, built with Next.js and deployed on Vercel. Planned in small milestones so you see progress every week.",
    points: ["Auth, roles & billing", "Postgres / Neon / Supabase", "Tested before launch"],
    logos: ["nextjs", "typescript", "neon", "vercel"],
    gulfFrom: "QAR 3,500",
    worldFrom: "$800",
  },
  {
    title: "Fixes and monthly care",
    forWho: "For a site you already have that is broken, slow or needs changes.",
    body: "Bug fixes, speed fixes and small changes on WordPress or Next.js sites, or a monthly plan where I keep your site updated, backed up and online.",
    points: ["Bug & speed fixes", "Updates & backups", "Small text and photo edits"],
    logos: ["wordpress", "php", "vercel", "cloudflare"],
    gulfFrom: "QAR 100",
    worldFrom: "$15",
  },
];

export type PriceItem = { name: string; price: string; unit: string; time: string; includes: string[]; featured?: boolean };

export type PriceRegion = {
  id: string;
  title: string;
  who: string;
  currency: string;
  items: PriceItem[];
  care: { name: string; price: string; unit: string; includes: string };
  terms: string[];
};

export const pricing: PriceRegion[] = [
  {
    id: "gulf",
    title: "Qatar & the Gulf",
    who: "For businesses in Qatar, UAE, Saudi Arabia, Oman, Bahrain and Kuwait. Prices in Qatari riyal, English and Arabic sites.",
    currency: "QAR",
    items: [
      {
        name: "Business website",
        price: "QAR 600–900",
        unit: "one time",
        time: "7 to 10 days",
        includes: ["Up to 5 pages", "English + Arabic (right-to-left)", "WhatsApp button, map, contact form", "Domain and hosting set up"],
        featured: true,
      },
      {
        name: "Online store",
        price: "from QAR 1,800",
        unit: "one time",
        time: "2 to 3 weeks",
        includes: ["Products, cart and checkout", "WhatsApp ordering or cash on delivery", "Admin panel for orders", "English + Arabic"],
      },
      {
        name: "AI assistant",
        price: "from QAR 1,500",
        unit: "one time",
        time: "1 to 2 weeks",
        includes: ["Answers from your own information", "On your website or WhatsApp", "Hands over to a person when needed", "AI running cost billed at cost"],
      },
      {
        name: "Web app or SaaS",
        price: "from QAR 3,500",
        unit: "per project",
        time: "quoted per project",
        includes: ["Logins, roles, dashboards", "Real database", "Weekly milestones", "Fixed quote before we start"],
      },
    ],
    care: { name: "Monthly care", price: "QAR 100", unit: "per month", includes: "Updates, backups, uptime checks and small text or photo edits." },
    terms: ["50% to start, 50% when the site goes live", "Payment by bank transfer", "Fixed price agreed before work starts"],
  },
  {
    id: "worldwide",
    title: "Worldwide",
    who: "For clients in the US, UK, Europe, Pakistan and everywhere else. Prices in US dollars, direct or through Fiverr.",
    currency: "USD",
    items: [
      {
        name: "Landing page",
        price: "$50",
        unit: "one time",
        time: "2 to 3 days",
        includes: ["One page, mobile first", "Contact form or WhatsApp", "Basic SEO"],
      },
      {
        name: "Business website",
        price: "$120–250",
        unit: "one time",
        time: "5 to 10 days",
        includes: ["Up to 5 to 8 pages", "WordPress or Next.js", "Animations and speed tuning", "You can edit it yourself"],
        featured: true,
      },
      {
        name: "Online store",
        price: "from $300",
        unit: "one time",
        time: "2 to 3 weeks",
        includes: ["Products, cart and checkout", "Admin panel for orders", "Payments set up", "Multi-language if needed"],
      },
      {
        name: "AI assistant or worker",
        price: "from $400",
        unit: "one time",
        time: "1 to 2 weeks",
        includes: ["Custom agent with tools", "Uses your data and APIs", "Human approval on risky steps", "AI running cost billed at cost"],
      },
      {
        name: "Web app or SaaS",
        price: "from $800",
        unit: "per project",
        time: "quoted per project",
        includes: ["Auth, roles and billing", "Postgres database", "Tested before launch", "Fixed quote before we start"],
      },
      {
        name: "Fix or small change",
        price: "$15–50",
        unit: "per task",
        time: "1 to 2 days",
        includes: ["WordPress or Next.js bugs", "Speed and layout fixes", "Small feature changes"],
      },
    ],
    care: { name: "Monthly care", price: "from $35", unit: "per month", includes: "Updates, backups, uptime checks and small edits." },
    terms: ["50% to start, 50% on delivery", "Direct payment or through Fiverr", "Fixed price agreed before work starts"],
  },
];

export type Skill = { name: string; icon: string; note: string };

export const skillGroups: { label: string; blurb: string; items: Skill[] }[] = [
  {
    label: "Frontend",
    blurb: "Fast, accessible interfaces",
    items: [
      { name: "Next.js", icon: "nextjs", note: "App Router, RSC" },
      { name: "React", icon: "react", note: "React 19" },
      { name: "TypeScript", icon: "typescript", note: "Strict, end to end" },
      { name: "Tailwind CSS", icon: "tailwind", note: "v4 design systems" },
      { name: "Motion", icon: "framer", note: "Animation" },
      { name: "Three.js", icon: "threejs", note: "3D on the web" },
    ],
  },
  {
    label: "Backend & data",
    blurb: "Real databases, real auth",
    items: [
      { name: "Node.js", icon: "node", note: "APIs & workers" },
      { name: "Python", icon: "python", note: "Scripts & AI" },
      { name: "PostgreSQL", icon: "postgres", note: "SQL, cron, queues" },
      { name: "Neon", icon: "neon", note: "Serverless Postgres" },
      { name: "Supabase", icon: "supabase", note: "DB & storage" },
      { name: "Prisma", icon: "prisma", note: "ORM & migrations" },
      { name: "Drizzle", icon: "drizzle", note: "Type-safe SQL" },
    ],
  },
  {
    label: "AI & agents",
    blurb: "Agents that take action",
    items: [
      { name: "OpenAI Agents SDK", icon: "openai", note: "Agents & tools" },
      { name: "Claude", icon: "claude", note: "Anthropic models" },
      { name: "MCP", icon: "mcp", note: "Model Context Protocol" },
      { name: "Gemini", icon: "gemini", note: "Google AI" },
      { name: "Groq", icon: "groq", note: "Fast inference, Whisper" },
    ],
  },
  {
    label: "Auth, payments & ship",
    blurb: "From login to live URL",
    items: [
      { name: "Clerk", icon: "clerk", note: "Auth & users" },
      { name: "Better Auth", icon: "betterauth", note: "Self-hosted auth" },
      { name: "Polar", icon: "polar", note: "Subscriptions" },
      { name: "Vercel", icon: "vercel", note: "Deploys & edge" },
      { name: "GitHub", icon: "github", note: "Git & CI" },
      { name: "Cloudflare", icon: "cloudflare", note: "DNS & email routing" },
    ],
  },
  {
    label: "WordPress",
    blurb: "Sites owners can edit",
    items: [
      { name: "WordPress", icon: "wordpress", note: "Custom child themes" },
      { name: "Elementor", icon: "elementor", note: "Page builder" },
      { name: "Divi", icon: "divi", note: "Theme builder" },
      { name: "PHP", icon: "php", note: "Theme & plugin code" },
    ],
  },
];

export const highlights = {
  pipeline: ["UI", "Database", "Auth", "Payments", "AI", "Deploy"],
};

export const steps = [
  { n: "01", title: "Understand", body: "A short call or chat to learn the business, the users and what success looks like. I write it down as a clear brief." },
  { n: "02", title: "Prototype fast", body: "You see a working version early, on a real URL, so feedback is about the actual product, not a mock-up." },
  { n: "03", title: "Build & test", body: "Production code with types, tests and proper auth and data handling. Nothing invented: real content or clear placeholders." },
  { n: "04", title: "Launch & support", body: "Domain, deploy, analytics and handover, with a guide you can follow. I stay around for fixes and the next feature." },
];
