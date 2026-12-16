// Every fact on this site is sourced from ~/dev/personal-projects/career.
// Keep it that way: update the career files first, then mirror them here.

export const LAST_UPDATED = "October 2026";

// Used to compute tenure live, so the number never goes stale.
export const APPWEAVE_START = new Date(2025, 1, 1); // Feb 2025

export const PROFILE = {
  name: "Jeetjyoti Deka",
  role: "Software Engineer — Backend",
  title: "Software Development Intern",
  company: "Appweave Labs",
  location: "Guwahati, Assam, India",
  timezone: "Asia/Kolkata",
  email: "jeetjyoti2020@gmail.com",
  resume: "/Jeetjyoti_Deka_Resume.pdf",
  education: {
    degree: "B.Tech, Computer Science",
    school: "Assam Down Town University",
    years: "2023 – 2027",
    graduates: "June 2027",
  },
};

export const NAV_LINKS = [
  { label: "Work", route: "#work" },
  { label: "Projects", route: "#projects" },
  { label: "Practice", route: "#practice" },
  { label: "Writing", route: "#writing" },
  { label: "Stack", route: "#stack" },
  { label: "Contact", route: "#contact" },
];

export const SOCIAL_LINKS = [
  {
    label: "GitHub",
    handle: "Jeetjyoti-Deka",
    href: "https://github.com/Jeetjyoti-Deka",
  },
  {
    label: "LinkedIn",
    handle: "in/jeetjyoti-deka",
    href: "https://www.linkedin.com/in/jeetjyoti-deka",
  },
  {
    label: "Hashnode",
    handle: "jeet-blogs",
    href: "https://jeet-blogs.hashnode.dev",
  },
];

export const HERO_STATS = [
  { value: "150+", label: "Reviewed pull requests merged" },
  { value: "3", label: "Production SaaS products" },
  { value: "tenure", label: "At Appweave Labs" },
  { value: "5,277", label: "Lines of Go in the flagship rate limiter" },
];

export const EXPERIENCE = {
  company: "Appweave Labs Pvt. Ltd.",
  role: "Software Development Intern",
  period: "Feb 2025 — Present",
  summary:
    "A product studio running three SaaS products in parallel, with small teams. I work end to end across Flask, Go, Next.js and PostgreSQL — usually the person who ends up owning auth, payments, background jobs, migrations, and the dashboards that tell you when they break.",
  products: [
    {
      name: "Dealer marketplace",
      detail: "Buy/offer flows, agreements, messaging, observability",
    },
    {
      name: "HOA operations platform",
      detail: "Multi-tenant — organisations, RBAC, scheduled email, CI/CD",
    },
    {
      name: "3D-printing marketplace",
      detail:
        "In-house product — PostHog analytics, email infrastructure, Google SSO",
    },
  ],
  themes: [
    {
      name: "Authentication & access",
      points: [
        "Built the complete auth surface for a multi-tenant SaaS — 5 flows: password reset, emailed reset link, invitations, Google SSO linking and single-use token redemption.",
        "Migrated login from a native implementation to SuperTokens across three login types.",
        "Designed a platform-admin console with an RBAC model that bars the platform administrator from holding tenant membership.",
      ],
    },
    {
      name: "Multi-tenancy",
      points: [
        "Enforced tenant isolation across a multi-organisation schema where every query is scoped by organisation ID.",
        "Backed it with dedicated isolation test suites, treated as a security control rather than ordinary coverage.",
      ],
    },
    {
      name: "Async processing",
      points: [
        "Moved sales-agreement PDF generation off the request path: the endpoint returns 202 and a background job renders, signs and uploads the PDF, so a PDF failure no longer fails the offer. Includes idempotent retries, a Slack alert when retries run out, and a polling Pending → link state on the frontend.",
        "Re-architected transactional email onto a database-persisted job scheduler with a cron sweeper; migrated SendGrid → Brevo without interruption.",
      ],
    },
    {
      name: "Performance & data access",
      points: [
        "Made the messaging inbox load in constant time: a fixed 2 requests instead of 100+ for a 50-chat inbox. Fixed unread counts, search and cold-start history in the same release.",
        "Found a ~10s listings endpoint in Grafana and fixed its N+1 with eager loading: SQL queries 3,208 → 19, wall time 3.7s → 1.6s on 1,600 listings (local benchmark).",
        "Built the messaging module end to end on a poorly documented JavaScript SDK — learned it by reading its source.",
      ],
    },
    {
      name: "Payments",
      points: [
        "Delivered the Stripe-backed buy/offer and checkout flow, with idempotent checkout tokens that closed a duplicate-offer hole.",
      ],
    },
    {
      name: "CI/CD & migrations",
      points: [
        "Owned the migrate-on-merge workflow and runbook that promotes schema changes to staging and production.",
        "Provisioned ephemeral end-to-end environments on self-hosted AWS GitHub Actions runners — a disposable full stack for every pull request.",
      ],
    },
    {
      name: "Observability",
      points: [
        "Stood up Grafana, Prometheus, Loki, Tempo and the OpenTelemetry Collector / Grafana Alloy from nothing.",
        "Instrumented web and backend services with distributed traces, metrics and structured logs.",
      ],
    },
    {
      name: "API & quality",
      points: [
        "Standardised the REST API response envelope across services.",
        "Restored backend branch coverage above the enforced CI quality gate.",
      ],
    },
  ],
};

