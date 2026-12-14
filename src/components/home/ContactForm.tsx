"use client";

import { useState } from "react";
import { apiUrl } from "@/lib/site";

export function ContactForm({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setError("");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    let response: Response;
    try {
      response = await fetch(`${apiUrl}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    } catch {
      setError("Couldn't reach the server. Try email instead.");
      setStatus("error");
      return;
    }

    if (!response.ok) {
      const payload = await response.json().catch(() => ({}));
      setError(payload.error ?? "Something went wrong. Try email instead.");
      setStatus("error");
      return;
    }

    form.reset();
    setStatus("sent");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <input type="text" name="company" className="hidden" tabIndex={-1} autoComplete="off" />
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block">
          <span className="mb-2 block font-mono text-xs text-subtle">Name</span>
          <input required name="name" className="admin-input" placeholder="Your name" />
        </label>
        <label className="block">
          <span className="mb-2 block font-mono text-xs text-subtle">Email</span>
          <input required type="email" name="email" className="admin-input" placeholder="you@company.com" />
        </label>
      </div>
      <label className="block">
        <span className="mb-2 block font-mono text-xs text-subtle">Subject</span>
        <input name="subject" className="admin-input" placeholder="A new product, a rebuild, a role" />
      </label>
      <label className="block">
        <span className="mb-2 block font-mono text-xs text-subtle">Message</span>
        <textarea
          required
          name="message"
          className="admin-textarea min-h-40"
          placeholder="What are you building, and how can I help?"
        />
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="btn-solid disabled:opacity-60"
        >
          {status === "sending" ? "Sending" : "Send message"}
        </button>
        <a href={`mailto:${email}`} className="link-fade font-mono text-xs text-subtle">
          or email directly
        </a>
      </div>
      {status === "sent" ? (
        <p className="text-sm text-ok">Message received. I&apos;ll get back to you soon.</p>
      ) : null}
      {status === "error" ? <p className="text-red-300">{error}</p> : null}
    </form>
  );
}
