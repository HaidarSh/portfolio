import Link from "next/link";
import type { Profile, Skill } from "@prisma/client";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SkillGroups } from "@/components/ui/SkillGroups";

export function AboutPreview({ profile, skills }: { profile: Profile; skills: Skill[] }) {
  return (
    <section className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-24">
      <SectionHeader label="about" title="How I work" />
      <div className="grid gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-6">
          <p className="whitespace-pre-line text-base leading-relaxed text-muted md:text-lg">
            {profile.longBio}
          </p>
          <Link href="/about" className="link-fade mt-6 inline-block font-mono text-xs text-muted">
            more about me →
          </Link>
        </Reveal>
        <Reveal className="lg:col-span-6" delay={0.08}>
          <div className="card p-6">
            <p className="eyebrow mb-5">Stack</p>
            <SkillGroups skills={skills} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
