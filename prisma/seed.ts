import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const profile = {
  name: "Haidar Shokor",
  firstName: "Haidar",
  lastName: "Shokor",
  role: "Software Engineer · Full Stack Developer",
  tagline: "Backend engineering, AI integration, and production-ready software.",
  bio: "Software Engineer with experience developing scalable full-stack applications using Laravel, Next.js, JavaScript, PostgreSQL, and Docker. Passionate about backend engineering, AI integration, and building secure, production-ready software solutions.",
  longBio:
    "I design and ship full-stack systems with Laravel and Next.js — secure REST APIs, PostgreSQL architectures, and Dockerized deployments that hold up in production.\n\nRecent work includes a multi-tenant SaaS platform, an offline AI task manager running a local LLM, e-commerce, on-chain charity infrastructure, and a Linux Active Directory environment.",
  email: "haidarshokor2@gmail.com",
  phone: "",
  location: "Lebanon",
  availability: "Open for select collaborations",
  github: "https://github.com/HaidarSh",
  linkedin: "https://www.linkedin.com/in/haidarkhalilshokor",
  twitter: "",
  website: "",
  resumeUrl: "",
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

  const existingProjects = await prisma.project.count();
  if (existingProjects > 0) {
    console.log("Database already has projects. Skipping content seed (admin + profile updated only).");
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
      { name: "LocalAI", group: "AI", sortOrder: 1 },
      { name: "llama.cpp", group: "AI", sortOrder: 2 },
      { name: "TinyLlama", group: "AI", sortOrder: 3 },
      { name: "Prompt engineering", group: "AI", sortOrder: 4 },
      { name: "Docker", group: "DevOps", sortOrder: 1 },
      { name: "Git & GitHub", group: "DevOps", sortOrder: 2 },
      { name: "CI/CD", group: "DevOps", sortOrder: 3 },
      { name: "Linux", group: "DevOps", sortOrder: 4 },
      { name: "Postman", group: "DevOps", sortOrder: 5 },
      { name: "REST APIs", group: "Concepts", sortOrder: 1 },
      { name: "System architecture", group: "Concepts", sortOrder: 2 },
      { name: "Authentication & RBAC", group: "Concepts", sortOrder: 3 },
      { name: "Multi-tenant architecture", group: "Concepts", sortOrder: 4 },
      { name: "Arabic — Native", group: "Spoken", sortOrder: 1 },
      { name: "English — Professional", group: "Spoken", sortOrder: 2 },
    ],
  });

  await prisma.experience.deleteMany();
  await prisma.experience.createMany({
    data: [
      {
        company: "Brain Solution",
        role: "Full Stack Developer",
        period: "March 2025 — Present",
        location: "Lebanon",
        description:
          "Develop and maintain production web applications with Laravel and Next.js. Design secure REST APIs, optimize PostgreSQL schemas for business systems, and containerize apps with Docker for development and deployment.",
        sortOrder: 1,
      },
    ],
  });

  await prisma.service.deleteMany();
  await prisma.service.createMany({
    data: [
      {
        indexLabel: "01",
        title: "Full-stack products",
        description:
          "Laravel and Next.js applications with the APIs, schemas, and Docker setup required to ship and keep shipping.",
        sortOrder: 1,
      },
      {
        indexLabel: "02",
        title: "Backend & platforms",
        description:
          "Secure REST APIs, RBAC, multi-tenant architecture, and PostgreSQL designed for real organizations.",
        sortOrder: 2,
      },
      {
        indexLabel: "03",
        title: "AI integration",
        description:
          "Local LLM systems — planning, summarization, chat, and code generation — without sending data to the cloud.",
        sortOrder: 3,
      },
      {
        indexLabel: "04",
        title: "Infrastructure",
        description:
          "Linux, Docker, CI/CD, and identity environments — including Samba Active Directory, LDAP, and Kerberos.",
        sortOrder: 4,
      },
    ],
  });

  await prisma.testimonial.deleteMany();

  await prisma.project.deleteMany();
  await prisma.project.createMany({
    data: [
      {
        slug: "binbot",
        title: "BinBot",
        subtitle: "A production-ready multi-tenant SaaS platform for multiple organizations.",
        year: "2026",
        role: "Full Stack Developer",
        client: "Brain Solution",
        category: "SaaS",
        summary:
          "Multi-tenant SaaS with RBAC, subscriptions, scheduling, reporting, and analytics — built to run as a real product, not a demo.",
        description:
          "BinBot is a multi-tenant platform that serves multiple organizations from one codebase. Tenants get isolated operations; operators get subscriptions, schedules, reports, and analytics in one system.\n\nThe stack is Laravel, Next.js, JavaScript, PostgreSQL, Docker, and CI/CD — with REST APIs designed to stay coherent as the product grows.",
        challenge:
          "Supporting many organizations without collapsing into a tangle of permissions, billing, and one-off schemas.",
        solution:
          "Tenant-aware architecture, RBAC, subscription management, and a PostgreSQL model sized for scheduling, reporting, and analytics. Deployment is automated with Docker and CI/CD.",
        outcome:
          "A production SaaS surface: multiple organizations, role-based access, and operational tooling in one platform.",
        liveUrl: "",
        repoUrl: "",
        coverImage: "",
        coverAccent: "#c9a36a",
        gallery: "[]",
        tags: JSON.stringify(["Laravel", "Next.js", "PostgreSQL", "Docker", "CI/CD"]),
        featured: true,
        published: true,
        sortOrder: 1,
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
          "Task management with on-device inference — planning, summarization, chat, and code generation with no cloud dependency.",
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
        coverAccent: "#7a8ca3",
        gallery: "[]",
        tags: JSON.stringify(["Next.js", "Docker", "LocalAI", "llama.cpp", "TinyLlama"]),
        featured: true,
        published: true,
        sortOrder: 2,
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
        coverAccent: "#b8734a",
        gallery: "[]",
        tags: JSON.stringify(["Next.js", "Laravel", "PostgreSQL", "REST APIs"]),
        featured: true,
        published: true,
        sortOrder: 3,
      },
      {
        slug: "empowering-charity",
        title: "Empowering Charity",
        subtitle: "A decentralized platform for campaigns and transparent on-chain donations.",
        year: "2024",
        role: "Full-stack & smart contracts",
        client: "Open project",
        category: "Web3",
        summary:
          "Solidity campaigns with targets, deadlines, and status — donated in public on Ethereum, surfaced in React.",
        description:
          "Empowering Charity lets people create campaigns and donate on-chain. Smart contracts track donations, targets, deadlines, and campaign status.\n\nThe React client talks to Ethereum through Ethers.js and Thirdweb, with contracts developed and tested in Foundry.",
        challenge:
          "Donations needed to be verifiable, not just promised — including campaign goals and time bounds.",
        solution:
          "Solidity contracts for campaign lifecycle, wired to a React frontend with Ethers.js and Thirdweb.",
        outcome:
          "A public charity surface where giving is an on-chain event, not a private spreadsheet.",
        liveUrl: "https://haidarsh.github.io/Empowering_Charity/",
        repoUrl: "https://github.com/HaidarSh/Empowering_Charity",
        coverImage: "",
        coverAccent: "#6e8b73",
        gallery: "[]",
        tags: JSON.stringify(["React", "Solidity", "Ethereum", "Ethers.js", "Foundry"]),
        featured: false,
        published: true,
        sortOrder: 4,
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
        coverAccent: "#8a6d42",
        gallery: "[]",
        tags: JSON.stringify(["PHP", "MySQL", "Laravel Eloquent", "JavaScript"]),
        featured: false,
        published: true,
        sortOrder: 5,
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
        coverAccent: "#9a9388",
        gallery: "[]",
        tags: JSON.stringify(["Ubuntu Server", "Samba", "LDAP", "Kerberos", "Active Directory"]),
        featured: false,
        published: true,
        sortOrder: 6,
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
