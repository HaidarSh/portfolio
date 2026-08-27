"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { SerializedProject } from "@/lib/queries";
import { slugify } from "@/lib/utils";

type Props = {
  project?: SerializedProject;
};

export function ProjectForm({ project }: Props) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [coverImage, setCoverImage] = useState(project?.coverImage ?? "");
  const [gallery, setGallery] = useState<string[]>(project?.gallery ?? []);
  const [title, setTitle] = useState(project?.title ?? "");
  const [slug, setSlug] = useState(project?.slug ?? "");

  async function upload(file: File) {
    const form = new FormData();
    form.append("file", file);
    const response = await fetch("/api/upload", { method: "POST", body: form });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.error ?? "Upload failed");
    return payload.url as string;
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const tags = String(form.get("tags") ?? "")
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);

    const payload = {
      title: String(form.get("title") ?? ""),
      slug: String(form.get("slug") ?? ""),
      subtitle: String(form.get("subtitle") ?? ""),
      year: String(form.get("year") ?? ""),
      role: String(form.get("role") ?? ""),
      client: String(form.get("client") ?? ""),
      category: String(form.get("category") ?? ""),
      summary: String(form.get("summary") ?? ""),
      description: String(form.get("description") ?? ""),
      challenge: String(form.get("challenge") ?? ""),
      solution: String(form.get("solution") ?? ""),
      outcome: String(form.get("outcome") ?? ""),
      liveUrl: String(form.get("liveUrl") ?? ""),
      repoUrl: String(form.get("repoUrl") ?? ""),
      coverImage,
      coverAccent: String(form.get("coverAccent") ?? "#c9a36a"),
      gallery,
      tags,
      featured: form.get("featured") === "on",
      published: form.get("published") === "on",
      sortOrder: Number(form.get("sortOrder") ?? 0),
    };

    const url = project ? `/api/admin/projects/${project.id}` : "/api/admin/projects";
    const response = await fetch(url, {
      method: project ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      setError(data.error ?? "Could not save project.");
      setSaving(false);
      return;
    }

    router.push("/admin/projects");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block md:col-span-2">
          <span className="eyebrow mb-2 block">Title</span>
          <input
            required
            name="title"
            className="admin-input"
            value={title}
            onChange={(event) => {
              setTitle(event.target.value);
              if (!project) setSlug(slugify(event.target.value));
            }}
          />
        </label>
        <label className="block">
          <span className="eyebrow mb-2 block">Slug</span>
          <input required name="slug" className="admin-input" value={slug} onChange={(event) => setSlug(event.target.value)} />
        </label>
        <label className="block">
          <span className="eyebrow mb-2 block">Year</span>
          <input required name="year" className="admin-input" defaultValue={project?.year ?? new Date().getFullYear()} />
        </label>
        <label className="block md:col-span-2">
          <span className="eyebrow mb-2 block">Subtitle</span>
          <input required name="subtitle" className="admin-input" defaultValue={project?.subtitle} />
        </label>
        <label className="block">
          <span className="eyebrow mb-2 block">Role</span>
          <input required name="role" className="admin-input" defaultValue={project?.role ?? "Lead engineer"} />
        </label>
        <label className="block">
          <span className="eyebrow mb-2 block">Client</span>
          <input name="client" className="admin-input" defaultValue={project?.client ?? ""} />
        </label>
        <label className="block">
          <span className="eyebrow mb-2 block">Category</span>
          <input required name="category" className="admin-input" defaultValue={project?.category ?? "Product"} />
        </label>
        <label className="block">
          <span className="eyebrow mb-2 block">Accent</span>
          <input name="coverAccent" type="color" className="h-12 w-full rounded-2xl border border-line bg-transparent p-1" defaultValue={project?.coverAccent ?? "#c9a36a"} />
        </label>
      </div>

      <label className="block">
        <span className="eyebrow mb-2 block">Summary</span>
        <textarea required name="summary" className="admin-textarea" defaultValue={project?.summary} />
      </label>
      <label className="block">
        <span className="eyebrow mb-2 block">Description</span>
        <textarea required name="description" className="admin-textarea min-h-48" defaultValue={project?.description} />
      </label>
      <div className="grid gap-5 md:grid-cols-3">
        <label className="block">
          <span className="eyebrow mb-2 block">Challenge</span>
          <textarea name="challenge" className="admin-textarea" defaultValue={project?.challenge ?? ""} />
        </label>
        <label className="block">
          <span className="eyebrow mb-2 block">Approach</span>
          <textarea name="solution" className="admin-textarea" defaultValue={project?.solution ?? ""} />
        </label>
        <label className="block">
          <span className="eyebrow mb-2 block">Outcome</span>
          <textarea name="outcome" className="admin-textarea" defaultValue={project?.outcome ?? ""} />
        </label>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <label className="block">
          <span className="eyebrow mb-2 block">Live URL</span>
          <input name="liveUrl" className="admin-input" defaultValue={project?.liveUrl ?? ""} placeholder="https://" />
        </label>
        <label className="block">
          <span className="eyebrow mb-2 block">Repo URL</span>
          <input name="repoUrl" className="admin-input" defaultValue={project?.repoUrl ?? ""} placeholder="https://github.com/" />
        </label>
        <label className="block md:col-span-2">
          <span className="eyebrow mb-2 block">Tags (comma separated)</span>
          <input name="tags" className="admin-input" defaultValue={project?.tags.join(", ")} />
        </label>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <label className="block">
          <span className="eyebrow mb-2 block">Cover image</span>
          <input
            type="file"
            accept="image/*"
            className="admin-input"
            onChange={async (event) => {
              const file = event.target.files?.[0];
              if (!file) return;
              try {
                setCoverImage(await upload(file));
              } catch (err) {
                setError(err instanceof Error ? err.message : "Upload failed");
              }
            }}
          />
          {coverImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={coverImage} alt="" className="mt-3 h-32 rounded-2xl object-cover" />
          ) : (
            <p className="mt-2 text-sm text-stone">Leave empty to keep the generative cover.</p>
          )}
        </label>
        <label className="block">
          <span className="eyebrow mb-2 block">Gallery</span>
          <input
            type="file"
            accept="image/*"
            multiple
            className="admin-input"
            onChange={async (event) => {
              const files = Array.from(event.target.files ?? []);
              const urls: string[] = [];
              for (const file of files) {
                urls.push(await upload(file));
              }
              setGallery((current) => [...current, ...urls]);
            }}
          />
          <div className="mt-3 flex flex-wrap gap-2">
            {gallery.map((src) => (
              <button
                type="button"
                key={src}
                onClick={() => setGallery((current) => current.filter((item) => item !== src))}
                className="relative"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" className="h-16 w-16 rounded-xl object-cover" />
              </button>
            ))}
          </div>
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-6">
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="featured" defaultChecked={project?.featured} />
          Featured on home
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="published" defaultChecked={project?.published ?? true} />
          Published
        </label>
        <label className="flex items-center gap-2 text-sm">
          Order
          <input name="sortOrder" type="number" className="admin-input w-24" defaultValue={project?.sortOrder ?? 0} />
        </label>
      </div>

      {error ? <p className="text-red-300">{error}</p> : null}

      <button
        type="submit"
        disabled={saving}
        className="rounded-full bg-ivory px-8 py-3 text-sm tracking-[0.16em] text-void uppercase hover:bg-gold disabled:opacity-60"
      >
        {saving ? "Saving" : project ? "Update project" : "Publish project"}
      </button>
    </form>
  );
}
