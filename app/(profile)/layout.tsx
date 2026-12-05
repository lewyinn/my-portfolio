import { ContactSection } from "@/components/site/contact-section";
import { GitHubStats } from "@/components/site/github-stats";
import { PageShell } from "@/components/site/page-shell";
import { ProfileHeader } from "@/components/site/profile-header";
import { ProfileTabs } from "@/components/site/profile-tabs";
import { JsonLd } from "@/components/ui/json-ld";
import { t } from "@/lib/dictionary";
import { sameAs, site } from "@/lib/site";

const tabs = [
  { href: "/", label: t.tabs.about },
  { href: "/projects", label: t.tabs.projects },
  { href: "/blog", label: t.tabs.blog },
];

export default function ProfileLayout({ children }: LayoutProps<"/">) {
  return (
    <PageShell variant="profile">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: site.fullName,
          jobTitle: site.role,
          url: site.url,
          email: `mailto:${site.email}`,
          sameAs,
        }}
      />
      <ProfileHeader />
      <GitHubStats />
      <ProfileTabs label={t.tabs.label} tabs={tabs} />
      <div className="pt-8">{children}</div>
      <ContactSection />
    </PageShell>
  );
}
