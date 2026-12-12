export const site = {
  name: "Ridho",
  fullName: "Moch. Ridho Kurniawan",
  handle: "lewyinn",
  role: "Software Developer",
  location: "Bogor, Indonesia",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  email: "ridhokur102@gmail.com",
  github: "https://github.com/lewyinn",
  linkedin: "https://www.linkedin.com/in/moch-ridho-kurniawan/",
  instagram: "https://www.instagram.com/ridhokurnwnn",
  facebook: "https://www.facebook.com/moch.ridho.kurniawannn",
  copyrightYear: 2026,
};

export const socials = [
  { key: "github", label: "GitHub", href: site.github },
  { key: "linkedin", label: "LinkedIn", href: site.linkedin },
  { key: "email", label: "Email", href: site.email ? `mailto:${site.email}` : "" },
  { key: "instagram", label: "Instagram", href: site.instagram },
  { key: "facebook", label: "Facebook", href: site.facebook },
] as const;

export const sameAs = [site.github, site.linkedin, site.instagram, site.facebook].filter(Boolean);
