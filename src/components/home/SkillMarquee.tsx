import type { Skill } from "@prisma/client";

export function SkillMarquee({ skills }: { skills: Skill[] }) {
  const names = skills.filter((skill) => skill.group !== "Spoken").map((skill) => skill.name);
  const loop = [...names, ...names];

  return (
    <div className="marquee-wrap overflow-hidden border-y border-line py-7">
      <div className="marquee-track">
        {loop.map((name, index) => (
          <span
            key={`${name}-${index}`}
            className="mx-8 font-display text-4xl text-ivory/75 md:text-6xl"
          >
            {name}
            <span className="mx-8 text-gold">✱</span>
          </span>
        ))}
      </div>
    </div>
  );
}