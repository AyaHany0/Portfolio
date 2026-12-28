import { notFound } from "next/navigation";

// Any unknown address inside a language, so it gets the site's own 404 page.
export default function CatchAll() {
  notFound();
}
