import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { getPublishedProjects } from "@/lib/queries";

export const metadata = {
  title: "Work",
};

export default async function WorkPage() {
  const projects = await getPublishedProjects();
  const categories = Array.from(new Set(projects.map((project) => project.category)));

  return (
    <main className="pt-32 md:pt-40">
      <section className="mx-auto max-w-[1200px] px-5 pb-12 md:px-8">
        <p className="code-label mb-4">work</p>
        <h1 className="display-title text-4xl md:text-5xl">Projects</h1>
        <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-muted md:text-lg">
          Multi-tenant SaaS and ERP platforms, blockchain integrity layers, local AI, and the
          infrastructure underneath them.
        </p>
        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((category) => (
            <span key={category} className="chip">
              {category}
            </span>
          ))}
        </div>
      </section>
      <section className="mx-auto grid max-w-[1200px] gap-4 px-5 pb-24 md:grid-cols-2 md:px-8 lg:grid-cols-3">
        {projects.map((project, index) => (
          <Reveal key={project.id} delay={(index % 3) * 0.05}>
            <ProjectCard project={project} index={index} />
          </Reveal>
        ))}
      </section>
    </main>
  );
}
