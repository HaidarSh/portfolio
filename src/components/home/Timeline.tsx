import type { Experience } from "@prisma/client";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Timeline({ experiences }: { experiences: Experience[] }) {
  return (
    <section className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-32">
      <SectionHeader index="05" title="Path so far" />
      <div className="divide-y divide-line border-y border-line">
        {experiences.map((item, index) => (
          <Reveal key={item.id} delay={index * 0.05}>
            <article className="grid gap-4 py-10 transition-colors duration-300 hover:text-ivory md:grid-cols-12 md:items-start">
              <p className="eyebrow md:col-span-3">{item.period}</p>
              <div className="md:col-span-4">
                <h3 className="font-display text-3xl">{item.role}</h3>
                <p className="mt-1 text-gold">{item.company}</p>
              </div>
              <p className="text-ivory-dim md:col-span-5">{item.description}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
