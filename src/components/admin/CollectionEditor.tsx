"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type Item = Record<string, string | number | null | undefined>;

export function CollectionEditor({
  collection,
  title,
  fields,
  items,
}: {
  collection: "skills" | "experiences" | "services" | "testimonials";
  title: string;
  fields: Array<{ name: string; label: string; type?: "text" | "textarea" | "number" }>;
  items: Item[];
}) {
  const router = useRouter();
  const [error, setError] = useState("");

  async function create(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const raw = Object.fromEntries(new FormData(form).entries());
    const data: Record<string, string | number> = {};
    for (const field of fields) {
      const value = String(raw[field.name] ?? "");
      data[field.name] = field.type === "number" ? Number(value || 0) : value;
    }
    const response = await fetch("/api/admin/studio", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ collection, data }),
    });
    if (!response.ok) {
      setError("Could not add record.");
      return;
    }
    form.reset();
    router.refresh();
  }

  async function remove(id: string) {
    await fetch(`/api/admin/studio/${collection}/${id}`, { method: "DELETE" });
    router.refresh();
  }

  return (
    <section className="rounded-[1.4rem] border border-line p-6">
      <h2 className="font-display text-2xl">{title}</h2>
      <form onSubmit={create} className="mt-5 grid gap-3 md:grid-cols-2">
        {fields.map((field) =>
          field.type === "textarea" ? (
            <textarea
              key={field.name}
              name={field.name}
              required
              placeholder={field.label}
              className="admin-textarea md:col-span-2"
            />
          ) : (
            <input
              key={field.name}
              name={field.name}
              type={field.type === "number" ? "number" : "text"}
              required={field.name !== "company" && field.name !== "location"}
              placeholder={field.label}
              className="admin-input"
            />
          ),
        )}
        <button type="submit" className="rounded-full border border-line px-4 py-3 text-xs tracking-[0.16em] uppercase">
          Add
        </button>
      </form>
      {error ? <p className="mt-3 text-red-300">{error}</p> : null}
      <ul className="mt-6 space-y-3">
        {items.map((item) => (
          <li key={String(item.id)} className="flex items-start justify-between gap-4 rounded-2xl bg-elevated/50 px-4 py-3">
            <div>
              <p className="text-ivory">
                {String(item.name ?? item.title ?? item.author ?? item.company ?? item.role)}
              </p>
              <p className="text-sm text-stone">
                {String(item.group ?? item.period ?? item.role ?? item.quote ?? "").slice(0, 120)}
              </p>
            </div>
            <button type="button" onClick={() => remove(String(item.id))} className="text-xs uppercase tracking-[0.16em] text-stone hover:text-ivory">
              Remove
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
