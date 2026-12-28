import Contact from "@/components/Contact/Contact";
import { getDictionary } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/site";

export const generateMetadata = pageMetadata("contact", "/contact", "website");

export default async function Page({ params }) {
  const { locale } = await params;
  const t = getDictionary(locale);
  // A client component, so it gets its own strings rather than the dictionary.
  return <Contact t={t.contact} newTab={t.common.newTab} />;
}
