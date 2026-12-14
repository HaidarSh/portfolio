import Link from "next/link";
import { assetUrl } from "@/lib/site";
import type { Profile } from "@prisma/client";
import { Reveal } from "@/components/ui/Reveal";
import { Portrait } from "@/components/ui/Portrait";

/** Splits the tagline at its last comma so the tail can be rendered in a quieter tone. */
function splitTagline(tagline: string): [string, string] {
  const cut = tagline.lastIndexOf(", ");
  if (cut === -1) return [tagline, ""];
  return [tagline.slice(0, cut + 1), tagline.slice(cut + 2)];
}

export function Hero({
  profile,
  current,
  projectCount,
}: {
  profile: Profile;
  current?: string;
  projectCount: number;
}) {
  const [lead, tail] = splitTagline(profile.tagline);
  const stats = [
    ["Experience", `${profile.yearsExperience}+ years`],
    ["Current", current ?? "Open to work"],
    ["Projects", String(projectCount)],
    ["Based in", profile.location],
  ];

  return (
    <section className="relative isolate overflow-hidden pt-28 pb-16 md:pt-40 md:pb-20">
      <div className="grid-bg -z-10" />
      <div className="glow -top-60 -left-60 -z-10" />
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <Reveal>
              <span className="status-pill">
                <span className="status-dot" />
                {profile.availability}
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="mt-6 font-mono text-sm text-subtle">
                <span className="text-accent">$</span> {profile.name} — {profile.role}
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="display-title mt-4 max-w-[19ch] text-4xl sm:text-5xl md:text-6xl">
                {lead} {tail ? <span className="text-subtle">{tail}</span> : null}
              </h1>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-[60ch] text-base leading-relaxed text-muted md:text-lg">
                {profile.bio}
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/work" className="btn-solid">
                  View work
                </Link>
                {profile.resumeUrl ? (
                  <a href={assetUrl(profile.resumeUrl)} className="btn-ghost" target="_blank" rel="noreferrer">
                    Download CV
                  </a>
                ) : null}
                <Link href="/contact" className="btn-ghost">
                  Contact
                </Link>
              </div>
            </Reveal>
          </div>

          {profile.photoUrl ? (
            // Below lg the photo comes first, so it's visible on the first screen on phones.
            <Reveal delay={0.05} className="order-first lg:order-none lg:col-span-4">
              <figure className="w-36 sm:w-44 md:w-52 lg:ml-auto lg:w-full lg:max-w-xs">
                <Portrait
                  src={profile.photoUrl}
                  alt={profile.name}
                  priority
                  className="aspect-4/5 w-full rounded-xl"
                />
                {profile.location ? (
                  <figcaption className="mt-3 hidden font-mono text-[0.6875rem] text-subtle lg:block">{profile.location}</figcaption>
                ) : null}
              </figure>
            </Reveal>
          ) : null}
        </div>

        <Reveal delay={0.25}>
          <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-[10px] border border-line bg-line md:grid-cols-4">
            {stats.map(([label, value]) => (
              <div key={label} className="bg-panel p-5">
                <dt className="eyebrow">{label}</dt>
                <dd className="mt-2 text-lg font-medium text-heading md:text-xl">{value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
