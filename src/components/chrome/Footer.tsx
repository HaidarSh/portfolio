import Link from "next/link";
import type { Profile } from "@prisma/client";

export function Footer({ profile }: { profile: Profile | null }) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div className="pointer-events-none absolute -bottom-24 left-1/2 h-64 w-[70%] -translate-x-1/2 rounded-full bg-gold/10 blur-3xl" />
      <div className="relative mx-auto max-w-[1600px] px-5 py-16 md:px-10 md:py-24">
        <p className="eyebrow mb-8">Next chapter</p>
        <Link
          href="/contact"
          className="display-title block text-[18vw] leading-[0.8] text-ivory transition hover:text-gold md:text-[11vw]"
        >
          Let&apos;s talk
        </Link>
        <div className="mt-16 grid gap-8 border-t border-line pt-8 text-sm text-stone md:grid-cols-4">
          <div>
            <p className="text-ivory">{profile?.name ?? "Haidar Shokor"}</p>
            <p>{profile?.role}</p>
          </div>
          <div className="flex flex-col gap-2">
            <Link href="/work" className="link-fade">
              Work
            </Link>
            <Link href="/about" className="link-fade">
              About
            </Link>
            <Link href="/contact" className="link-fade">
              Contact
            </Link>
          </div>
          <div className="flex flex-col gap-2">
            {profile?.github ? (
              <a href={profile.github} className="link-fade" target="_blank" rel="noreferrer">
                GitHub
              </a>
            ) : null}
            {profile?.linkedin ? (
              <a href={profile.linkedin} className="link-fade" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            ) : null}
            {profile?.email ? (
              <a href={`mailto:${profile.email}`} className="link-fade">
                {profile.email}
              </a>
            ) : null}
          </div>
          <p className="md:text-right">
            © {year} {profile?.name ?? "Atelier"} · All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
