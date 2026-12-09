import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const profile = {
  name: "Haidar Shokor",
  firstName: "Haidar",
  lastName: "Shokor",
  role: "Software Engineer · Full Stack Developer",
  tagline: "Multi-tenant SaaS, ERP systems, and blockchain-backed integrity, built to run in production.",
  bio: "Software Engineer building production multi-tenant SaaS and ERP platforms with Laravel, Next.js, PostgreSQL, and Docker. Passionate about backend engineering, blockchain, and secure, production-ready software.",
  longBio:
    "I design and ship full-stack systems: tenant-isolated Laravel backends, Next.js interfaces in English and Arabic with full RTL support, PostgreSQL and Redis data layers, and Dockerized CI/CD pipelines.\n\nMy Master's in Management Information Systems focused on blockchain-based invoice integrity for ERP systems. I built it into a production ERP, sealing posted invoices off-chain and anchoring their Merkle roots on Ethereum so auditors, tax authorities, and financiers can verify them independently.",
  email: "haidarshokor2@gmail.com",
  phone: "+961 76 709 906",
  location: "Lebanon",
  availability: "Available for freelance & full-time roles",
  github: "https://github.com/HaidarSh",
  linkedin: "https://www.linkedin.com/in/haidarkhalilshokor",
  twitter: "",
  website: "",
  resumeUrl: "/HaidarShokor_CV.pdf",
  yearsExperience: 2,
};

