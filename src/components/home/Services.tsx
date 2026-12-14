import type { Service } from "@prisma/client";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Services({ services }: { services: Service[] }) {
  return (
    <section className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-24">
      <SectionHeader label="services" title="What I can help with" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service, index) => (
          <Reveal key={service.id} delay={index * 0.05}>
            <article className="card card-hover h-full p-6">
              <p className="font-mono text-xs text-accent">{service.indexLabel}</p>
              <h3 className="mt-4 text-lg font-semibold tracking-tight text-heading">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{service.description}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
