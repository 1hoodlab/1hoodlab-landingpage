// All landing page copy lives here so it can be edited without touching layout code.

export const SITE = {
  name: "1hoodlabs",
  email: "support@1hoodlabs.xyz",
  github: "https://github.com/1hoodlab",
  year: 2026,
};

export const NAV = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Team", href: "#team" },
  { label: "Insights", href: "#insights" },
];

export const HERO = {
  eyebrow: "Product engineering studio",
  titleTop: ["From", "idea"],
  titleBottom: ["to", "production."],
  rotatingWords: ["apps", "dApps", "bots", "agents", "games"],
  summary:
    "The fastest, most reliable way to launch your product. One team designs, builds and ships for web, mobile, blockchain and AI.",
};

export const INTRO = {
  statement:
    "Most products stall in the gap between a good idea and working software. We close that gap. Strategy, design and engineering sit in one team, so decisions stay fast and what ships is built to last.",
  facts: [
    { value: "2022", label: "Shipping since", note: "The year 1hoodlabs started building products in the open." },
    { value: "04", label: "Core disciplines", note: "Design, app development, blockchain and AI working side by side." },
    { value: "01", label: "Accountable team", note: "The same people carry your product from first call to launch day." },
  ],
};

export type ServiceGlyph = "design" | "app" | "chain" | "ai";

export const SERVICES: {
  title: string;
  summary: string;
  deliverables: string[];
  glyph: ServiceGlyph;
  background: string;
  color: string;
}[] = [
  {
    title: "Product Design",
    summary:
      "We turn a rough concept into flows people understand on the first try, and into a design system your engineers enjoy building.",
    deliverables: ["UX audits", "User flows & wireframes", "UI systems", "Clickable prototypes"],
    glyph: "design",
    background: "#9dbcc8",
    color: "#111111",
  },
  {
    title: "App Development",
    summary:
      "Web and mobile apps on production-grade architecture. Typed end to end, tested where it matters and observable from day one.",
    deliverables: ["Web applications", "Mobile & mini apps", "APIs & backends", "Cloud infrastructure"],
    glyph: "app",
    background: "#ff6a3d",
    color: "#111111",
  },
  {
    title: "Blockchain Engineering",
    summary:
      "Smart contracts, wallets and onchain data that feel as simple as any other product. We put onchain only what needs to be there.",
    deliverables: ["Smart contracts", "Wallets & account abstraction", "Indexers & integrations", "Hybrid on/offchain systems"],
    glyph: "chain",
    background: "#111111",
    color: "#ececea",
  },
  {
    title: "AI Enablement",
    summary:
      "Practical AI inside the product you already have. Features grounded in your own data, measured against real tasks and kept within budget.",
    deliverables: ["LLM features", "Workflow automation", "Retrieval & search", "Data pipelines"],
    glyph: "ai",
    background: "#cfcab0",
    color: "#111111",
  },
];

export const PROCESS = [
  {
    title: "Discover",
    summary:
      "We dig into the problem, the users and the constraints. You leave with a sharp scope, the main risks named and a plan you can hold us to.",
    output: "Scope & roadmap",
  },
  {
    title: "Design",
    summary:
      "Flows, interface and system architecture take shape together. You click through a prototype before a line of production code is written.",
    output: "Prototype & architecture",
  },
  {
    title: "Build",
    summary:
      "Short cycles with working software at the end of each one. Every change is reviewed, tested and deployed to a staging environment you can open.",
    output: "Working increments",
  },
  {
    title: "Launch",
    summary:
      "We harden, load test and release with monitoring in place. After launch we stay close to measure, fix and plan what comes next.",
    output: "Live product",
  },
];

export type ProjectArt = "wallet" | "indexer" | "dag" | "gift" | "reader" | "mines";

