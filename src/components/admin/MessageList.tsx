"use client";

import { useRouter } from "next/navigation";
import { formatDate } from "@/lib/utils";

type Message = {
  id: string;
  name: string;
  email: string;
  subject: string | null;
  body: string;
  read: boolean;
  createdAt: string | Date;
};

export function MessageList({ messages }: { messages: Message[] }) {
  const router = useRouter();

  async function toggle(id: string, read: boolean) {
    await fetch(`/api/admin/messages/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ read }),
    });
    router.refresh();
  }

  async function remove(id: string) {
    await fetch(`/api/admin/messages/${id}`, { method: "DELETE" });
    router.refresh();
  }

  if (!messages.length) {
    return <p className="text-ivory-dim">No inquiries yet.</p>;
  }

  return (
    <div className="space-y-4">
      {messages.map((message) => (
        <article key={message.id} className="rounded-[1.4rem] border border-line p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="font-display text-2xl">{message.name}</p>
              <a href={`mailto:${message.email}`} className="text-gold">
                {message.email}
              </a>
              <p className="mt-1 text-sm text-stone">
                {formatDate(message.createdAt)}
                {message.subject ? ` · ${message.subject}` : ""}
                {message.read ? "" : " · New"}
              </p>
            </div>
            <div className="flex gap-3 text-xs uppercase tracking-[0.16em]">
              <button type="button" onClick={() => toggle(message.id, !message.read)}>
                {message.read ? "Mark unread" : "Mark read"}
              </button>
              <button type="button" onClick={() => remove(message.id)}>
                Delete
              </button>
            </div>
          </div>
          <p className="mt-5 whitespace-pre-line text-ivory-dim">{message.body}</p>
        </article>
      ))}
    </div>
  );
}
