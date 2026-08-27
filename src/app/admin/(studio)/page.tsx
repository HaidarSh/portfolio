import Link from "next/link";
import { prisma } from "@/lib/db";

export const metadata = { title: "Studio" };

export default async function AdminHome() {
  const [projects, messages, unread] = await Promise.all([
    prisma.project.count(),
    prisma.message.count(),
    prisma.message.count({ where: { read: false } }),
  ]);

  return (
    <main>
      <p className="eyebrow mb-3">Overview</p>
      <h1 className="font-display text-5xl">Studio</h1>
      <p className="mt-4 max-w-xl text-ivory-dim">
        This is the control room. When you have real projects, add them here — they appear on the public site immediately.
      </p>
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {[
          { label: "Projects", value: projects, href: "/admin/projects" as const },
          { label: "Messages", value: messages, href: "/admin/messages" as const },
          { label: "Unread", value: unread, href: "/admin/messages" as const },
        ].map((card) => (
          <Link key={card.label} href={card.href} className="rounded-[1.4rem] border border-line p-8 hover:border-gold">
            <p className="eyebrow">{card.label}</p>
            <p className="mt-4 font-display text-5xl">{card.value}</p>
          </Link>
        ))}
      </div>
      <Link
        href="/admin/projects/new"
        className="mt-10 inline-flex rounded-full bg-ivory px-6 py-3 text-sm tracking-[0.16em] text-void uppercase"
      >
        Add a project
      </Link>
    </main>
  );
}
