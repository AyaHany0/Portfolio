import Works from "@/components/Works/Works";
import { pageMetadata } from "@/lib/site";

export const generateMetadata = pageMetadata("works", "/works", "website");

export default async function Page({ params }) {
  const { locale } = await params;
  return <Works locale={locale} />;
}
