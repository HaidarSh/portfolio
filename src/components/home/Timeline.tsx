import type { Experience } from "@prisma/client";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Timeline({ experiences }: { experiences: Experience[] }) {
  if (!experiences.length) return null;

  return (
    <section className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-24">
      <SectionHeader label="experience" title="Where I've worked" />
      <ol className="relative border-l border-line">
        {experiences.map((item, index) => (
          <li key={item.id} className="relative pb-12 pl-8 last:pb-0">
            <span
              className={`absolute top-1.5 -left-[5px] h-[9px] w-[9px] rounded-full border-2 border-bg ${
                index === 0 ? "bg-accent" : "bg-line-strong"
              }`}
            />
            <Reveal delay={index * 0.05}>
              <div className="grid gap-3 md:grid-cols-12">
                <p className="font-mono text-xs text-subtle md:col-span-3 md:pt-1">{item.period}</p>
                <div className="md:col-span-9">
                  <h3 className="text-lg font-semibold tracking-tight text-heading">
                    {item.role} <span className="font-normal text-accent">@ {item.company}</span>
                  </h3>
                  <p className="mt-2 max-w-[70ch] text-sm leading-relaxed text-muted">{item.description}</p>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
