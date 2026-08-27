import type { ReactNode } from "react";
import { Footer } from "@/components/chrome/Footer";
import { Nav } from "@/components/chrome/Nav";
import { getProfile } from "@/lib/queries";

export default async function SiteLayout({
  children,
}: {
  children: ReactNode;
}) {
  const profile = await getProfile();

  return (
    <>
      <Nav name={profile?.name ?? "Haidar Shokor"} photoUrl={profile?.photoUrl} />
      <div className="flex min-h-full flex-col">{children}</div>
      <Footer profile={profile} />
    </>
  );
}
