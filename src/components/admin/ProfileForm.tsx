"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Profile } from "@prisma/client";

export function ProfileForm({ profile }: { profile: Profile }) {
  const router = useRouter();
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [photoUrl, setPhotoUrl] = useState(profile.photoUrl ?? "");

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
    setStatus("");
    setError("");
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());
    const response = await fetch("/api/admin/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...payload,
        photoUrl,
        yearsExperience: Number(payload.yearsExperience ?? 0),
      }),
    });
    if (!response.ok) {
      setError("Could not save profile.");
      return;
    }
    setStatus("Saved.");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 md:grid-cols-2">
      <label className="block md:col-span-2">
        <span className="eyebrow mb-2 block">Profile photo</span>
        <input
          type="file"
          accept="image/*"
          className="admin-input"
          onChange={async (event) => {
            const file = event.target.files?.[0];
            if (!file) return;
            try {
              setPhotoUrl(await upload(file));
              setError("");
            } catch (err) {
              setError(err instanceof Error ? err.message : "Upload failed");
            }
          }}
        />
        {photoUrl ? (
          <div className="mt-4 flex items-end gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photoUrl} alt="Profile preview" className="h-36 w-28 rounded-2xl object-cover" />
            <button
              type="button"
              className="text-xs uppercase tracking-[0.16em] text-stone hover:text-ivory"
              onClick={() => setPhotoUrl("")}
            >
              Remove
            </button>
          </div>
        ) : (
          <p className="mt-2 text-sm text-stone">JPEG, PNG, or WebP. Shown on the home and about pages.</p>
        )}
      </label>
      {(
        [
          ["name", "Name", profile.name],
          ["firstName", "First name", profile.firstName],
          ["lastName", "Last name", profile.lastName],
          ["role", "Role", profile.role],
          ["email", "Email", profile.email],
          ["phone", "Phone", profile.phone ?? ""],
          ["location", "Location", profile.location],
          ["availability", "Availability", profile.availability],
          ["github", "GitHub", profile.github ?? ""],
          ["linkedin", "LinkedIn", profile.linkedin ?? ""],
          ["twitter", "Twitter / X", profile.twitter ?? ""],
          ["website", "Website", profile.website ?? ""],
          ["resumeUrl", "Resume URL", profile.resumeUrl ?? ""],
        ] as const
      ).map(([name, label, value]) => (
        <label key={name} className="block">
          <span className="eyebrow mb-2 block">{label}</span>
          <input name={name} className="admin-input" defaultValue={value} />
        </label>
      ))}
      <label className="block">
        <span className="eyebrow mb-2 block">Years of experience</span>
        <input name="yearsExperience" type="number" className="admin-input" defaultValue={profile.yearsExperience} />
      </label>
      <label className="block md:col-span-2">
        <span className="eyebrow mb-2 block">Tagline</span>
        <input name="tagline" className="admin-input" defaultValue={profile.tagline} />
      </label>
      <label className="block md:col-span-2">
        <span className="eyebrow mb-2 block">Short bio</span>
        <textarea name="bio" className="admin-textarea" defaultValue={profile.bio} />
      </label>
      <label className="block md:col-span-2">
        <span className="eyebrow mb-2 block">Long bio</span>
        <textarea name="longBio" className="admin-textarea min-h-48" defaultValue={profile.longBio} />
      </label>
      <div className="md:col-span-2 flex items-center gap-4">
        <button type="submit" className="rounded-full bg-ivory px-6 py-3 text-sm tracking-[0.16em] text-void uppercase">
          Save identity
        </button>
        {status ? <p className="text-gold">{status}</p> : null}
        {error ? <p className="text-red-300">{error}</p> : null}
      </div>
    </form>
  );
}
