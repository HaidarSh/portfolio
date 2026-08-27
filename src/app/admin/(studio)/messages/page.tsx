import { MessageList } from "@/components/admin/MessageList";
import { prisma } from "@/lib/db";

export const metadata = { title: "Messages" };

export default async function MessagesPage() {
  const messages = await prisma.message.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <main>
      <p className="eyebrow mb-3">Inbox</p>
      <h1 className="mb-10 font-display text-5xl">Messages</h1>
      <MessageList messages={messages} />
    </main>
  );
}
