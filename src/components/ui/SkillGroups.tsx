import type { Skill } from "@prisma/client";

const GROUP_ORDER = ["Programming", "Frameworks", "Databases", "Blockchain", "AI", "DevOps", "Concepts", "Spoken"];

/** Skills listed as rows: group name on the left, chips on the right. Unknown groups go last. */
export function SkillGroups({ skills }: { skills: Skill[] }) {
  const rank = (group: string) => {
    const index = GROUP_ORDER.indexOf(group);
    return index === -1 ? GROUP_ORDER.length : index;
  };
  const groups = Array.from(new Set(skills.map((skill) => skill.group))).sort((a, b) => rank(a) - rank(b));

  return (
    <dl className="divide-y divide-line">
      {groups.map((group) => (
        <div key={group} className="grid gap-3 py-3.5 first:pt-0 last:pb-0 sm:grid-cols-[8rem_1fr]">
          <dt className="pt-1 text-sm text-fg">{group}</dt>
          <dd className="flex flex-wrap gap-1.5">
            {skills
              .filter((skill) => skill.group === group)
              .map((skill) => (
                <span key={skill.id} className="chip">
                  {skill.name}
                </span>
              ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}
