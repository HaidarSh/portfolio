import Link from "next/link";
import { ProjectCover } from "@/components/ui/ProjectCover";
import { Reveal } from "@/components/ui/Reveal";
import { getPublishedProjects } from "@/lib/queries";

export const metadata = {
  title: "Work",
};

export default async function WorkPage() {
  const projects = await getPublishedProjects();
  const categories = Array.from(new Set(projects.map((project) => project.category)));

  return (
    <main className="pt-32">
      <section className="mx-auto max-w-[1600px] px-5 pb-16 md:px-10">
        <p className="eyebrow mb-6">Archive</p>
        <h1 className="display-title text-[16vw] text-ivory md:text-[8vw]">Work</h1>
        <p className="mt-6 max-w-2xl text-lg text-ivory-dim">
          Selected systems, products, and infrastructure — from multi-tenant SaaS to local AI.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          {categories.map((category) => (
            <span
              key={category}
              className="rounded-full border border-line px-4 py-2 text-xs uppercase tracking-[0.18em] text-stone"
            >
              {category}
            </span>
          ))}
        </div>
      </section>
      <section className="mx-auto grid max-w-[1600px] gap-10 px-5 pb-28 md:grid-cols-2 md:px-10">
        {projects.map((project, index) => (
          <Reveal key={project.id} delay={(index % 2) * 0.08} className={index % 2 === 1 ? "md:mt-16" : ""}>
            <Link href={`/work/${project.slug}`} className="group block">
              <div className="relative aspect-4/3 overflow-hidden rounded-[1.6rem]">
                <ProjectCover
                  title={project.title}
                  accent={project.coverAccent}
                  image={project.coverImage}
                  className="cover-zoom h-full w-full"
                />
                <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-void/70 via-transparent to-transparent p-5 opacity-0 transition duration-500 group-hover:opacity-100">
                  <span className="eyebrow text-ivory">Open case</span>
                  <span className="eyebrow text-gold">{project.year}</span>
                </div>
              </div>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-3xl transition-colors group-hover:text-gold">{project.title}</h2>
                  <p className="mt-2 text-ivory-dim">{project.subtitle}</p>
                </div>
                <p className="eyebrow shrink-0">{project.year}</p>
              </div>
            </Link>
          </Reveal>
        ))}
      </section>
    </main>
  );
}
