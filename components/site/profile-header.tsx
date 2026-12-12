import Image from "next/image";
import type { ComponentType, SVGProps } from "react";
import {
  FacebookIcon,
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
} from "@/components/ui/icons";
import { GlitchName } from "@/components/ui/glitch-name";
import { bio } from "@/lib/about";
import { t } from "@/lib/dictionary";
import { site, socials } from "@/lib/site";
import profile from "@/public/images/profile.png";

const icons: Record<(typeof socials)[number]["key"], ComponentType<SVGProps<SVGSVGElement>>> = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  email: MailIcon,
};

const names = [site.fullName, site.handle] as const;
const holds = [4200, 2200] as const;

export function ProfileHeader() {
  return (
    <section>
      <Image
        src={profile}
        alt={t.profile.avatarAlt}
        width={120}
        height={120}
        priority
        className="size-[120px] rounded-full object-cover ring-[5px] ring-ink"
      />
      <h1 className="mt-4 text-[34px] leading-tight font-bold tracking-[-0.035em] sm:text-[40px]">
        <span className="sr-only">{site.fullName}</span>
        <GlitchName names={names} holds={holds} />
      </h1>
      <p className="mt-1.5 text-base text-muted">{site.role}</p>

      <h2 className="mt-9 text-[22px] font-bold tracking-[-0.02em]">{t.profile.about}</h2>
      <p className="mt-3 text-[15px] leading-[1.65] text-body">{bio}</p>

      <h2 className="mt-9 text-[22px] font-bold tracking-[-0.02em]">{t.profile.findMe}</h2>
      <ul className="mt-3.5 flex flex-wrap gap-2">
        {socials
          .filter((social) => social.href)
          .map((social) => {
            const Icon = icons[social.key];
            const external = social.key !== "email";
            return (
              <li key={social.key}>
                <a
                  href={social.href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="inline-flex min-h-[34px] items-center gap-[7px] rounded-full border border-white/28 px-[11px] text-sm font-medium transition-colors hover:border-white/60 hover:bg-white/5"
                >
                  <Icon className="size-[15px]" />
                  {social.label}
                </a>
              </li>
            );
          })}
      </ul>
    </section>
  );
}
