import en from "./en";
import ar from "./ar";

const dictionaries = { en, ar };

/** Server only: pass the strings a client component needs as props. */
export const getDictionary = (locale) => dictionaries[locale];
