import Credentials from "@/components/Credentials/Credentials";
import { pageMetadata } from "@/lib/site";

export const generateMetadata = pageMetadata(
  "credentials",
  "/credentials",
  "profile",
);

export default async function Page({ params }) {
  const { locale } = await params;
  return <Credentials locale={locale} />;
}
