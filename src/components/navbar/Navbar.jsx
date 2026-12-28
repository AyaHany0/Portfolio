"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import logo from "../../assets/logo.png";
import { localePath, stripLocale } from "@/i18n/config";

const links = [
  ["/", "home"],
  ["/about", "about"],
  ["/works", "works"],
  ["/contact", "contact"],
];

export default function Navbar({ locale, t, logoAlt }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };
  const pathname = stripLocale(usePathname());
  const otherLocale = locale === "ar" ? "en" : "ar";

  // Case studies live under /works, so the section stays marked while reading one.
  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-[#121212]/90 backdrop-blur-md">
      <nav
        aria-label={t.main}
        className="page-shell flex flex-col md:flex-row items-center py-2 justify-between font-heading"
      >
        <div className="flex justify-between items-center w-full md:w-auto">
          <Link href={localePath(locale, "/")}>
            <Image
              src={logo}
              alt={logoAlt}
              className="w-[100px] h-auto"
              priority
            />
          </Link>

          <button
            type="button"
            className="md:hidden cursor-pointer p-3"
            onClick={toggleMenu}
            aria-label={menuOpen ? t.closeMenu : t.openMenu}
            aria-expanded={menuOpen}
          >
            {/* Menu Icon */}
            <div
              className={`w-6 h-0.5 bg-white mb-1 transition-transform duration-300 ${
                menuOpen ? "rotate-45 translate-y-2" : ""
              }`}
            ></div>
            <div
              className={`w-6 h-0.5 bg-white transition-opacity duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            ></div>
            <div
              className={`w-6 h-0.5 bg-white mt-1 transition-transform duration-300 ${
                menuOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            ></div>
          </button>
        </div>

        {/* Menu: animates height/opacity on mobile; `md:contents` drops the
          wrappers on desktop so links and button stay direct flex children */}
        <div
          className={`grid w-full md:contents transition-all duration-500 ease-in-out ${
            menuOpen
              ? "grid-rows-[1fr] opacity-100 visible"
              : "grid-rows-[0fr] opacity-0 invisible md:opacity-100 md:visible"
          }`}
        >
          <div
            className={`overflow-hidden md:contents flex flex-col items-center transition-transform duration-500 ease-in-out ${
              menuOpen ? "translate-y-0" : "-translate-y-3 md:translate-y-0"
            }`}
          >
            <div className="w-full md:flex md:items-center justify-between md:w-auto">
              {/* Menu Items */}
              <ul className="flex flex-col md:flex-row items-center  md:bg-transparent shadow-md md:shadow-none gap-4 w-full md:w-auto md:ms-4">
                {links.map(([href, key]) => (
                  <li key={href} className="p-3 text-base">
                    <Link
                      href={localePath(locale, href)}
                      onClick={() => setMenuOpen(false)}
                      aria-current={isActive(href) ? "page" : undefined}
                      className={`underline-offset-8 decoration-secondary decoration-2 transition-colors hover:text-white ${
                        isActive(href)
                          ? "text-white underline"
                          : "text-darkWhite"
                      }`}
                    >
                      {t[key]}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 mb-2 flex items-center gap-6 md:my-0 md:ms-8">
              {/* A full page load on purpose: the language, direction and fonts
                  belong to the root layout. */}
              <a
                href={localePath(otherLocale, pathname)}
                lang={otherLocale}
                hrefLang={otherLocale}
                className={`text-darkWhite transition-colors hover:text-white ${
                  // The English fonts have no Arabic letters.
                  otherLocale === "ar"
                    ? "font-['Segoe_UI',Tahoma,sans-serif]"
                    : ""
                }`}
              >
                {t.switchTo}
              </a>
              <Link
                href={localePath(locale, "/contact")}
                onClick={() => setMenuOpen(false)}
                className="btn-dark !py-2"
              >
                {t.talk}
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
