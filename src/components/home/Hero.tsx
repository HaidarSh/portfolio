import Link from "next/link";
import type { Profile } from "@prisma/client";
import { Reveal } from "@/components/ui/Reveal";
import { Portrait } from "@/components/ui/Portrait";

export function Hero({ profile }: { profile: Profile }) {
  return (
    <section className="relative isolate min-h-svh overflow-hidden pt-28">
      <div className="aurora" />
      <div className="relative mx-auto flex min-h-[calc(100svh-7rem)] max-w-[1600px] flex-col justify-between px-5 pb-10 md:px-10">
        <div className="flex items-start justify-between gap-6">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold-soft px-3 py-1.5 text-[0.6875rem] tracking-[0.22em] text-gold uppercase">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" />
              {profile.availability}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow hidden text-right sm:block">
              {profile.location}
              <br />
              Brain Solution
            </p>
          </Reveal>
        </div>

        <div className="grid items-end gap-10 py-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">
            <Reveal>
              <p className="mb-6 max-w-xl text-lg text-ivory-dim md:text-xl">{profile.role}</p>
            </Reveal>
            <h1 className="display-title text-[20vw] text-ivory md:text-[12vw] lg:text-[10.5vw]">
              <span className="block">{profile.firstName}</span>
              <span className="outline-text block">{profile.lastName}</span>
            </h1>
            <Reveal delay={0.15}>
              <p className="mt-8 max-w-xl text-xl leading-relaxed text-ivory-dim md:text-2xl">
                {profile.tagline}
              </p>
            </Reveal>
          </div>
          {profile.photoUrl ? (
            <Reveal delay={0.2} className="lg:col-span-4">
              <figure className="relative mx-auto w-56 md:w-72 lg:ml-auto lg:w-full lg:max-w-sm">
                <div className="absolute -inset-3 -z-10 rounded-[2.2rem] bg-gold/10 blur-2xl" />
                <Portrait
                  src={profile.photoUrl}
                  alt={profile.name}
                  priority
                  className="aspect-3/4 w-full rounded-[2rem] shadow-[0_40px_90px_rgba(0,0,0,0.55)]"
                />
                <figcaption className="mt-4 flex items-center justify-between">
                  <span className="eyebrow text-gold">Portrait</span>
                  <span className="eyebrow">{profile.location}</span>
                </figcaption>
              </figure>
            </Reveal>
          ) : null}
        </div>

        <div className="flex flex-col justify-between gap-6 border-t border-line pt-6 sm:flex-row sm:items-end">
          <Reveal>
            <div className="flex flex-wrap gap-3">
              <Link href="/work" className="btn-solid">
                Selected work
              </Link>
              <Link href="/contact" className="btn-ghost">
                Start a project
              </Link>
            </div>
          </Reveal>
          <p className="scroll-cue eyebrow">Scroll to explore</p>
        </div>
      </div>
    </section>
  );
}
