import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ScrollReveal } from "@/components/layout/ScrollReveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { getContactChannels, getSocialLinks } from "@/lib/contact";
import { getSiteProfile } from "@/lib/content/repository";
import { siteGraphJsonLd } from "@/lib/seo";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const profile = await getSiteProfile();
  const contactChannels = getContactChannels(profile.contact);
  const socialLinks = getSocialLinks(profile.contact);

  return (
    <>
      {socialLinks.map((link) => (
        <link key={link.id} rel="me" href={link.href} />
      ))}
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteHeader
        socialLinks={socialLinks}
        cvUrl={profile.downloads.cv}
      />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter
        profile={profile}
        contactChannels={contactChannels}
      />
      <ScrollReveal />
      <JsonLd data={siteGraphJsonLd(profile)} />
    </>
  );
}
