import { getSiteBundle } from "@/lib/queries";
import { assetUrl } from "@/lib/site";
import { Portrait } from "@/components/ui/Portrait";
import { SkillGroups } from "@/components/ui/SkillGroups";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata = { title: "About" };

const education = [
  {
    degree: "Master's in Business Administration, Management Information Systems",
    school: "Lebanese University, Faculty of Economics and Business Administration",
    period: "2024 — 2026",
    workLabel: "thesis",
    work: "Blockchain-Based Multi-Party Invoice Verification Framework for ERP Systems",
  },
  {
    degree: "Bachelor of Business Administration, Management Information Systems",
    school: "Lebanese University, Faculty of Economics and Business Administration",
    period: "2021 — 2024",
    workLabel: "graduation project",
    work: "Empowering Charity: Building a Decentralized Web3 Application with Blockchain Technology",
  },
];

export default async function AboutPage() {
  const site = await getSiteBundle();
  const profile = site.profile;

  const facts = [
    ["Location", profile?.location],
    ["Availability", profile?.availability],
    ["Experience", `${profile?.yearsExperience ?? 0}+ years`],
  ];

  return (
    <main className="pt-32 md:pt-40">
      <section className="mx-auto max-w-[1200px] px-5 pb-16 md:px-8">
        <p className="code-label mb-4">about</p>
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className={profile?.photoUrl ? "lg:col-span-8" : "lg:col-span-12"}>
            <h1 className="display-title max-w-[30ch] text-2xl leading-snug md:text-4xl md:leading-tight">{profile?.bio}</h1>
            <p className="mt-8 max-w-[65ch] whitespace-pre-line text-base leading-relaxed text-muted md:text-lg">
              {profile?.longBio}
            </p>
            {profile?.resumeUrl ? (
              <a href={assetUrl(profile.resumeUrl)} className="btn-solid mt-8" target="_blank" rel="noreferrer">
                Download CV
              </a>
            ) : null}
          </div>
          {profile?.photoUrl ? (
            <Portrait
              src={profile.photoUrl}
              alt={profile.name}
              className="aspect-4/5 h-auto w-full max-w-xs rounded-xl lg:col-span-4 lg:ml-auto"
            />
          ) : null}
        </div>

        <dl className="mt-14 grid gap-px overflow-hidden rounded-[10px] border border-line bg-line md:grid-cols-3">
          {facts.map(([label, value]) => (
            <div key={label} className="bg-panel p-5">
              <dt className="eyebrow">{label}</dt>
              <dd className="mt-2 text-lg font-medium text-heading">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-16 md:px-8">
        <SectionHeader label="education" title="Education" />
        <div className="grid gap-4 md:grid-cols-2">
          {education.map((item) => (
            <article key={item.period} className="card p-6">
              <p className="font-mono text-xs text-subtle">{item.period}</p>
              <h2 className="mt-3 text-lg font-semibold tracking-tight text-heading">{item.degree}</h2>
              <p className="mt-1 text-sm text-accent">{item.school}</p>
              <div className="mt-5 border-t border-line pt-4">
                <p className="code-label mb-1.5">{item.workLabel}</p>
                <p className="text-sm leading-relaxed text-muted">{item.work}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-16 md:px-8">
        <SectionHeader label="stack" title="Tools & skills" />
        <div className="card p-6">
          <SkillGroups skills={site.skills} />
        </div>
      </section>
    </main>
  );
}
