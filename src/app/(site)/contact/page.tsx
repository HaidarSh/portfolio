import { ContactForm } from "@/components/home/ContactForm";
import { getProfile } from "@/lib/queries";

export const metadata = { title: "Contact" };

export default async function ContactPage() {
  const profile = await getProfile();
  const email = profile?.email ?? "haidarshokor2@gmail.com";

  const links = [
    ["email", email, `mailto:${email}`],
    ["linkedin", profile?.linkedin?.replace(/^https?:\/\/(www\.)?/, ""), profile?.linkedin],
    ["github", profile?.github?.replace(/^https?:\/\/(www\.)?/, ""), profile?.github],
  ].filter((entry): entry is [string, string, string] => Boolean(entry[1] && entry[2]));

  return (
    <main className="pt-32 md:pt-40">
      <section className="mx-auto grid max-w-[1200px] gap-12 px-5 pb-24 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="code-label mb-4">contact</p>
          <h1 className="display-title text-4xl md:text-5xl">Let&apos;s build something.</h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted md:text-lg">
            Tell me about the product, the constraints, and the timeline. I usually reply within a
            day or two.
          </p>
          <span className="status-pill mt-8">
            <span className="status-dot" />
            {profile?.availability}
          </span>
          <dl className="mt-8 space-y-3 text-sm">
            {links.map(([label, text, href]) => (
              <div key={label} className="flex gap-4">
                <dt className="w-20 shrink-0 font-mono text-xs leading-5 text-subtle">{label}</dt>
                <dd>
                  <a
                    href={href}
                    className="link-fade text-fg"
                    {...(href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noreferrer" })}
                  >
                    {text}
                  </a>
                </dd>
              </div>
            ))}
            {profile?.location ? (
              <div className="flex gap-4">
                <dt className="w-20 shrink-0 font-mono text-xs leading-5 text-subtle">location</dt>
                <dd className="text-fg">{profile.location}</dd>
              </div>
            ) : null}
          </dl>
        </div>
        <div className="lg:col-span-7">
          <div className="card p-6 md:p-8">
            <ContactForm email={email} />
          </div>
        </div>
      </section>
    </main>
  );
}
