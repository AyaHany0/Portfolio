import React from "react";
import Image from "next/image";
import Link from "next/link";
import profile from "../../../assets/profile.webp";
import { siteConfig } from "@/lib/site";
import { localePath } from "@/i18n/config";

export default function Hero({ locale, t, common, name }) {
  return (
    <section className="grid items-center gap-10 py-10 md:grid-cols-[1fr_auto] md:gap-12 md:py-16 lg:gap-20 lg:py-20">
      <div>
        <p className="text-lg text-darkWhite">{t.eyebrow}</p>
        <h1 className="mt-4 font-heading text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
          {t.titleStart} <span className="text-secondary">{t.titleAccent}</span>
          .
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-darkWhite">
          {t.body}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={localePath(locale, "/works")} className="btn-light">
            {t.cta}
          </Link>
          <a href={siteConfig.cv} download className="btn-dark">
            {common.downloadCv}
          </a>
        </div>
      </div>

      {/* The source is 345px square, so the frame never asks for more. */}
      <div className="w-full max-w-[280px] overflow-hidden rounded-ee-[4rem] rounded-ss-[4rem] bg-card-blue lg:max-w-[345px]">
        <Image
          src={profile}
          alt={name}
          className="h-auto w-full"
          sizes="(min-width: 1024px) 345px, 280px"
          priority
        />
      </div>
    </section>
  );
}
