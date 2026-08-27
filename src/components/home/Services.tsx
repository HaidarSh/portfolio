import type { Service } from "@prisma/client";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Services({ services }: { services: Service[] }) {
  return (
    <section className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-32">
      <SectionHeader index="04" title="How I can help" />
      <div className="grid gap-px overflow-hidden rounded-[1.6rem] border border-line bg-line md:grid-cols-2">
        {services.map((service, index) => (
          <Reveal
            key={service.id}
            delay={index * 0.05}
            className="bg-void p-8 transition duration-500 hover:bg-elevated md:p-12"
          >
            <p className="eyebrow mb-8 text-gold">{service.indexLabel}</p>
            <h3 className="font-display text-3xl tracking-tight">{service.title}</h3>
            <p className="mt-4 max-w-md text-ivory-dim">{service.description}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
