import Link from "next/link";
import { assetUrl } from "@/lib/site";
import type { Profile } from "@prisma/client";

export function Footer({ profile }: { profile: Profile | null }) {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-line">
      <div className="mx-auto max-w-[1200px] px-5 py-16 md:px-8">
        <div className="card relative flex flex-col gap-6 overflow-hidden p-8 md:flex-row md:items-center md:justify-between md:p-10">
          <div className="glow -top-80 -right-40" />
          <div className="relative">
            <p className="code-label mb-3">next step</p>
            <h2 className="font-display text-2xl md:text-3xl">Have a project or a role in mind?</h2>
            <p className="mt-2 text-muted">{profile?.availability}</p>
          </div>
          <div className="relative flex flex-wrap gap-3">
            <Link href="/contact" className="btn-solid">
              Get in touch
            </Link>
            {profile?.resumeUrl ? (
              <a href={assetUrl(profile.resumeUrl)} className="btn-ghost" target="_blank" rel="noreferrer">
                Download CV
              </a>
            ) : null}
          </div>
        </div>

        <div className="mt-12 grid gap-8 text-sm text-subtle md:grid-cols-4">
          <div>
            <p className="font-medium text-fg">{profile?.name ?? "Haidar Shokor"}</p>
            <p className="mt-1">{profile?.role}</p>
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
          <p className="font-mono text-xs md:text-right">
            © {year} {profile?.name ?? "Haidar Shokor"}
          </p>
        </div>
      </div>
    </footer>
  );
}
