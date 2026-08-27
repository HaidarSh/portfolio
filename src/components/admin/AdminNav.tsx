"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

const links = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/messages", label: "Messages" },
  { href: "/admin/studio", label: "Studio" },
];

export function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <aside className="flex flex-col justify-between border-b border-line px-6 py-6 md:min-h-screen md:w-64 md:border-b-0 md:border-r">
      <div>
        <Link href="/" className="font-display text-2xl">
          Atelier
        </Link>
        <p className="mt-1 text-xs tracking-[0.18em] text-stone uppercase">Private studio</p>
        <nav className="mt-10 flex flex-col gap-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm tracking-[0.12em] uppercase",
                pathname === link.href || (link.href !== "/admin" && pathname.startsWith(link.href))
                  ? "text-gold"
                  : "text-stone hover:text-ivory",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
      <button type="button" onClick={logout} className="mt-8 text-left text-xs tracking-[0.18em] text-stone uppercase hover:text-ivory">
        Sign out
      </button>
    </aside>
  );
}
