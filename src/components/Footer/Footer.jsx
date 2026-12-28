import React from "react";
import Image from "next/image";
import Link from "next/link";
import logo from "../../assets/logo.png";
import { siteConfig } from "@/lib/site";
import { localePath } from "@/i18n/config";

const links = ["works", "about", "services", "credentials", "contact"];

const linkClass = "text-darkWhite transition-colors hover:text-white";

export default function Footer({ locale, t }) {
  return (
    <footer className="mt-24 border-t border-border">
      <div className="page-shell flex flex-col gap-10 py-12 md:flex-row md:justify-between">
        <div className="space-y-4">
          <Image
            src={logo}
            alt={t.common.logoAlt}
            className="h-auto w-[100px]"
          />
          <a
            href={`mailto:${siteConfig.email}`}
            className={`block ${linkClass}`}
          >
            {siteConfig.email}
          </a>
        </div>
        <nav aria-label={t.nav.footer}>
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {links.map((key) => (
              <li key={key}>
                <Link
                  href={localePath(locale, `/${key}`)}
                  className={linkClass}
                >
                  {t.nav[key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="flex gap-8">
          {[
            ["GitHub", siteConfig.github],
            ["LinkedIn", siteConfig.linkedin],
          ].map(([label, href]) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                {label}
                <span className="sr-only"> ({t.common.newTab})</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="page-shell pb-8 text-sm text-primary">
        &copy; {new Date().getFullYear()} {t.name}
      </p>
    </footer>
  );
}
