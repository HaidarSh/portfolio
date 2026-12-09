import Link from "next/link";
import type { SerializedProject } from "@/lib/queries";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function FeaturedWork({ projects }: { projects: SerializedProject[] }) {
  return (
    <section className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-24">
      <SectionHeader
        label="selected work"
        title="Things I've built"
        action={
          <Link href="/work" className="link-fade shrink-0 font-mono text-xs text-muted">
            all projects →
          </Link>
        }
      />
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((project, index) => (
          <Reveal key={project.id} delay={(index % 2) * 0.06}>
            <ProjectCard project={project} index={index} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
