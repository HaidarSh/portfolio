"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: form.get("email"),
        password: form.get("password"),
      }),
    });

    if (!response.ok) {
      const payload = await response.json().catch(() => ({}));
      setError(payload.error ?? "Could not sign in.");
      setLoading(false);
      return;
    }

    router.push("/admin");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <label className="block">
        <span className="eyebrow mb-2 block">Email</span>
        <input required type="email" name="email" className="admin-input" defaultValue="admin@local" />
      </label>
      <label className="block">
        <span className="eyebrow mb-2 block">Password</span>
        <input required type="password" name="password" className="admin-input" />
      </label>
      {error ? <p className="text-red-300">{error}</p> : null}
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-full bg-ivory py-3 text-sm tracking-[0.18em] text-void uppercase hover:bg-gold disabled:opacity-60"
      >
        {loading ? "Entering" : "Enter studio"}
      </button>
    </form>
  );
}
