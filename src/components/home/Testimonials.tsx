import type { Testimonial } from "@prisma/client";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  if (!testimonials.length) return null;

  return (
    <section className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-32">
      <SectionHeader index="06" title="In other words" />
      <div className="grid gap-8 lg:grid-cols-2">
        {testimonials.map((item, index) => (
          <Reveal key={item.id} delay={index * 0.08}>
            <blockquote className="rounded-[1.6rem] border border-line bg-elevated/40 p-8 md:p-12">
              <p className="font-display text-2xl leading-snug text-ivory md:text-4xl">
                “{item.quote}”
              </p>
              <footer className="mt-8 text-sm text-stone">
                <span className="text-ivory">{item.author}</span>
                <span>
                  {" "}
                  · {item.role}
                  {item.company ? `, ${item.company}` : ""}
                </span>
              </footer>
            </blockquote>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
