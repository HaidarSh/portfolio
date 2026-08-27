import type { Profile, Skill } from "@prisma/client";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function AboutPreview({
  profile,
  skills,
}: {
  profile: Profile;
  skills: Skill[];
}) {
  const groups = Array.from(new Set(skills.map((skill) => skill.group)));

  return (
    <section className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-32">
      <SectionHeader index="03" title="Studio notes" />
      <div className="grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <p className="font-display text-3xl leading-snug tracking-tight text-ivory md:text-5xl">
            {profile.bio}
          </p>
          <p className="mt-8 max-w-2xl whitespace-pre-line text-lg leading-relaxed text-ivory-dim">
            {profile.longBio}
          </p>
        </Reveal>
        <Reveal className="lg:col-span-5" delay={0.1}>
          <div className="rounded-[1.6rem] border border-line bg-elevated/60 p-8">
            <p className="eyebrow mb-8">Capabilities</p>
            <div className="grid gap-8 sm:grid-cols-2">
              {groups.map((group) => (
                <div key={group}>
                  <p className="mb-3 text-sm text-gold">{group}</p>
                  <ul className="space-y-1 text-ivory-dim">
                    {skills
                      .filter((skill) => skill.group === group)
                      .map((skill) => (
                        <li key={skill.id}>{skill.name}</li>
                      ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
