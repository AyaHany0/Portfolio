import React from "react";
import { getDictionary } from "@/i18n/dictionaries";

export default function Articles({ locale }) {
  return <div>{getDictionary(locale).blog.articles}</div>;
}
