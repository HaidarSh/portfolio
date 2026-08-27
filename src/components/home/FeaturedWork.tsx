import Link from "next/link";
import type { SerializedProject } from "@/lib/queries";
import { ProjectCover } from "@/components/ui/ProjectCover";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";

export function FeaturedWork({ projects }: { projects: SerializedProject[] }) {
  return (
    <section className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-32">
      <SectionHeader
        index="02"
        title="Selected work"
        action={
          <Link href="/work" className="eyebrow link-fade">
            View archive
          </Link>
        }
      />
      <div className="flex flex-col gap-16 md:gap-28">
        {projects.map((project, index) => (
          <Reveal key={project.id} delay={index * 0.05}>
            <Link
              href={`/work/${project.slug}`}
              className={cn(
                "group grid items-center gap-8 lg:grid-cols-12",
                index % 2 === 1 && "lg:[&>.cover]:order-2",
              )}
            >
              <div className="cover relative overflow-hidden rounded-[1.8rem] lg:col-span-7">
                <div className="relative aspect-16/10">
                  <ProjectCover
                    title={project.title}
                    accent={project.coverAccent}
                    image={project.coverImage}
                    className="cover-zoom h-full w-full"
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/40 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
              </div>
              <div className="flex flex-col justify-between lg:col-span-5 lg:py-6">
                <div>
                  <p className="eyebrow mb-4 text-gold">
                    {String(index + 1).padStart(2, "0")} / {project.year} / {project.category}
                  </p>
                  <h3 className="font-display text-4xl tracking-tight transition-colors duration-300 group-hover:text-gold md:text-6xl">
                    {project.title}
                  </h3>
                  <p className="mt-4 max-w-md text-lg text-ivory-dim">{project.subtitle}</p>
                </div>
                <div className="mt-8 flex items-end justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span key={tag} className="rounded-full border border-line px-3 py-1 text-xs text-stone">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="eyebrow shrink-0 text-ivory transition group-hover:text-gold">
                    View case →
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
