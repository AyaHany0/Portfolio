import "../globals.css";
import { notFound } from "next/navigation";
import { fontClasses } from "../fonts";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import Providers from "./providers";
import { buildMetadata, siteConfig } from "@/lib/site";
import { dirOf, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const { meta } = getDictionary(locale);
  const base = buildMetadata({
    locale,
    title: meta.siteName,
    description: meta.description,
    path: "/",
  });

  return {
    ...base,
    metadataBase: new URL(siteConfig.url),
    title: { default: meta.siteName, template: `%s | ${meta.siteName}` },
    applicationName: meta.siteName,
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name,
    keywords: [
      "Aya Hany",
      "آية هاني",
      "front-end developer",
      "React developer",
      "Next.js developer",
      "Tailwind CSS",
      "web developer Egypt",
      "portfolio",
    ],
    verification: {
      google: "y8ihb6FQnkdj5NZhjGATc8ofrfOCKTM-YhqzEeHxblI",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
  };
}

// Person + WebSite graph so search engines resolve the site owner and site name.
const buildJsonLd = (locale, { siteName, description }) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteConfig.url}/#person`,
      name: siteConfig.name,
      alternateName: [siteConfig.handle, "آية هاني"],
      url: siteConfig.url,
      image: `${siteConfig.url}/opengraph-image`,
      jobTitle: siteConfig.jobTitle,
      description,
      address: {
        "@type": "PostalAddress",
        addressCountry: siteConfig.country,
      },
      sameAs: [siteConfig.github, siteConfig.linkedin],
      knowsAbout: [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Next.js",
        "Tailwind CSS",
        "UI/UX Design",
        "API Integration",
        "Web Animations",
        "TypeScript",
        "Node.js",
        "Arabic RTL interfaces",
      ],
      alumniOf: [
        {
          "@type": "CollegeOrUniversity",
          name: "Kafr El-Sheikh University",
        },
        {
          "@type": "EducationalOrganization",
          name: "Route IT Training Center",
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: siteName,
      description,
      inLanguage: locale,
      publisher: { "@id": `${siteConfig.url}/#person` },
    },
  ],
});

export default async function RootLayout({ children, params }) {
  const { locale } = await params;
  if (!locales.includes(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <html lang={locale} dir={dirOf(locale)}>
      <body className={fontClasses[locale]}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildJsonLd(locale, t.meta)),
          }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-black"
        >
          {t.common.skip}
        </a>
        <Navbar locale={locale} t={t.nav} logoAlt={t.common.logoAlt} />
        <main id="main">
          <Providers>{children}</Providers>
        </main>
        <Footer locale={locale} t={t} />
      </body>
    </html>
  );
}
