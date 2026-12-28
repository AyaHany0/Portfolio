"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { localePath } from "@/i18n/config";

/**
 * The bouncing "404" was a GSAP tween, which meant this route pulled in the
 * whole animation library and had to be a Client Component. As a CSS keyframe it
 * costs nothing and starts before the first paint instead of flashing. It is a
 * Client Component only to read the language from the URL. See `.drop-bounce` in globals.css.
 */
const NotFound = ({ t }) => {
  const locale = /^\/ar(\/|$)/.test(usePathname()) ? "ar" : "en";
  const { text, home } = t[locale];

  return (
    <div className="flex flex-col justify-center items-center h-screen gap-8">
      {/* 404 Header Animation */}
      <h1 className="font-heading text-9xl flex gap-2" dir="ltr">
        <span className="inline-block drop-bounce">4</span>
        <span className="inline-block drop-bounce">0</span>
        <span className="inline-block drop-bounce">4</span>
      </h1>
      {/* Message */}
      <div className="text-xl">
        <span>
          {text}{" "}
          <u className="cursor-pointer text-secondary">
            <Link href={localePath(locale, "/")}>{home}</Link>
          </u>
        </span>
      </div>
    </div>
  );
};

export default NotFound;
