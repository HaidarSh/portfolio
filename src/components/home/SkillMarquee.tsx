import type { Skill } from "@prisma/client";

export function SkillMarquee({ skills }: { skills: Skill[] }) {
  const names = Array.from(
    new Set(skills.filter((skill) => skill.group !== "Spoken").map((skill) => skill.name)),
  );
  const loop = [...names, ...names];

  return (
    <div className="marquee-wrap overflow-hidden border-y border-line bg-panel/60 py-4" aria-hidden>
      <div className="marquee-track">
        {loop.map((name, index) => (
          <span key={`${name}-${index}`} className="mx-5 font-mono text-sm text-subtle">
            <span className="mr-5 text-accent/60">/</span>
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}