// Bug-class fixes — the engineering-judgement evidence.
export const FIXES = [
  {
    symptom:
      "Email link scanners consumed single-use reset tokens before users ever clicked them.",
    fix: "Moved token redemption to form submission; an integration test proves verification only runs on submit.",
    area: "auth",
  },
  {
    symptom:
      "Two concurrent promotions could leave an organisation with two general managers.",
    fix: "Serialised the single-manager floor/ceiling checks on a shared lock; reproduced with simultaneous requests, then verified.",
    result: "Exactly 1 manager per org under concurrency",
    area: "rbac",
  },
  {
    symptom:
      "The listings endpoint took ~10s in production: about 2 lazy-loaded queries per listing during serialisation.",
    fix: "Eager loading in the repository layer, found from Grafana / Prometheus.",
    result: "3,208 → 19 queries · 3.7s → 1.6s",
    area: "perf",
  },
  {
    symptom:
      "The inbox cost 2 requests per chat, and every new row re-triggered the fan-out, so load grew quadratically.",
    fix: "Ordering from subscription data, one batched participant lookup, history loaded on open.",
    result: "100+ → 2 requests for 50 chats",
    area: "perf",
  },
  {
    symptom: "Buyers could submit duplicate offers at checkout.",
    fix: "Idempotent checkout tokens.",
    area: "payments",
  },
  {
    symptom: "Process restarts silently dropped scheduled emails.",
    fix: "Database-persisted jobs with a cron sweeper; partial failures are now reported.",
    area: "jobs",
  },
  {
    symptom:
      "In async-agreement mode, buyers received payment instructions twice.",
    fix: "A skip-side-effects option on the status update, with tests for both flag states.",
    area: "payments",
  },
];

