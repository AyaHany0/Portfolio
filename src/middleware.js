import { NextResponse } from "next/server";

// Arabic lives under /ar. English keeps the addresses the site always had, and
// is rewritten to the internal /en segment. No language detection on purpose:
// a visitor or a crawler always gets the language of the URL they asked for.
export function middleware(request) {
  const { pathname } = request.nextUrl;
  const url = request.nextUrl.clone();

  if (pathname === "/ar" || pathname.startsWith("/ar/")) {
    return NextResponse.next();
  }

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  url.pathname = `/en${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Files (anything with a dot), Next internals and the social image.
  matcher: ["/((?!_next|opengraph-image|.*\\..*).*)"],
};
