import {
  Alexandria,
  IBM_Plex_Sans_Arabic,
  Montserrat,
  Roboto,
} from "next/font/google";

// Replaces the render-blocking Google Fonts @import that index.css used to carry.
const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-heading",
});

// The declared set was wrong in both directions: 100, 300 and 900 are never used
// anywhere, italics are used nowhere at all, and 600 — which `font-semibold`
// asks for 25 times — was missing, so the browser had to synthesise it.
const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-body",
});

// Alexandria was drawn as the Arabic companion to Montserrat, so the two
// languages share one voice. Not preloaded: the layout is shared, and English
// visitors should not download Arabic fonts.
const alexandria = Alexandria({
  subsets: ["arabic", "latin"],
  display: "swap",
  variable: "--font-heading",
  preload: false,
});

const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-body",
  preload: false,
});

export const fontClasses = {
  en: `${montserrat.variable} ${roboto.variable}`,
  ar: `${alexandria.variable} ${plexArabic.variable}`,
};
