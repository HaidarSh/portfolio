import type { Testimonial } from "@prisma/client";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  if (!testimonials.length) return null;

  return (
    <section className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-24">
      <SectionHeader label="testimonials" title="What people say" />
      <div className="grid gap-4 lg:grid-cols-2">
        {testimonials.map((item, index) => (
          <Reveal key={item.id} delay={index * 0.06}>
            <blockquote className="card h-full p-6 md:p-8">
              <p className="text-base leading-relaxed text-fg md:text-lg">“{item.quote}”</p>
              <footer className="mt-6 font-mono text-xs text-subtle">
                <span className="text-accent">{item.author}</span> · {item.role}
                {item.company ? `, ${item.company}` : ""}
              </footer>
            </blockquote>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
