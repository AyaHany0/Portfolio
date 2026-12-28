import localFont from "next/font/local";

// The files live in the repo (open licences beside them) so a build never waits
// on Google Fonts, whose reply has broken a production deploy before.
const montserrat = localFont({
  src: "../assets/fonts/montserrat-latin.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-heading",
});

const roboto = localFont({
  src: "../assets/fonts/roboto-latin.woff2",
  weight: "400 700",
  display: "swap",
  variable: "--font-body",
});

// Alexandria was drawn as the Arabic companion to Montserrat, so the two
// languages share one voice. Each Arabic font is a Latin and an Arabic file,
// joined in globals.css. The Latin half has no fallback of its own: Arial has
// Arabic letters and would be picked before the Arabic half.
//
// Not preloaded: the layout is shared, and English visitors should not download
// Arabic fonts.
const alexandriaLatin = localFont({
  src: "../assets/fonts/alexandria-latin.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-heading-latin",
  preload: false,
  adjustFontFallback: false,
});

const alexandriaArabic = localFont({
  src: "../assets/fonts/alexandria-arabic.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-heading-arabic",
  preload: false,
});

const plexLatin = localFont({
  src: [
    { path: "../assets/fonts/plex-arabic-latin-400.woff2", weight: "400" },
    { path: "../assets/fonts/plex-arabic-latin-500.woff2", weight: "500" },
    { path: "../assets/fonts/plex-arabic-latin-600.woff2", weight: "600" },
    { path: "../assets/fonts/plex-arabic-latin-700.woff2", weight: "700" },
  ],
  display: "swap",
  variable: "--font-body-latin",
  preload: false,
  adjustFontFallback: false,
});

const plexArabic = localFont({
  src: [
    { path: "../assets/fonts/plex-arabic-arabic-400.woff2", weight: "400" },
    { path: "../assets/fonts/plex-arabic-arabic-500.woff2", weight: "500" },
    { path: "../assets/fonts/plex-arabic-arabic-600.woff2", weight: "600" },
    { path: "../assets/fonts/plex-arabic-arabic-700.woff2", weight: "700" },
  ],
  display: "swap",
  variable: "--font-body-arabic",
  preload: false,
});

export const fontClasses = {
  en: `${montserrat.variable} ${roboto.variable}`,
  ar: [alexandriaLatin, alexandriaArabic, plexLatin, plexArabic]
    .map((font) => font.variable)
    .join(" "),
};
