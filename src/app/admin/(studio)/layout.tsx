import type { ReactNode } from "react";
import { AdminNav } from "@/components/admin/AdminNav";

// Admin pages read live data (messages, drafts), so render them on every request
// instead of freezing them at build time.
export const dynamic = "force-dynamic";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <AdminNav />
      <div className="flex-1 px-6 py-10 md:px-12">{children}</div>
    </div>
  );
}
