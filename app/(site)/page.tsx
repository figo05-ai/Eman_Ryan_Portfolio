import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { InfrastructureMap } from "@/components/brand/InfrastructureMap";
import { AboutPreview } from "@/components/home/AboutPreview";
import { ContactCTA } from "@/components/home/ContactCTA";
import { CredentialsPreview } from "@/components/home/CredentialsPreview";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { GetToKnow } from "@/components/home/GetToKnow";
import { HowIWork } from "@/components/home/HowIWork";
import { SkillsSnapshot } from "@/components/home/SkillsSnapshot";
import { Specialties } from "@/components/home/Specialties";
import { TechnicalStory } from "@/components/home/TechnicalStory";
import { ButtonLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { getContactChannels, getSocialLinks } from "@/lib/contact";
import { profilePageJsonLd } from "@/lib/seo";
import {
  getCertifications,
  getFeaturedProjects,
  getProjectBySlug,
  getSiteProfile,
  getSkillGroups,
  getStories,
} from "@/lib/content/repository";

export const revalidate = 300;

export default async function HomePage() {
  const [profile, featuredProjects, certifications, skillGroups, stories] =
    await Promise.all([
      getSiteProfile(),
      getFeaturedProjects(),
      getCertifications(),
      getSkillGroups(),
      getStories(),
    ]);

  const story = stories[0];
  const storyProject = story?.projectSlug
    ? await getProjectBySlug(story.projectSlug)
    : undefined;
  const socialLinks = getSocialLinks(profile.contact);

  return (
    <>
      <JsonLd data={profilePageJsonLd(profile)} />

      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_82%_18%,rgba(237,233,255,0.9),transparent_42%),radial-gradient(circle_at_8%_78%,rgba(234,240,255,0.7),transparent_36%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-40 top-24 size-[34rem] rounded-full border border-brand/10"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-32 top-64 size-72 rounded-full border border-iris/10"
          aria-hidden="true"
        />

        <div className="container-page relative grid gap-12 pb-14 pt-12 md:grid-cols-[1.02fr_0.98fr] md:items-center md:pb-20 md:pt-16 lg:pb-24 lg:pt-20">
          <div>
            <p
              className="eyebrow"
              data-enter
              style={{ animationDelay: "0ms" }}
            >
              <span className="signal-dot" aria-hidden="true" />
              Cloud · DevOps · Security
            </p>

            <h1
              className="display mt-6 max-w-2xl text-hero text-ink"
              data-enter
              style={{ animationDelay: "80ms" }}
            >
              Cloud systems,
              <br />
              <span className="text-brand">beautifully</span> engineered.
            </h1>

            <p
              className="mt-6 max-w-xl text-base leading-8 text-ink md:text-lg md:leading-9"
              data-enter
              style={{ animationDelay: "160ms" }}
            >
              {profile.subheadline}
            </p>

            <div
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
              data-enter
              style={{ animationDelay: "240ms" }}
            >
              <ButtonLink href="/work">
                Explore projects
                <ArrowRight className="size-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/resume" variant="secondary">
                <Download className="size-4" aria-hidden="true" />
                Download CV
              </ButtonLink>
              <ButtonLink href="/contact" variant="ghost">
                Let’s talk
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </ButtonLink>
            </div>

            <p
              className="mt-8 flex items-center gap-2 text-xs leading-5 text-slate"
              data-enter
              style={{ animationDelay: "320ms" }}
            >
              <span className="signal-dot" aria-hidden="true" />
              Production systems, live demos, and labs — labeled honestly.
            </p>
          </div>

          <InfrastructureMap />
        </div>
      </section>

      <GetToKnow socialLinks={socialLinks} />
      <Specialties />
      <FeaturedWork projects={featuredProjects} />
      <HowIWork />
      {story ? <TechnicalStory story={story} project={storyProject ?? undefined} /> : null}
      <SkillsSnapshot groups={skillGroups} />
      <CredentialsPreview certifications={certifications} />
      <AboutPreview profile={profile} />
      <ContactCTA channels={getContactChannels(profile.contact)} />
    </>
  );
}
