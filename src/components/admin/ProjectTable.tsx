"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { SerializedProject } from "@/lib/queries";

export function ProjectTable({ projects }: { projects: SerializedProject[] }) {
  const router = useRouter();

  async function remove(id: string) {
    if (!confirm("Delete this project from the public site?")) return;
    await fetch(`/api/admin/projects/${id}`, { method: "DELETE" });
    router.refresh();
  }

  return (
    <div className="overflow-hidden rounded-xl border border-line">
      {projects.map((project) => (
        <div key={project.id} className="flex flex-col gap-3 border-b border-line px-5 py-5 last:border-b-0 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-2xl">{project.title}</p>
            <p className="text-sm text-subtle">
              {project.year} · {project.category} · {project.published ? "Live" : "Draft"} · {project.featured ? "Featured" : "Archive"}
            </p>
          </div>
          <div className="flex gap-4 text-xs uppercase tracking-[0.16em]">
            <Link href={`/work/${project.slug}`} className="text-subtle hover:text-fg">
              View
            </Link>
            <Link href={`/admin/projects/${project.id}`} className="text-accent">
              Edit
            </Link>
            <button type="button" onClick={() => remove(project.id)} className="text-subtle hover:text-fg">
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
