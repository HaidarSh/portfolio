"use client";

import { useState } from "react";

export function ContactForm({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setError("");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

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
          <span className="eyebrow mb-2 block">Name</span>
          <input required name="name" className="admin-input" placeholder="Your name" />
        </label>
        <label className="block">
          <span className="eyebrow mb-2 block">Email</span>
          <input required type="email" name="email" className="admin-input" placeholder="you@studio.com" />
        </label>
      </div>
      <label className="block">
        <span className="eyebrow mb-2 block">Subject</span>
        <input name="subject" className="admin-input" placeholder="A new product, a rebuild, a collaboration" />
      </label>
      <label className="block">
        <span className="eyebrow mb-2 block">Message</span>
        <textarea
          required
          name="message"
          className="admin-textarea min-h-40"
          placeholder="Tell me what you want to exist."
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
        <a href={`mailto:${email}`} className="eyebrow link-fade">
          or email directly
        </a>
      </div>
      {status === "sent" ? (
        <p className="text-gold">Received. I&apos;ll write back soon.</p>
      ) : null}
      {status === "error" ? <p className="text-red-300">{error}</p> : null}
    </form>
  );
}
