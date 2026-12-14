import Link from "next/link";
import type { SerializedProject } from "@/lib/queries";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  index,
  className,
}: {
  project: SerializedProject;
  index?: number;
  className?: string;
}) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className={cn("card card-hover group flex h-full flex-col p-6", className)}
    >
      <div className="flex items-center justify-between font-mono text-[0.6875rem] text-subtle">
        <span className="flex items-center gap-2">
          {index !== undefined ? (
            <span className="text-accent">{String(index + 1).padStart(2, "0")}</span>
          ) : null}
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: project.coverAccent }}
            aria-hidden
          />
          {project.category}
        </span>
        <span>{project.year}</span>
      </div>
      <h3 className="mt-5 text-lg font-semibold tracking-tight text-heading transition-colors group-hover:text-accent">
        {project.title}
      </h3>
      <p className="mt-2 mb-6 text-sm leading-relaxed text-muted">{project.summary}</p>
      <div className="mt-auto flex items-end justify-between gap-4">
        <div className="flex flex-wrap gap-1.5">
          {project.tags.slice(0, 4).map((tag) => (
            <span key={tag} className="chip">
              {tag}
            </span>
          ))}
        </div>
        <span className="shrink-0 font-mono text-xs text-subtle transition-colors group-hover:text-accent">
          →
        </span>
      </div>
    </Link>
  );
}
