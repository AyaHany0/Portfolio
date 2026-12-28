import Home from "@/components/Home/Home";

export default async function HomePage({ params }) {
  const { locale } = await params;
  return <Home locale={locale} />;
}
