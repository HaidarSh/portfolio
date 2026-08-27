import { CollectionEditor } from "@/components/admin/CollectionEditor";
import { ProfileForm } from "@/components/admin/ProfileForm";
import { prisma } from "@/lib/db";

export const metadata = { title: "Identity" };

export default async function StudioPage() {
  const [profile, skills, experiences, services, testimonials] = await Promise.all([
    prisma.profile.findUnique({ where: { id: "main" } }),
    prisma.skill.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.experience.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.service.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.testimonial.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);

  if (!profile) {
    return <p>Profile missing. Re-run the database seed.</p>;
  }

  return (
    <main className="space-y-12">
      <div>
        <p className="eyebrow mb-3">Identity</p>
        <h1 className="mb-8 font-display text-5xl">Studio</h1>
        <ProfileForm profile={profile} />
      </div>
      <CollectionEditor
        collection="skills"
        title="Skills"
        fields={[
          { name: "name", label: "Skill" },
          { name: "group", label: "Group" },
          { name: "sortOrder", label: "Order", type: "number" },
        ]}
        items={skills}
      />
      <CollectionEditor
        collection="experiences"
        title="Experience"
        fields={[
          { name: "role", label: "Role" },
          { name: "company", label: "Company" },
          { name: "period", label: "Period" },
          { name: "location", label: "Location" },
          { name: "description", label: "Description", type: "textarea" },
          { name: "sortOrder", label: "Order", type: "number" },
        ]}
        items={experiences}
      />
      <CollectionEditor
        collection="services"
        title="Services"
        fields={[
          { name: "indexLabel", label: "Index (01)" },
          { name: "title", label: "Title" },
          { name: "description", label: "Description", type: "textarea" },
          { name: "sortOrder", label: "Order", type: "number" },
        ]}
        items={services}
      />
      <CollectionEditor
        collection="testimonials"
        title="Testimonials"
        fields={[
          { name: "quote", label: "Quote", type: "textarea" },
          { name: "author", label: "Author" },
          { name: "role", label: "Role" },
          { name: "company", label: "Company" },
          { name: "sortOrder", label: "Order", type: "number" },
        ]}
        items={testimonials}
      />
    </main>
  );
}
