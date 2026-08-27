import { ProjectForm } from "@/components/admin/ProjectForm";

export const metadata = { title: "New project" };

export default function NewProjectPage() {
  return (
    <main>
      <p className="eyebrow mb-3">Create</p>
      <h1 className="mb-10 font-display text-5xl">New project</h1>
      <ProjectForm />
    </main>
  );
}