export const PROJECTS = [
  {
    name: "go-rate-limiter",
    kind: "Distributed rate limiter",
    featured: true,
    description:
      "A distributed rate limiter in Go, built in eight phases with nine design documents written along the way.",
    stats: [
      { value: "5", label: "Algorithms" },
      { value: "5,277", label: "Lines of Go" },
      { value: "48", label: "Go files" },
      { value: "25", label: "Test files" },
    ],
    highlights: [
      "One conformance suite across five interchangeable algorithms.",
      "Deterministic Clock abstraction — zero time.Sleep in tests.",
      "Redis + Lua for atomicity, quota leasing, fail-open / fail-closed policy.",
      "Checked-in benchmarks, with the machine specs recorded beside the numbers.",
      "The multi-instance over-admission bug lives in the repo as a deliberately failing test.",
    ],
    stack: ["Go", "Redis", "Lua"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Jeetjyoti-Deka/go-rate-limiter",
      },
    ],
  },
  {
    name: "chat-app",
    kind: "Real-time chat in Go",
    status: "In progress",
    description:
      "Real-time chat backend in Go with a Next.js front end. Gap-free per-room sequence numbers drive ordering, reconnect catch-up and history; sends are idempotent; slow clients are disconnected rather than waited on. Integration tests run against real Postgres with -race. Next: delivery guarantees, multi-server fan-out via Redis, and an AWS deployment.",
    stack: ["Go", "WebSockets", "PostgreSQL", "Next.js", "TypeScript"],
    links: [
      { label: "GitHub", href: "https://github.com/Jeetjyoti-Deka/chat-app" },
    ],
  },
  {
    name: "chatgpt-vault",
    kind: "Browser extension + Go API",
    description:
      "The extension captures ChatGPT conversations; the Go service stores them and renders Markdown to PDF on demand. Built to stop losing useful threads.",
    stack: ["Go", "Gin", "PostgreSQL", "sqlc", "pgx", "goldmark", "TypeScript"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Jeetjyoti-Deka/chatgpt-vault",
      },
    ],
  },
  {
    name: "jobs-cli",
    kind: "Go command-line tool",
    description:
      "Pulls openings from Greenhouse, Lever and Ashby behind one provider interface — add a company to a YAML file and it gets scraped concurrently, with a --concurrency limit. Written because job boards are worse than the ATS APIs underneath them.",
    stack: ["Go", "Cobra", "goquery", "YAML"],
    links: [
      { label: "GitHub", href: "https://github.com/Jeetjyoti-Deka/jobs-cli" },
    ],
  },
  {
    name: "BookCase",
    kind: "Full-stack rental marketplace",
    description:
      "Book rental platform with authentication, Stripe checkout and schema-validated, type-safe API boundaries.",
    stack: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Stripe",
      "Kinde Auth",
      "Zod",
    ],
    links: [{ label: "Live site", href: "https://bookcase-olive.vercel.app" }],
  },
];

export const PRACTICES = [
  {
    title: "State limitations precisely.",
    body: "The rate limiter's known multi-instance over-admission bug isn't hidden or hand-waved — it's in the repo as a deliberately failing test.",
  },
  {
    title: "Deterministic by default.",
    body: "An injected clock abstraction shows up in three separate projects, so time-dependent logic is tested without sleeping — the rate limiter's suite has zero time.Sleep calls.",
  },
  {
    title: "Fix the class, not the ticket.",
    body: "Link scanners, concurrent promotions, duplicate offers, dropped sends — each fix closes a whole category of failure, not one report.",
  },
  {
    title: "Raise the edge case before building.",
    body: "During a SuperTokens migration I spotted that account linking was a paid add-on, and took a free workaround to the engineering head for approval before writing code.",
  },
  {
    title: "Review AI output like a colleague's.",
    body: "I use Claude Code day to day. Every AI change gets traced to every other caller of the behaviour it touches, plus a manual end-to-end run for each flag value.",
  },
];

