import { ContactForm } from "@/components/home/ContactForm";
import { getProfile } from "@/lib/queries";

export const metadata = { title: "Contact" };

export default async function ContactPage() {
  const profile = await getProfile();
  const email = profile?.email ?? "hello@haidar.dev";

  return (
    <main className="pt-32">
      <section className="mx-auto grid max-w-[1600px] gap-16 px-5 pb-28 md:grid-cols-12 md:px-10">
        <div className="md:col-span-5">
          <p className="eyebrow mb-6">Commission</p>
          <h1 className="display-title text-[16vw] text-ivory md:text-[7vw]">Contact</h1>
          <p className="mt-8 max-w-md text-lg text-ivory-dim">
            Tell me about the product, the constraint, and the feeling you want people to have when they
            use it.
          </p>
          <div className="mt-10 space-y-3 text-ivory-dim">
            <p className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold-soft px-3 py-1.5 text-[0.6875rem] tracking-[0.22em] text-gold uppercase">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" />
              {profile?.availability}
            </p>
            <p>{profile?.location}</p>
            <a href={`mailto:${email}`} className="block link-fade text-ivory">
              {email}
            </a>
          </div>
        </div>
        <div className="md:col-span-7">
          <ContactForm email={email} />
        </div>
      </section>
    </main>
  );
}
