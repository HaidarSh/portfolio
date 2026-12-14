import type { ReactNode } from "react";
import { Footer } from "@/components/chrome/Footer";
import { Nav } from "@/components/chrome/Nav";
import { WhatsAppButton } from "@/components/chrome/WhatsAppButton";
import { getProfile } from "@/lib/queries";

export default async function SiteLayout({
  children,
}: {
  children: ReactNode;
}) {
  const profile = await getProfile();

  return (
    <>
      <Nav name={profile?.name ?? "Haidar Shokor"} />
      <div className="flex min-h-full flex-col">{children}</div>
      <Footer profile={profile} />
      <WhatsAppButton phone={profile?.phone || "+961 76 709 906"} />
    </>
  );
}