export const WRITING = {
  intro:
    "Writing since May 2024 — from JavaScript tutorials, through data structures and Go design patterns, to original systems work with benchmarks.",
  publications: [
    {
      name: "Hashnode",
      detail: "15+ posts since May 2024",
      href: "https://jeet-blogs.hashnode.dev",
    },
    {
      name: "Substack",
      detail: "“How to X in Go” series, since Sep 2026",
      href: "https://jeetjyotideka.substack.com",
    },
  ],
  posts: [
    {
      title:
        "My Rate Limiter Passed Every Test. It Still Let Through 199 Requests.",
      date: "Sep 2026",
      venue: "Hashnode",
      url: "https://jeet-blogs.hashnode.dev/rate-limiter-part-1",
    },
    {
      title: "How to Add Context to Errors in Go",
      date: "Sep 2026",
      venue: "Substack",
      url: "https://jeetjyotideka.substack.com/p/how-to-add-context-to-errors-in-go",
    },
    {
      title:
        "I built an email service that reads zero config and can’t send a single email",
      date: "Jul 2026",
      venue: "Hashnode",
      url: "https://jeet-blogs.hashnode.dev/dumb-email-service",
    },
    {
      title: "Building a Queue-Based Async Processing System in Go",
      date: "Apr 2026",
      venue: "Hashnode",
      url: "https://jeet-blogs.hashnode.dev/building-a-queue-based-async-processing-system-in-go",
    },
    {
      title: "The Factory Method Pattern in Go",
      date: "Jan 2026",
      venue: "Hashnode",
      url: "https://jeet-blogs.hashnode.dev/the-factory-method-pattern-in-go",
    },
    {
      title: "Observer Pattern in Go",
      date: "Dec 2025",
      venue: "Hashnode",
      url: "https://jeet-blogs.hashnode.dev/observer-pattern-in-go",
    },
    {
      title: "Bloom Filter",
      date: "Oct 2025",
      venue: "Hashnode",
      url: "https://jeet-blogs.hashnode.dev/bloom-filter",
    },
  ],
};

// depth: "core" = production-proven, "used" = used, shallower
export const STACK = [
  {
    group: "Languages",
    items: [
      { name: "Go", depth: "core" },
      { name: "Python", depth: "core" },
      { name: "TypeScript", depth: "core" },
      { name: "SQL", depth: "core" },
    ],
  },
  {
    group: "Backend",
    items: [
      { name: "Flask", depth: "core" },
      { name: "Gin", depth: "core" },
      { name: "REST API design", depth: "core" },
      { name: "Job schedulers & worker pools", depth: "core" },
      { name: "Auth — SuperTokens, RBAC", depth: "core" },
      { name: "Multi-tenancy", depth: "core" },
      { name: "Idempotency", depth: "core" },
      { name: "Node.js", depth: "used" },
    ],
  },
  {
    group: "Data",
    items: [
      { name: "PostgreSQL", depth: "core" },
      { name: "Schema migrations", depth: "core" },
      { name: "Query optimisation", depth: "core" },
      { name: "sqlc", depth: "core" },
      { name: "SQLAlchemy", depth: "core" },
      { name: "Drizzle ORM", depth: "core" },
      { name: "Redis + Lua", depth: "core" },
      { name: "MongoDB", depth: "used" },
    ],
  },
  {
    group: "Infrastructure",
    items: [
      { name: "Docker", depth: "core" },
      { name: "GitHub Actions", depth: "core" },
      { name: "Self-hosted runners", depth: "core" },
      { name: "AWS — EC2, RDS, S3", depth: "used" },
      { name: "Nginx", depth: "used" },
      { name: "Vercel", depth: "used" },
      { name: "Supabase", depth: "used" },
    ],
  },
  {
    group: "Observability",
    items: [
      { name: "Grafana", depth: "core" },
      { name: "Prometheus", depth: "core" },
      { name: "Loki", depth: "core" },
      { name: "Tempo", depth: "core" },
      { name: "OpenTelemetry", depth: "core" },
      { name: "Sentry", depth: "used" },
      { name: "PostHog", depth: "used" },
    ],
  },
  {
    group: "Testing",
    items: [
      { name: "pytest", depth: "core" },
      { name: "Integration & E2E suites", depth: "core" },
      { name: "Coverage gates", depth: "core" },
      { name: "Injected clocks", depth: "core" },
      { name: "Vitest", depth: "used" },
    ],
  },
  {
    group: "Frontend",
    items: [
      { name: "React", depth: "core" },
      { name: "Next.js App Router", depth: "core" },
      { name: "Redux Toolkit", depth: "core" },
      { name: "Tailwind CSS", depth: "core" },
      { name: "React Query", depth: "used" },
    ],
  },
  {
    group: "Integrations",
    items: [
      { name: "Stripe", depth: "core" },
      { name: "Brevo", depth: "core" },
      { name: "SendGrid", depth: "core" },
      { name: "Plaid", depth: "used" },
      { name: "Tinode", depth: "used" },
    ],
  },
];
