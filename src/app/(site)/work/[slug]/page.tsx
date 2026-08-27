import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectCover } from "@/components/ui/ProjectCover";
import { getProjectBySlug, getPublishedProjects } from "@/lib/queries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Work" };
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [project, projects] = await Promise.all([getProjectBySlug(slug), getPublishedProjects()]);
  if (!project) notFound();

  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <main className="pt-28">
      <header className="mx-auto max-w-[1600px] px-5 md:px-10">
        <p className="eyebrow mb-6">
          {project.year} / {project.category} / {project.role}
        </p>
        <h1 className="display-title max-w-5xl text-[14vw] text-ivory md:text-[7vw]">{project.title}</h1>
        <p className="mt-8 max-w-3xl text-xl text-ivory-dim md:text-2xl">{project.subtitle}</p>
      </header>

      <div className="mx-auto mt-12 max-w-[1600px] px-5 md:px-10">
        <div className="relative aspect-16/8 overflow-hidden rounded-[1.8rem]">
          <ProjectCover
            title={project.title}
            accent={project.coverAccent}
            image={project.coverImage}
            className="h-full w-full"
          />
        </div>
      </div>

      <section className="mx-auto grid max-w-[1600px] gap-10 px-5 py-16 md:grid-cols-12 md:px-10">
        <dl className="grid gap-6 text-sm md:col-span-4">
          <div>
            <dt className="eyebrow">Client</dt>
            <dd className="mt-2">{project.client || "Confidential"}</dd>
          </div>
          <div>
            <dt className="eyebrow">Role</dt>
            <dd className="mt-2">{project.role}</dd>
          </div>
          <div>
            <dt className="eyebrow">Stack</dt>
            <dd className="mt-2 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-line px-3 py-1 text-xs text-stone">
                  {tag}
                </span>
              ))}
            </dd>
          </div>
          <div className="flex gap-4">
            {project.liveUrl ? (
              <a href={project.liveUrl} className="link-fade" target="_blank" rel="noreferrer">
                Live
              </a>
            ) : null}
            {project.repoUrl ? (
              <a href={project.repoUrl} className="link-fade" target="_blank" rel="noreferrer">
                Code
              </a>
            ) : null}
          </div>
        </dl>
        <div className="md:col-span-8">
          <p className="text-xl leading-relaxed text-ivory-dim whitespace-pre-line">{project.summary}</p>
          <p className="mt-8 whitespace-pre-line leading-relaxed text-ivory-dim">{project.description}</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1600px] gap-8 px-5 pb-20 md:grid-cols-3 md:px-10">
        {[
          ["Challenge", project.challenge],
          ["Approach", project.solution],
          ["Outcome", project.outcome],
        ].map(([label, body]) =>
          body ? (
            <article key={label} className="rounded-[1.4rem] border border-line p-8">
              <p className="eyebrow mb-4">{label}</p>
              <p className="text-ivory-dim whitespace-pre-line">{body}</p>
            </article>
          ) : null,
        )}
      </section>

      {project.gallery.length ? (
        <section className="mx-auto grid max-w-[1600px] gap-6 px-5 pb-20 md:grid-cols-2 md:px-10">
          {project.gallery.map((src) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={src} src={src} alt="" className="w-full rounded-[1.4rem] object-cover" />
          ))}
        </section>
      ) : null}

      {next && next.slug !== project.slug ? (
        <section className="border-t border-line">
          <Link
            href={`/work/${next.slug}`}
            className="group mx-auto flex max-w-[1600px] items-center justify-between px-5 py-16 transition-colors md:px-10 hover:bg-elevated/30"
          >
            <div>
              <p className="eyebrow mb-3">Next project</p>
              <p className="font-display text-4xl transition-colors md:text-6xl group-hover:text-gold">{next.title}</p>
            </div>
            <span className="eyebrow text-gold">Open →</span>
          </Link>
        </section>
      ) : null}
    </main>
  );
}
