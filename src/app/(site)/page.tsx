import { AboutPreview } from "@/components/home/AboutPreview";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { Hero } from "@/components/home/Hero";
import { Services } from "@/components/home/Services";
import { SkillMarquee } from "@/components/home/SkillMarquee";
import { Testimonials } from "@/components/home/Testimonials";
import { Timeline } from "@/components/home/Timeline";
import { getSiteBundle } from "@/lib/queries";

export default async function Home() {
  const site = await getSiteBundle();

  if (!site.profile) {
    return (
      <main className="flex min-h-screen items-center justify-center px-6">
        <p className="max-w-xl text-center text-muted">
          The database is empty. Run <code className="font-mono text-accent">npm run db:setup</code>{" "}
          then refresh.
        </p>
      </main>
    );
  }

  return (
    <main>
      <Hero
        profile={site.profile}
        current={site.experiences[0]?.company}
        projectCount={site.projects.length}
      />
      <SkillMarquee skills={site.skills} />
      <FeaturedWork projects={site.featured.length ? site.featured : site.projects.slice(0, 4)} />
      <Timeline experiences={site.experiences} />
      <Services services={site.services} />
      <AboutPreview profile={site.profile} skills={site.skills} />
      <Testimonials testimonials={site.testimonials} />
    </main>
  );
}
