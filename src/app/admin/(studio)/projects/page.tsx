import Link from "next/link";
import { ProjectTable } from "@/components/admin/ProjectTable";
import { prisma } from "@/lib/db";
import { serializeProject } from "@/lib/queries";

export const metadata = { title: "Projects" };

export default async function AdminProjectsPage() {
  const projects = await prisma.project.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });

  return (
    <main>
      <div className="mb-10 flex items-end justify-between gap-4">
        <div>
          <p className="eyebrow mb-3">Library</p>
          <h1 className="font-display text-5xl">Projects</h1>
        </div>
        <Link
          href="/admin/projects/new"
          className="rounded-full bg-ivory px-5 py-3 text-xs tracking-[0.16em] text-void uppercase"
        >
          New project
        </Link>
      </div>
      {projects.length ? (
        <ProjectTable projects={projects.map(serializeProject)} />
      ) : (
        <p className="text-ivory-dim">No projects yet. Add the first one.</p>
      )}
    </main>
  );
}