async function main() {
  const email = process.env.ADMIN_EMAIL ?? "admin@local";
  const password = process.env.ADMIN_PASSWORD ?? "Atelier2026!";
  const passwordHash = await bcrypt.hash(password, 12);

  await prisma.admin.upsert({
    where: { email },
    update: { passwordHash },
    create: { email, passwordHash },
  });

  await prisma.profile.upsert({
    where: { id: "main" },
    update: profile,
    create: { id: "main", ...profile, photoUrl: "" },
  });

  // Content is only written to an empty database, so edits made in /admin are never overwritten.
  // To replace all content with this file, run: SEED_RESET=1 npm run db:seed
  const reset = process.env.SEED_RESET === "1";
  const existingProjects = await prisma.project.count();
  if (existingProjects > 0 && !reset) {
    console.log("Database already has projects. Skipping content seed (admin + profile updated only).");
    console.log("To replace content with the seed, run: SEED_RESET=1 npm run db:seed");
    console.log(`Admin login: ${email}`);
    return;
  }

  await prisma.skill.deleteMany();
  await prisma.skill.createMany({
    data: [
      { name: "PHP", group: "Programming", sortOrder: 1 },
      { name: "JavaScript", group: "Programming", sortOrder: 2 },
      { name: "Java", group: "Programming", sortOrder: 3 },
      { name: "C", group: "Programming", sortOrder: 4 },
      { name: "Solidity", group: "Programming", sortOrder: 5 },
      { name: "SQL", group: "Programming", sortOrder: 6 },
      { name: "Laravel", group: "Frameworks", sortOrder: 1 },
      { name: "Next.js", group: "Frameworks", sortOrder: 2 },
      { name: "React", group: "Frameworks", sortOrder: 3 },
      { name: "Tailwind CSS", group: "Frameworks", sortOrder: 4 },
      { name: "PostgreSQL", group: "Databases", sortOrder: 1 },
      { name: "MySQL", group: "Databases", sortOrder: 2 },
      { name: "Redis", group: "Databases", sortOrder: 3 },
      { name: "Ethereum", group: "Blockchain", sortOrder: 1 },
      { name: "Solidity", group: "Blockchain", sortOrder: 2 },
      { name: "Foundry", group: "Blockchain", sortOrder: 3 },
      { name: "Ethers.js", group: "Blockchain", sortOrder: 4 },
      { name: "EIP-712", group: "Blockchain", sortOrder: 5 },
      { name: "Safe{Wallet}", group: "Blockchain", sortOrder: 6 },
      { name: "LocalAI", group: "AI", sortOrder: 1 },
      { name: "llama.cpp", group: "AI", sortOrder: 2 },
      { name: "TinyLlama", group: "AI", sortOrder: 3 },
      { name: "Prompt engineering", group: "AI", sortOrder: 4 },
      { name: "Docker", group: "DevOps", sortOrder: 1 },
      { name: "Git & GitHub", group: "DevOps", sortOrder: 2 },
      { name: "GitHub Actions", group: "DevOps", sortOrder: 3 },
      { name: "CI/CD", group: "DevOps", sortOrder: 4 },
      { name: "Linux", group: "DevOps", sortOrder: 5 },
      { name: "Postman", group: "DevOps", sortOrder: 6 },
      { name: "REST APIs", group: "Concepts", sortOrder: 1 },
      { name: "System architecture", group: "Concepts", sortOrder: 2 },
      { name: "Authentication & RBAC", group: "Concepts", sortOrder: 3 },
      { name: "Multi-tenancy", group: "Concepts", sortOrder: 4 },
      { name: "Merkle trees", group: "Concepts", sortOrder: 5 },
      { name: "Arabic — Native", group: "Spoken", sortOrder: 1 },
      { name: "English — Professional", group: "Spoken", sortOrder: 2 },
    ],
  });

  await prisma.experience.deleteMany();
  await prisma.experience.createMany({
    data: [
      {
        company: "Freelance · Remote",
        role: "Full Stack Developer",
        period: "Jul 2026 — Present",
        location: "Remote",
        description:
          "Building MEA Solutions, a multi-tenant ERP (Inventory, CRM, Accounting, POS) serving 50+ isolated tenant environments. Standardized backend patterns across 150+ core API endpoints, enforced tenant isolation with stancl/tenancy, designed bilingual English/Arabic interfaces with full RTL support, and containerized services with Docker and automated CI/CD.",
        sortOrder: 1,
      },
      {
        company: "Brain Solutions · Hybrid",
        role: "Full Stack Developer",
        period: "Mar 2025 — Apr 2026",
        location: "Lebanon",
        description:
          "Architected BinBotHub, a modular business management SaaS with per-tenant module activation. Secured the platform with tenant isolation, RBAC, Sanctum authentication, and audit logging; delivered appointment scheduling with Redis-cached slot checks; built React dashboards with Arabic/English localization; and cut deployment time to under 7 minutes with Docker-based GitHub Actions pipelines.",
        sortOrder: 2,
      },
    ],
  });

  await prisma.service.deleteMany();
  await prisma.service.createMany({
    data: [
      {
        indexLabel: "01",
        title: "SaaS & ERP platforms",
        description:
          "Multi-tenant Laravel and Next.js products: inventory, CRM, accounting, POS, and scheduling, with isolated tenants and per-tenant modules.",
        sortOrder: 1,
      },
      {
        indexLabel: "02",
        title: "Backend & security",
        description:
          "Consistent REST APIs, RBAC, Sanctum authentication, audit logging, PostgreSQL and Redis, shipped through Docker and CI/CD.",
        sortOrder: 2,
      },
      {
        indexLabel: "03",
        title: "Blockchain integrity",
        description:
          "Solidity smart contracts, EIP-712 signatures, and Safe{Wallet} multi-sig approvals that make business records independently verifiable.",
        sortOrder: 3,
      },
      {
        indexLabel: "04",
        title: "AI integration",
        description:
          "Local LLM systems for planning, summarization, chat, and code generation, without sending data to the cloud.",
        sortOrder: 4,
      },
    ],
  });

  await prisma.testimonial.deleteMany();

  await prisma.project.deleteMany();
  await prisma.project.createMany({
    data: [
      {
        slug: "blockchain-invoice-integrity",
        title: "Blockchain Invoice Integrity",
        subtitle: "A blockchain integrity layer that makes ERP invoices independently verifiable.",
        year: "2025 — 2026",
        role: "Researcher & Full Stack Developer",
        client: "Master's thesis · Lebanese University",
        category: "Blockchain",
        summary:
          "Posted invoices are sealed off-chain and anchored on Ethereum as salted Merkle roots, approved by both parties from their own wallets, and verifiable by auditors without the ERP.",
        description:
          "My Master's thesis, Blockchain-Based Multi-Party Invoice Verification Framework for ERP Systems, built into the MEA Solutions ERP.\n\nEach posted invoice is sealed off-chain, and only a salted SHA-256 Merkle root is registered in an Ethereum smart contract. Supplier and buyer approve in order from their own wallets, using EIP-712 typed signatures or Safe{Wallet} multi-signature approvals for companies with several signers.",
        challenge:
          "An invoice stored in one company's ERP is only as trustworthy as that company's database. Auditors, tax authorities, and financiers had no way to check that an invoice was unchanged and agreed by both parties, and putting full invoices on a public chain would expose business data.",
        solution:
          "Seal invoices off-chain and register only a salted SHA-256 Merkle root on Ethereum (Sepolia). Supplier and buyer approvals are ordered and signed from their own wallets, including Safe{Wallet} multi-sig. Salted leaves allow selective disclosure: individual fields can be proven without revealing the rest.",
        outcome:
          "Third parties can attest invoices and verify selectively disclosed fields directly against the blockchain, independently of the ERP that issued them.",
        liveUrl: "",
        repoUrl: "",
        coverImage: "",
        coverAccent: "#4f8cff",
        gallery: "[]",
        tags: JSON.stringify(["Solidity", "Foundry", "EIP-712", "Safe{Wallet}", "Laravel", "Next.js"]),
        featured: true,
        published: true,
        sortOrder: 1,
      },
      {
        slug: "mea-solutions",
        title: "MEA Solutions",
        subtitle: "A multi-tenant ERP platform serving 50+ isolated tenant environments.",
        year: "2026",
        role: "Full Stack Developer",
        client: "Freelance",
        category: "ERP",
        summary:
          "Inventory, CRM, Accounting, and POS in one multi-tenant ERP, with strict tenant isolation, 150+ standardized API endpoints, and a bilingual English/Arabic interface.",
        description:
          "MEA Solutions is a multi-tenant ERP covering Inventory, CRM, Accounting, and POS, serving 50+ isolated tenant environments.\n\nThe stack is Next.js, Laravel, PostgreSQL, Redis, and Docker, with tenant isolation enforced through stancl/tenancy and an interface built for both English and Arabic.",
        challenge:
          "Many businesses on one platform, each needing its own data boundary, across four large ERP modules and two languages with opposite reading directions.",
        solution:
          "Tenant isolation enforced across backend services with stancl/tenancy, shared backend patterns standardized across 150+ core API endpoints, bilingual interfaces with full right-to-left layout support, and containerized services deployed through automated CI/CD.",
        outcome:
          "A maintainable ERP that onboards new tenants into isolated environments and ships consistent, repeatable deployments.",
        liveUrl: "",
        repoUrl: "",
        coverImage: "",
        coverAccent: "#2dd4bf",
        gallery: "[]",
        tags: JSON.stringify(["Next.js", "Laravel", "PostgreSQL", "Redis", "Docker"]),
        featured: true,
        published: true,
        sortOrder: 2,
      },
      {
        slug: "binbothub",
        title: "BinBotHub",
        subtitle: "A modular business management SaaS with per-tenant features.",
        year: "2025 — 2026",
        role: "Full Stack Developer",
        client: "Brain Solutions",
        category: "SaaS",
        summary:
          "A modular SaaS engine with dynamic module activation, tenant isolation, RBAC, appointment scheduling, and bilingual React dashboards.",
        description:
          "BinBotHub is a modular business management SaaS: each tenant activates only the modules it needs, from one platform.\n\nThe stack is Next.js, Laravel, PostgreSQL, Redis, and Docker, with React dashboards built on React Query, MUI, and Recharts in Arabic and English with full RTL support.",
        challenge:
          "Different businesses needed different feature sets without forking the product, while sharing infrastructure securely and keeping busy scheduling endpoints fast.",
        solution:
          "A modular engine with dynamic per-tenant module activation, secured with tenant isolation, RBAC, Sanctum authentication, and audit logging. Appointment scheduling and front-desk tracking use time-slot booking and specialist availability, with Redis caching real-time slot checks to reduce database load.",
        outcome:
          "One SaaS that adapts per tenant, with Docker-based GitHub Actions pipelines bringing deployment time under 7 minutes.",
        liveUrl: "",
        repoUrl: "",
        coverImage: "",
        coverAccent: "#a78bfa",
        gallery: "[]",
        tags: JSON.stringify(["Laravel", "Next.js", "PostgreSQL", "Redis", "Docker"]),
        featured: true,
        published: true,
        sortOrder: 3,
      },
      {
        slug: "offline-ai-task-manager",
        title: "Offline AI Task Manager",
        subtitle: "A fully offline task system powered by a local LLM.",
        year: "2025",
        role: "Full Stack & AI Engineer",
        client: "Personal",
        category: "AI",
        summary:
          "Task management with on-device inference: planning, summarization, chat, and code generation with no cloud dependency.",
        description:
          "An AI-powered task manager that never leaves the machine. Next.js and React on the surface; LocalAI, llama.cpp, and TinyLlama underneath, wrapped in Docker.\n\nThe API is OpenAI-compatible, so the product can speak a familiar protocol while the inference engine stays local.",
        challenge:
          "Most AI products assume the network. This one had to plan, summarize, and chat with the model running beside the app.",
        solution:
          "A layered architecture: frontend, backend, and inference engine. LocalAI exposes an OpenAI-compatible REST API; Docker keeps the stack portable.",
        outcome:
          "Offline planning, summarization, chat, and code generation through a local TinyLlama pipeline.",
        liveUrl: "",
        repoUrl: "",
        coverImage: "",
        coverAccent: "#f59e0b",
        gallery: "[]",
        tags: JSON.stringify(["Next.js", "Docker", "LocalAI", "llama.cpp", "TinyLlama"]),
        featured: true,
        published: true,
        sortOrder: 4,
      },
      {
        slug: "empowering-charity",
        title: "Empowering Charity",
        subtitle: "A decentralized platform for campaigns and transparent on-chain donations.",
        year: "2023 — 2024",
        role: "Full-stack & smart contracts",
        client: "Bachelor's project · Lebanese University",
        category: "Blockchain",
        summary:
          "Solidity campaigns with targets, deadlines, and status, donated in public on Ethereum and surfaced in React.",
        description:
          "My Bachelor's graduation project, Empowering Charity: Building a Decentralized Web3 Application with Blockchain Technology. People create campaigns and donate on-chain; smart contracts track donations, targets, deadlines, and campaign status.\n\nThe React client talks to Ethereum through Ethers.js and Thirdweb, with contracts developed and tested in Foundry.",
        challenge:
          "Donations needed to be verifiable, not just promised, including campaign goals and time bounds.",
        solution:
          "Solidity contracts for campaign lifecycle, wired to a React frontend with Ethers.js and Thirdweb.",
        outcome:
          "A public charity surface where giving is an on-chain event, not a private spreadsheet.",
        liveUrl: "https://haidarsh.github.io/Empowering_Charity/",
        repoUrl: "https://github.com/HaidarSh/Empowering_Charity",
        coverImage: "",
        coverAccent: "#4ade80",
        gallery: "[]",
        tags: JSON.stringify(["React", "Solidity", "Ethereum", "Ethers.js", "Foundry"]),
        featured: false,
        published: true,
        sortOrder: 5,
      },
      {
        slug: "hope-stitch",
        title: "Hope Stitch",
        subtitle: "A full-stack e-commerce platform with a secure admin for catalog and payments.",
        year: "2025",
        role: "Full Stack Developer",
        client: "Commerce",
        category: "Product",
        summary:
          "Next.js storefront and Laravel API — product browsing, details, payment QR, contact, and an admin for catalog and QR management.",
        description:
          "Hope Stitch is an e-commerce system split cleanly between a Next.js frontend and a Laravel REST API on PostgreSQL.\n\nShoppers get catalog, product detail, payment QR, and contact. Operators get a secure dashboard for products, images, and payment QR codes.",
        challenge:
          "A store that needed both a public buying path and a locked-down way to manage products and payment details.",
        solution:
          "Laravel APIs for catalog and admin operations, Next.js for the storefront, PostgreSQL for durable product and media data.",
        outcome:
          "A complete commerce loop: browse, inspect, pay via QR, and administer the catalog without mixing those worlds.",
        liveUrl: "",
        repoUrl: "",
        coverImage: "",
        coverAccent: "#f472b6",
        gallery: "[]",
        tags: JSON.stringify(["Next.js", "Laravel", "PostgreSQL", "REST APIs"]),
        featured: false,
        published: true,
        sortOrder: 6,
      },
      {
        slug: "gym-management-system",
        title: "Gym Management System",
        subtitle: "Role-based operations for owners, trainers, and customers.",
        year: "2025",
        role: "Full Stack Developer",
        client: "Operations",
        category: "Product",
        summary:
          "Subscriptions, scheduling, attendance, merchandise reservations, and feedback on PHP, MySQL, and Laravel Eloquent.",
        description:
          "A gym system with distinct roles for owners, trainers, and customers. Day-to-day work — memberships, sessions, attendance, shop holds, and feedback — lives in one application.\n\nData models are MySQL, expressed through Laravel Eloquent.",
        challenge:
          "A physical business with three kinds of users and a pile of processes that usually live in notebooks.",
        solution:
          "RBAC across owner, trainer, and customer flows, with Eloquent models for subscriptions, schedules, attendance, merchandise, and feedback.",
        outcome:
          "One system for the front desk, the floor, and the member — instead of three disconnected tools.",
        liveUrl: "",
        repoUrl: "",
        coverImage: "",
        coverAccent: "#fb923c",
        gallery: "[]",
        tags: JSON.stringify(["PHP", "MySQL", "Laravel Eloquent", "JavaScript"]),
        featured: false,
        published: true,
        sortOrder: 7,
      },
      {
        slug: "enterprise-active-directory",
        title: "Enterprise Active Directory",
        subtitle: "A Linux domain controller with centralized identity for Windows clients.",
        year: "2025",
        role: "Infrastructure engineer",
        client: "Enterprise lab",
        category: "Infrastructure",
        summary:
          "Samba Active Directory on Ubuntu Server — LDAP, Kerberos, DNS, and Windows client join for centralized authentication.",
        description:
          "An enterprise-style identity environment built on Ubuntu Server and Samba as a domain controller.\n\nLDAP, Kerberos, and DNS are configured for centralized auth, with Windows clients joined into the domain.",
        challenge:
          "Windows machines needed a real directory — without assuming a Windows Server license in the middle.",
        solution:
          "Samba AD DC on Ubuntu, with LDAP, Kerberos, DNS, and client integration into the authentication environment.",
        outcome:
          "A working Linux-based Active Directory that Windows clients can join and trust.",
        liveUrl: "",
        repoUrl: "",
        coverImage: "",
        coverAccent: "#94a3b8",
        gallery: "[]",
        tags: JSON.stringify(["Ubuntu Server", "Samba", "LDAP", "Kerberos", "Active Directory"]),
        featured: false,
        published: true,
        sortOrder: 8,
      },
    ],
  });

  console.log("Atelier seed complete.");
  console.log(`Admin login: ${email}`);
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
