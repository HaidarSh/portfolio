import { notFound } from "next/navigation";
import { ProjectForm } from "@/components/admin/ProjectForm";
import { prisma } from "@/lib/db";
import { serializeProject } from "@/lib/queries";

export const metadata = { title: "Edit project" };

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = await prisma.project.findUnique({ where: { id } });
  if (!project) notFound();

  return (
    <main>
      <p className="eyebrow mb-3">Edit</p>
      <h1 className="mb-10 font-display text-5xl">{project.title}</h1>
      <ProjectForm project={serializeProject(project)} />
    </main>
  );
}
