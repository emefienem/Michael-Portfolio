export const projectLinks = [
  {
    href: "https://demo-ebinum.vercel.app",
    title: "EBINUM",
    summary: "Payment Intelligence Platform",
    role: "Founder & Software Engineer",
  },
  {
    href: "https://bridgemobility.ng",
    title: "BRIDGE",
    summary: "Fair-Price Ride-Hailing (Pre-launch MVP)",
    role: "Founder & Software Engineer",
  },
  {
    href: "https://www.acelubesolutions.com",
    title: "AceLube",
    summary: "Lubricants & Oil Products",
    role: "Software Developer (Client Project)",
  },
  {
    href: "https://ace-energy-solutions.vercel.app",
    title: "ACE Energy",
    summary: "Petroleum & Gas Export",
    role: "Software Developer (Client Project)",
  },
  {
    href: "https://github.com/emefienem/automation-product.git",
    title: "AI Workflow Automation",
    summary: "Workflow automation platform",
    role: "Software Engineer",
  },
  {
    href: "https://ai-waste-management-system.vercel.app/",
    title: "AI Waste Management",
    summary: "Waste management system",
    role: "Software Developer",
  },
  {
    href: "https://wireframe-to-code-emefienem.vercel.app/",
    title: "Wireframe-to-Code",
    summary: "Wireframe-to-code converter",
    role: "Software Developer",
  },
  {
    href: "https://decentraland-emefienem.vercel.app",
    title: "Decentraland",
    summary: "Decentraland clone",
    role: "Frontend Developer",
  },
];

