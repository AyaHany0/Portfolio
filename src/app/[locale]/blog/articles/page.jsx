import Articles from "@/components/Articles/Articles";
import { getDictionary } from "@/i18n/dictionaries";
import { buildAlternates } from "@/lib/site";

// Placeholder route with no real content yet — kept out of the index and the
// sitemap so it cannot dilute quality signals for the rest of the site.
export async function generateMetadata({ params }) {
  const { locale } = await params;
  return {
    title: getDictionary(locale).blog.articles,
    robots: {
      index: false,
      follow: false,
      googleBot: { index: false, follow: false },
    },
    alternates: buildAlternates(locale, "/blog/articles"),
  };
}

export default async function ArticlesPage({ params }) {
  const { locale } = await params;
  return <Articles locale={locale} />;
}
