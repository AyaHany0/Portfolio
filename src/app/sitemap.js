import { siteConfig, indexableRoutes } from "@/lib/site";
import { projects } from "@/data/projects";
import { localePath, locales } from "@/i18n/config";

const absolute = (locale, path) =>
  `${siteConfig.url}${localePath(locale, path)}`;

export default function sitemap() {
  const lastModified = new Date();

  const pages = [
    ...indexableRoutes,
    // Case studies change far less often than the grid that links to them, and
    // sit below /works itself in importance.
    ...projects.map(({ slug }) => ({
      path: `/works/${slug}`,
      changeFrequency: "yearly",
      priority: 0.6,
    })),
  ];

  return pages.flatMap(({ path, changeFrequency, priority }) =>
    locales.map((locale) => ({
      url: absolute(locale, path),
      lastModified,
      changeFrequency,
      priority,
      alternates: {
        languages: { en: absolute("en", path), ar: absolute("ar", path) },
      },
    })),
  );
}
