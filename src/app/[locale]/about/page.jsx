import About from "@/components/About/About";
import { pageMetadata } from "@/lib/site";

export const generateMetadata = pageMetadata("about", "/about", "profile");

export default async function Page({ params }) {
  const { locale } = await params;
  return <About locale={locale} />;
}
