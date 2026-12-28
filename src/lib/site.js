import { localePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

// Single source of truth for absolute URLs and identity used by metadata,
// the sitemap, robots and the JSON-LD graph.
export const siteConfig = {
  url: "https://portfolio-nu-eight-29.vercel.app",
  name: "Aya Hany",
  handle: "@ayah28603",
  jobTitle: "Front-End Developer",
  country: "Egypt",
  github: "https://github.com/AyaHany0",
  linkedin: "https://www.linkedin.com/in/aya-hany-web-developer",
  email: "ayah28603@gmail.com",
  phone: "+201090944979",
  phoneDisplay: "+20 109 094 4979",
  cv: "/Aya-Hany-Frontend-Developer-CV.pdf",
};

const ogLocales = { en: "en_US", ar: "ar_EG" };

/** Canonical and hreflang links, so search engines pair the two languages. */
export function buildAlternates(locale, path) {
  return {
    canonical: localePath(locale, path),
    languages: {
      en: localePath("en", path),
      ar: localePath("ar", path),
      "x-default": localePath("en", path),
    },
  };
}

/**
 * Build a complete per-page metadata object.
 *
 * Next.js does NOT deep-merge `openGraph` / `twitter` from a parent layout — a
 * page that declares either one replaces the parent's object entirely, which
 * silently drops `og:image` and downgrades `twitter:card` to "summary". So every
 * page must restate the image and card, and this helper is the single place
 * that happens.
 */
export function buildMetadata({
  locale,
  title,
  description,
  path,
  type = "website",
}) {
  const { meta } = getDictionary(locale);
  const ogImage = {
    url: "/opengraph-image",
    width: 1200,
    height: 630,
    alt: `${siteConfig.name} — ${siteConfig.jobTitle}`,
  };

  return {
    title,
    description,
    alternates: buildAlternates(locale, path),
    openGraph: {
      type,
      siteName: meta.siteName,
      locale: ogLocales[locale],
      url: localePath(locale, path),
      title,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

/** Metadata for a fixed page, whose title and description are in the dictionary. */
export function pageMetadata(key, path, type) {
  return async function generateMetadata({ params }) {
    const { locale } = await params;
    const [title, description] = getDictionary(locale).meta[key];
    return buildMetadata({ locale, title, description, path, type });
  };
}

// Fixed routes that should appear in the sitemap. The per-project
// `/works/[slug]` pages are appended in `app/sitemap.js` from the project data,
// rather than restated here — this module is imported by the layout, robots and
// every page's metadata, and has no business pulling in the content records.
//
// The `/blog/articles` stub is deliberately excluded — it is a placeholder and
// is marked noindex on the page itself.
export const indexableRoutes = [
  { path: "/", priority: 1.0, changeFrequency: "monthly" },
  { path: "/about", priority: 0.9, changeFrequency: "monthly" },
  { path: "/works", priority: 0.9, changeFrequency: "monthly" },
  { path: "/services", priority: 0.8, changeFrequency: "yearly" },
  { path: "/credentials", priority: 0.8, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.7, changeFrequency: "yearly" },
  { path: "/blog", priority: 0.4, changeFrequency: "monthly" },
];