export const mainLinks = [
  { href: "/projects", label: "Projects" },
  { href: "/open-source", label: "Open Source" },
  { href: "/technical-writing", label: "Technical Writing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export type PullRequest = {
  number: number;
  title: string;
  mergedAt: string; // YYYY-MM-DD, from GitHub
};

export type Contribution = {
  project: string;
  repo: string; // GitHub "owner/name"; PR links are built from it
  about: string;
  languages: string[]; // counted in the page's metrics
  tools?: string[];
  highlight?: string;
  points: string[];
  pullRequests: PullRequest[];
  quote?: { text: string; href: string };
};

// Only list pull requests that GitHub shows as merged.
export const contributions: Contribution[] = [
  {
    project: "Signbait",
    repo: "standing-order-labs/signbait",
    about: "Security testing for programs that sign Stellar transactions.",
    languages: ["Rust", "JavaScript"],
    tools: ["Stellar SDK"],
    highlight: "5/5 honest scenarios completed. 18/18 bait scenarios held.",
    points: [
      "Implemented seeded, replayable generation of randomized signing requests in Rust, with a generate CLI command, JSON and Markdown reports, reproducibility tests and an architecture decision record.",
      "Built a defensive JavaScript signer that validates contract, function, recipient, amount and expiry, rejects duplicate signing and refuses real-network passphrases.",
      "Extracted shared validation rules without breaking existing exports, and added scenario runs to CI.",
    ],
    pullRequests: [
      {
        number: 99,
        title: "Add careful key-holding JavaScript signer",
        mergedAt: "2026-12-30",
      },
      {
        number: 68,
        title: "Add deterministic generated signing requests",
        mergedAt: "2026-12-28",
      },
    ],
  },
  {
    project: "Standing Order",
    repo: "standing-order-labs/standing-order",
    about: "Recurring payments on Stellar, built on Soroban smart contracts.",
    languages: ["Rust"],
    tools: ["Soroban", "Smart contract testing"],
    highlight: "Resolved an issue maintainers rated high complexity.",
    points: [
      "Extended randomized lifecycle tests across merchant transfers, pausing, plan deactivation and batch cancellation.",
      "Strengthened invariant checks for payment routing, subscription counts, merchant ownership and failure-state consistency.",
    ],
    pullRequests: [
      {
        number: 369,
        title: "Expand randomized subscription lifecycle coverage",
        mergedAt: "2026-12-24",
      },
    ],
    quote: {
      text: "This is a strong first contribution.",
      href: "https://github.com/standing-order-labs/standing-order/pull/369#pullrequestreview-6500538589",
    },
  },
  {
    project: "OpenSRE",
    repo: "Tracer-Cloud/opensre",
    about: "Open source agent for CI/CD reliability.",
    languages: ["Python"],
    highlight: "Merged into a project with 18k+ GitHub stars.",
    points: [
      "Fixed data validation for list-shaped payloads and updated the validation tests, keeping existing payload structures compatible.",
    ],
    pullRequests: [
      {
        number: 1151,
        title: "Attach data quality issues for list payloads",
        mergedAt: "2026-04-30",
      },
    ],
  },
  {
    project: "MakeMyEvent",
    repo: "make-my-event/makemyevent",
    about: "Open source platform for event discovery, ticketing and registration.",
    languages: ["TypeScript"],
    tools: ["Next.js", "PostgreSQL", "Prisma", "React Email", "Resend"],
    highlight: "Two product features merged.",
    points: [
      "Built a registration waitlist: when an event is full, attendees are waitlisted instead of rejected. Covers the database migration, capacity check, email notification and checkout UI.",
      "Added automated ticket delivery, emailing each attendee their event details and entry QR code after they register.",
    ],
    pullRequests: [
      {
        number: 24,
        title: "Add registration waitlist",
        mergedAt: "2026-05-08",
      },
      {
        number: 18,
        title: "Automated ticket delivery",
        mergedAt: "2026-05-04",
      },
    ],
  },
  {
    project: "DevTools Hub",
    repo: "shabeeltt/devtools-hub",
    about: "Open source collection of browser-based developer tools.",
    languages: ["TypeScript"],
    tools: ["React"],
    points: [
      "Built a bidirectional JSON/CSV converter with input validation and integrated it into the tool catalog.",
    ],
    pullRequests: [
      {
        number: 82,
        title: "Add JSON ↔ CSV converter tool",
        mergedAt: "2026-06-02",
      },
    ],
  },
  {
    project: "HAProxy for VS Code",
    repo: "JuanTorchia/gmm-haproxy-vscode",
    about: "HAProxy language server and linter for VS Code.",
    languages: ["TypeScript"],
    points: [
      "Expanded parser and validator test coverage with a production-style HAProxy TLS configuration fixture.",
    ],
    pullRequests: [
      {
        number: 30,
        title: "Add TLS termination fixture and parser validation tests",
        mergedAt: "2026-07-03",
      },
    ],
  },
];

export const mergedPullRequestCount = contributions.reduce(
  (total, { pullRequests }) => total + pullRequests.length,
  0
);

export const contributionLanguages = Array.from(
  new Set(contributions.flatMap(({ languages }) => languages))
);

// Live GitHub search: merged pull requests to repositories Michael doesn't own.
export const mergedPullRequestsUrl =
  "https://github.com/search?q=author%3Aemefienem+-user%3Aemefienem+is%3Apr+is%3Amerged&type=pullrequests";

export const navItems = [
  { href: "https://github.com/emefienem", label: "GH" },
  { href: "https://www.linkedin.com/in/emefienem", label: "LI" },
  { href: "https://instagram.com/emefienemm", label: "IG" },
];

export const contactLinks = [
  {
    href: "mailto:emefienemmichael@gmail.com",
    text: "emefienemmichael@gmail.com",
  },
  { href: "https://github.com/emefienem", text: "GitHub" },
  { href: "https://www.linkedin.com/in/emefienem", text: "LinkedIn" },
  { href: "https://instagram.com/emefienemm", text: "Instagram" },
];

export type TechnicalPost = {
  id: string;
  title: string;
  description: string;
  category: string;
  linkedin?: string;
  medium?: string;
  linkedinOrder?: number;
  mediumOrder?: number;
};

export const technicalPosts: TechnicalPost[] = [
  {
    id: "test-live-safety",
    title:
      "Separating Test and Live Isn't About Organization. It's About Safety.",
    description:
      "Why isolating test and live payment environments is essential for protecting real transactions and preventing accidental production impact.",
    category: "Payment Engineering",
    linkedin: "https://lnkd.in/p/dKGeJpVy",
    linkedinOrder: 1,
  },
  {
    id: "trust-client",
    title: "If Payment Systems Don't Trust the Client, What Do They Trust?",
    description:
      "Exploring server-side validation, trust boundaries, and the responsibilities of a payment backend.",
    category: "Payment Engineering",
    linkedin: "https://lnkd.in/p/d-UYBysY",
    linkedinOrder: 2,
  },
  {
    id: "multi-tenant-sharding",
    title: "One Question Every Multi-Tenant Platform Eventually Has to Answer.",
    description:
      "Where should this customer's data live? Exploring database sharding and data distribution in multi-tenant systems.",
    category: "Database Engineering",
    linkedin: "https://lnkd.in/p/dUPx45u2",
    linkedinOrder: 3,
  },
  {
    id: "invisible-reliability",
    title: "One of the Most Important Payment Features Is One Users Never See.",
    description:
      "Understanding the invisible engineering mechanisms that keep payment systems reliable.",
    category: "Reliability Engineering",
    linkedin: "https://lnkd.in/p/dpjpZ7d5",
    linkedinOrder: 4,
  },
  {
    id: "payment-failure",
    title:
      "Every Payment System Fails Eventually. Reliability Is About What Happens Next.",
    description:
      "Why reliability is not about preventing every failure, but designing systems that recover, handle retries, and remain consistent.",
    category: "Reliability Engineering",
    linkedin: "https://lnkd.in/p/dWNcExjF",
    linkedinOrder: 5,
  },
  {
    id: "webhooks",
    title: "I Used to Think Webhooks Were Just HTTP Requests. I Was Wrong.",
    description:
      "Understanding asynchronous communication, event delivery, retries, and the engineering challenges behind webhooks.",
    category: "Backend Engineering",
    linkedin: "https://lnkd.in/p/dDAd4gmy",
    linkedinOrder: 6,
  },
  {
    id: "developer-friendly-apis",
    title:
      "What I'm Learning About Designing Developer-Friendly APIs While Building EBINUM",
    description:
      "Lessons from designing APIs that developers can understand, integrate, and build upon.",
    category: "API Design",
    linkedin: "https://lnkd.in/p/d8WXVuDS",
    linkedinOrder: 7,
  },
  {
    id: "payment-intent",
    title: "Why Modern Payment APIs Separate Intent from Execution.",
    description:
      "Understanding payment intents and why separating the decision to pay from payment execution creates more flexible architectures.",
    category: "Payment Engineering",
    linkedin: "https://lnkd.in/p/dr3CWva5",
    linkedinOrder: 8,
  },
  {
    id: "ebinum-lessons",
    title: "What I'd Do Differently If I Started EBINUM Today.",
    description:
      "Reflecting on architecture decisions, product development, and lessons learned while building payment infrastructure.",
    category: "Engineering Lessons",
    linkedin: "https://lnkd.in/p/d3cb37JC",
    linkedinOrder: 9,
  },
  {
    id: "design-for-failure",
    title: "One of the Biggest Lessons I've Learned: Design for Failure First.",
    description:
      "Why engineering resilient systems requires thinking about failure scenarios before they happen.",
    category: "Reliability Engineering",
    linkedin: "https://lnkd.in/p/djUiGXhE",
    linkedinOrder: 10,
  },
  {
    id: "idempotency-middleware",
    title: "Inside the Idempotency Middleware I'm Building for EBINUM.",
    description:
      "Exploring how middleware, idempotency keys, and request tracking help prevent duplicate payment operations.",
    category: "Payment Engineering",
    linkedin: "https://lnkd.in/p/d89mqrpv",
    linkedinOrder: 11,
  },
  {
    id: "payment-architecture",
    title: "This Week I Refined EBINUM's Payment Architecture.",
    description:
      "A look into the architecture decisions and refinements involved in developing EBINUM's payment infrastructure.",
    category: "System Design",
    linkedin: "https://lnkd.in/p/dvrf737S",
    linkedinOrder: 12,
  },
  {
    id: "ai-payment-systems",
    title:
      "I Don't Think AI Will Replace Payment Systems. I Think It Will Help Explain Them.",
    description:
      "Exploring how AI can help interpret transactions, understand payment behaviour, and make financial systems more intelligent.",
    category: "AI & Transaction Intelligence",
    linkedin: "https://lnkd.in/p/d97vs6vd",
    linkedinOrder: 13,
    medium:
      "https://medium.com/@emefienem/i-dont-think-ai-will-replace-payment-systems-i-think-it-will-help-explain-them-76c324667194?sharedUserId=emefienem",
    mediumOrder: 3,
  },
  {
    id: "transaction-intelligence",
    title: "How I'm Designing Transaction Intelligence for EBINUM.",
    description:
      "Exploring the design of an intelligent layer that interprets transaction behaviour beyond basic payment processing.",
    category: "AI & Transaction Intelligence",
    linkedin: "https://lnkd.in/p/dze2GNXR",
    linkedinOrder: 14,
  },
  {
    id: "redis",
    title: "Redis Is More Than a Cache.",
    description:
      "Exploring Redis as a tool for caching, distributed locking, rate limiting, and coordination in backend systems.",
    category: "Backend Engineering",
    linkedin: "https://lnkd.in/p/dqP66rXu",
    linkedinOrder: 15,
  },
  {
    id: "ebinum-sharding",
    title: "Why I'm Designing EBINUM with Database Sharding in Mind.",
    description:
      "Understanding how database sharding can support the future scalability of a multi-tenant payment platform.",
    category: "Database Engineering",
    linkedin: "https://lnkd.in/p/d9xUc9e8",
    linkedinOrder: 16,
  },
  {
    id: "idempotency-importance",
    title: "Why Payment Systems Care So Much About Idempotency.",
    description:
      "How idempotency protects payment systems from duplicate operations when requests are repeated.",
    category: "Payment Engineering",
    linkedin: "https://lnkd.in/p/dnxN37GT",
    linkedinOrder: 17,
  },
  {
    id: "frontend-trust",
    title: "Why Payment APIs Should Never Trust the Frontend.",
    description:
      "Exploring security boundaries, server-side validation, and why payment-critical decisions belong on the backend.",
    category: "API Design",
    linkedin: "https://lnkd.in/p/dTu59bqR",
    linkedinOrder: 18,
  },
  {
    id: "environment-isolation",
    title:
      "One of the First Decisions I Made Was Separating Test and Live Environments.",
    description:
      "The architectural reasoning behind isolating test and production payment environments.",
    category: "Payment Engineering",
    linkedin: "https://lnkd.in/p/dQ7TgK-G",
    linkedinOrder: 19,
  },
  {
    id: "payment-infrastructure-lessons",
    title: "Five Lessons I've Learned While Studying Payment Infrastructure.",
    description:
      "Five important engineering lessons from exploring how modern payment infrastructure works.",
    category: "Engineering Lessons",
    linkedin: "https://lnkd.in/p/dsxM--VJ",
    linkedinOrder: 20,
  },

  // Medium-only articles

  {
    id: "concurrent-payments",
    title: "What Happens When Two Payments Arrive at the Same Time?",
    description:
      "Exploring concurrency, race conditions, and how payment systems handle simultaneous requests safely.",
    category: "Distributed Systems",
    medium:
      "https://medium.com/@emefienem/what-happens-when-two-payments-arrive-at-the-same-time-31786380033f?sharedUserId=emefienem",
    mediumOrder: 1,
  },
  {
    id: "payment-retries",
    title: "What Actually Happens When a Payment Request Is Retried.",
    description:
      "Following a payment request through retries and understanding how reliable systems handle repeated operations.",
    category: "Payment Engineering",
    medium:
      "https://medium.com/@emefienem/what-actually-happens-when-a-payment-request-is-retried-11af37adacb3?sharedUserId=emefienem",
    mediumOrder: 2,
  },
  {
    id: "payment-understanding",
    title: "Processing a Payment Is Not the Same as Understanding It.",
    description:
      "Why processing transactions and understanding the behaviour behind them are two different engineering challenges.",
    category: "AI & Transaction Intelligence",
    medium:
      "https://medium.com/@emefienem/processing-a-payment-is-not-the-same-as-understanding-it-f7eaed02d9cb?sharedUserId=emefienem",
    mediumOrder: 4,
  },
  {
    id: "merchant-fraud",
    title: "Merchants Need More Than Just 'Suspected Fraud'.",
    description:
      "Exploring why merchants need actionable explanations and context rather than simple fraud labels.",
    category: "AI & Transaction Intelligence",
    medium:
      "https://medium.com/@emefienem/merchants-need-more-than-just-suspected-fraud-873b83adca51?sharedUserId=emefienem",
    mediumOrder: 5,
  },
  {
    id: "risk-score",
    title: "A Risk Score Is Only the Beginning.",
    description:
      "Why transaction risk scoring should be the starting point for understanding payment behaviour, not the final answer.",
    category: "AI & Transaction Intelligence",
    medium:
      "https://medium.com/@emefienem/a-risk-score-is-only-the-beginning-5349bbfa598a?sharedUserId=emefienem",
    mediumOrder: 6,
  },
  {
    id: "trpc-rest",
    title: "tRPC vs Traditional REST APIs: A Developer Perspective.",
    description:
      "Comparing two API approaches through developer experience, type safety, and practical application.",
    category: "API Design",
    medium:
      "https://medium.com/@emefienem/trpc-vs-traditional-rest-apis-a-developer-perspective-dce76d5c3319?sharedUserId=emefienem",
    mediumOrder: 7,
  },
];
