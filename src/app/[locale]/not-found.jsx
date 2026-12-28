import NotFound from "@/components/NotFound/NotFound";
import { getDictionary } from "@/i18n/dictionaries";

// A not-found file receives no params, so both languages are passed down and
// the client component picks one from the URL.
export default function NotFoundPage() {
  return (
    <NotFound
      t={{ en: getDictionary("en").notFound, ar: getDictionary("ar").notFound }}
    />
  );
}