export const PROJECTS: {
  title: string;
  category: string;
  year: string;
  summary: string;
  stack: string[];
  href: string;
  art: ProjectArt;
  background: string;
  color: string;
}[] = [
  {
    title: "ZeroKey Wallet",
    category: "Smart wallet",
    year: "2026",
    summary:
      "A smart wallet that takes private-key management off the user's hands with account abstraction, controlled from a Telegram chat.",
    stack: ["Account abstraction", "TypeScript", "Telegram"],
    href: "https://github.com/1hoodlab/zerokey-wallet",
    art: "wallet",
    background: "#ff6a3d",
    color: "#111111",
  },
  {
    title: "Go Indexing",
    category: "Onchain data",
    year: "2026",
    summary:
      "A multi-chain EVM event indexer backed by PostgreSQL. An outbox consumer forwards indexed events to webhooks.",
    stack: ["Go", "PostgreSQL", "EVM"],
    href: "https://github.com/1hoodlab/go-indexing",
    art: "indexer",
    background: "#1f3b4d",
    color: "#ececea",
  },
  {
    title: "DAG Consensus",
    category: "Protocol research",
    year: "2026",
    summary:
      "A blockchain consensus engine built on a directed acyclic graph, exercised on a four-node devnet.",
    stack: ["Rust", "libp2p", "Docker"],
    href: "https://github.com/1hoodlab/lua-dag-consensus",
    art: "dag",
    background: "#111111",
    color: "#ececea",
  },
  {
    title: "Gift Aura",
    category: "NFT commerce",
    year: "2023",
    summary:
      "A gifting platform on Solana. Each NFT opens to reveal a one-to-one match with a physical gift.",
    stack: ["Solana", "NFT", "TypeScript"],
    href: "https://github.com/1hoodlab/sc-gift-aura",
    art: "gift",
    background: "#cfcab0",
    color: "#111111",
  },
  {
    title: "Read to Earn",
    category: "Web3 platform",
    year: "2022",
    summary:
      "A read-to-earn platform delivered end to end: web app, microservice backend and Solidity smart contracts.",
    stack: ["Next.js", "NestJS", "Solidity"],
    href: "https://github.com/1hoodlab/read-to-earn-frontend",
    art: "reader",
    background: "#9dbcc8",
    color: "#111111",
  },
  {
    title: "Minesweeper",
    category: "Onchain game",
    year: "2022",
    summary: "The classic puzzle game rebuilt as a smart contract, with the rules enforced onchain.",
    stack: ["Solidity", "EVM"],
    href: "https://github.com/1hoodlab/minesweeper-contract",
    art: "mines",
    background: "#3d3d2a",
    color: "#ececea",
  },
];

export const TEAM = {
  title: ["One team,", "every layer."],
  summary:
    "The people who scope your product are the people who design and build it. No handoffs between agencies, no context lost on the way.",
  roles: [
    { title: "Product & Design", detail: "Research, flows, interface systems" },
    { title: "Application Engineering", detail: "Web, mobile, APIs, cloud" },
    { title: "Protocol Engineering", detail: "Contracts, wallets, consensus" },
    { title: "AI & Data", detail: "Retrieval, automation, pipelines" },
  ],
};

export const STACK = [
  "TypeScript",
  "Next.js",
  "NestJS",
  "Rust",
  "Go",
  "Solidity",
  "Solana",
  "PostgreSQL",
  "libp2p",
  "Docker",
];

export const INSIGHTS = [
  {
    topic: "Product",
    title: "Ship the smallest version that proves the riskiest assumption",
    body: [
      "Every product rests on one belief that, if wrong, sinks the rest. Find it first and build only what you need to test it with real users.",
      "Everything else waits. A narrow release that answers the hard question is worth more than a broad one that answers none.",
    ],
  },
  {
    topic: "Blockchain",
    title: "Put onchain only what strangers need to verify",
    body: [
      "Ownership, settlement and shared rules belong onchain. Profiles, search and notifications usually do not.",
      "A hybrid design keeps transactions cheap and the interface fast, while the guarantees your users care about stay verifiable.",
    ],
  },
  {
    topic: "Wallets",
    title: "Your users should never have to think about keys",
    body: [
      "Seed phrases are where most onboarding funnels break. Account abstraction lets a wallet live behind a sign-in people already know.",
      "Decide early who holds custody and how recovery works. Those choices shape the whole architecture.",
    ],
  },
  {
    topic: "AI",
    title: "Write the evaluation before you write the prompt",
    body: [
      "Collect a few dozen real tasks with the answers you expect. That set tells you whether a change to the prompt, the model or retrieval helped.",
      "Without it, every improvement is a guess and every model upgrade is a gamble.",
    ],
  },
  {
    topic: "Infrastructure",
    title: "Treat onchain events like any other data pipeline",
    body: [
      "Reading the chain directly from the frontend works for a demo. In production you want an indexer, a database you can query and a reliable way to fan events out.",
      "Writing events and their outgoing messages in the same transaction, the outbox pattern, keeps downstream services consistent.",
    ],
  },
];
