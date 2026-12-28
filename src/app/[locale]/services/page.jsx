import Services from "@/components/Services/Services";
import { pageMetadata } from "@/lib/site";

export const generateMetadata = pageMetadata(
  "services",
  "/services",
  "website",
);

export default async function Page({ params }) {
  const { locale } = await params;
  return <Services locale={locale} />;
}
