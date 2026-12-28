import Blog from "@/components/Blog/Blog";
import { pageMetadata } from "@/lib/site";

export const generateMetadata = pageMetadata("blog", "/blog", "website");

export default async function Page({ params }) {
  const { locale } = await params;
  return <Blog locale={locale} />;
}
