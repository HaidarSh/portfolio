import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectCover } from "@/components/ui/ProjectCover";
import { getProjectBySlug, getPublishedProjects } from "@/lib/queries";
import { assetUrl } from "@/lib/site";

export async function generateStaticParams() {
  const projects = await getPublishedProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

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

  const sections = [
    ["challenge", project.challenge],
    ["approach", project.solution],
    ["outcome", project.outcome],
  ].filter((entry): entry is [string, string] => Boolean(entry[1]));

  return (
    <main className="pt-28 md:pt-36">
      <header className="mx-auto max-w-[1200px] px-5 md:px-8">
        <Link href="/work" className="link-fade font-mono text-xs text-subtle">
          ← all projects
        </Link>
        <p className="mt-8 font-mono text-xs text-subtle">
          <span className="text-accent">{project.category}</span> · {project.year} · {project.role}
        </p>
        <h1 className="display-title mt-3 max-w-[22ch] text-4xl md:text-6xl">{project.title}</h1>
        <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-muted md:text-xl">
          {project.subtitle}
        </p>
      </header>

      <div className="mx-auto mt-10 max-w-[1200px] px-5 md:px-8">
        <div className="relative aspect-16/7 overflow-hidden rounded-xl border border-line">
          <ProjectCover
            title={project.title}
            accent={project.coverAccent}
            image={project.coverImage}
            className="h-full w-full"
          />
        </div>
      </div>

      <section className="mx-auto grid max-w-[1200px] gap-10 px-5 py-14 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="text-lg leading-relaxed text-fg">{project.summary}</p>
          <p className="mt-6 whitespace-pre-line leading-relaxed text-muted">{project.description}</p>
        </div>
        <aside className="lg:col-span-4">
          <dl className="card divide-y divide-line text-sm">
            <div className="p-5">
              <dt className="eyebrow">Context</dt>
              <dd className="mt-2 text-fg">{project.client || "Confidential"}</dd>
            </div>
            <div className="p-5">
              <dt className="eyebrow">Role</dt>
              <dd className="mt-2 text-fg">{project.role}</dd>
            </div>
            <div className="p-5">
              <dt className="eyebrow">Stack</dt>
              <dd className="mt-3 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </dd>
            </div>
            {project.liveUrl || project.repoUrl ? (
              <div className="flex flex-wrap gap-2 p-5">
                {project.liveUrl ? (
                  <a href={project.liveUrl} className="btn-solid" target="_blank" rel="noreferrer">
                    Live demo ↗
                  </a>
                ) : null}
                {project.repoUrl ? (
                  <a href={project.repoUrl} className="btn-ghost" target="_blank" rel="noreferrer">
                    Source ↗
                  </a>
                ) : null}
              </div>
            ) : null}
          </dl>
        </aside>
      </section>

      {sections.length ? (
        <section className="mx-auto grid max-w-[1200px] gap-4 px-5 pb-16 md:grid-cols-3 md:px-8">
          {sections.map(([label, body], i) => (
            <article key={label} className="card p-6">
              <p className="font-mono text-xs text-subtle">
                <span className="text-accent">{String(i + 1).padStart(2, "0")}</span> {label}
              </p>
              <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-muted">{body}</p>
            </article>
          ))}
        </section>
      ) : null}

      {project.gallery.length ? (
        <section className="mx-auto grid max-w-[1200px] gap-4 px-5 pb-16 md:grid-cols-2 md:px-8">
          {project.gallery.map((src) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={src} src={assetUrl(src)} alt="" className="w-full rounded-xl border border-line object-cover" />
          ))}
        </section>
      ) : null}

      {next && next.slug !== project.slug ? (
        <section className="mx-auto max-w-[1200px] px-5 pb-8 md:px-8">
          <Link
            href={`/work/${next.slug}`}
            className="card card-hover group flex items-center justify-between gap-6 p-6 md:p-8"
          >
            <div>
              <p className="eyebrow mb-2">Next project</p>
              <p className="text-2xl font-semibold tracking-tight text-heading transition-colors group-hover:text-accent md:text-3xl">
                {next.title}
              </p>
            </div>
            <span className="font-mono text-sm text-subtle transition-colors group-hover:text-accent">→</span>
          </Link>
        </section>
      ) : null}
    </main>
  );
}
