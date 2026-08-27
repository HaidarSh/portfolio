import { getSiteBundle } from "@/lib/queries";
import { Portrait } from "@/components/ui/Portrait";

export const metadata = { title: "About" };

export default async function AboutPage() {
  const site = await getSiteBundle();
  const profile = site.profile;

  return (
    <main className="pt-32">
      <section className="mx-auto max-w-[1600px] px-5 pb-20 md:px-10">
        <p className="eyebrow mb-6">Biography</p>
        <h1 className="display-title text-[16vw] text-ivory md:text-[8vw]">About</h1>
        <div className="mt-10 grid items-start gap-10 lg:grid-cols-12">
          {profile?.photoUrl ? (
            <Portrait
              src={profile.photoUrl}
              alt={profile.name}
              className="aspect-3/4 h-auto w-full max-w-sm rounded-[1.8rem] lg:col-span-4 lg:max-w-none"
            />
          ) : null}
          <div className={profile?.photoUrl ? "lg:col-span-8" : "lg:col-span-12"}>
            <p className="max-w-3xl font-display text-3xl leading-snug md:text-5xl">
              {profile?.bio}
            </p>
            <p className="mt-10 max-w-3xl whitespace-pre-line text-lg leading-relaxed text-ivory-dim">
              {profile?.longBio}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-5 pb-20 md:px-10">
        <p className="eyebrow mb-10">Education</p>
        <div className="grid gap-8 md:grid-cols-2">
          {[
            {
              degree: "Master of Business Administration (MBA), Management Information Systems",
              school: "Lebanese University",
              period: "2024 — Present",
            },
            {
              degree: "Bachelor of Business Administration, Management Information Systems",
              school: "Lebanese University",
              period: "2021 — 2024",
            },
          ].map((item) => (
            <article key={item.period} className="rounded-[1.4rem] border border-line p-8 transition duration-500 hover:border-gold/40 hover:bg-elevated/40">
              <p className="eyebrow mb-4">{item.period}</p>
              <h2 className="font-display text-2xl tracking-tight md:text-3xl">{item.degree}</h2>
              <p className="mt-3 text-gold">{item.school}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-[1600px] gap-px overflow-hidden border-y border-line bg-line px-0 md:grid-cols-3">
        {[
          ["Location", profile?.location],
          ["Availability", profile?.availability],
          ["Experience", `${profile?.yearsExperience ?? 0}+ years`],
        ].map(([label, value]) => (
          <div key={label} className="bg-void px-5 py-10 md:px-10">
            <p className="eyebrow mb-3">{label}</p>
            <p className="font-display text-3xl">{value}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-[1600px] px-5 py-20 md:px-10">
        <p className="eyebrow mb-10">Stack</p>
        <div className="grid gap-10 md:grid-cols-4">
          {Array.from(new Set(site.skills.map((skill) => skill.group))).map((group) => (
            <div key={group}>
              <p className="mb-4 text-gold">{group}</p>
              <ul className="space-y-2 text-ivory-dim">
                {site.skills
                  .filter((skill) => skill.group === group)
                  .map((skill) => (
                    <li key={skill.id}>{skill.name}</li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
