import React from "react";
import Image from "next/image";
import Link from "next/link";
import Button from "../../Button/Button";
import { getOwnProducts } from "@/data/projects";
import { localePath } from "@/i18n/config";

/** The products Aya started herself, with the steps she took on both. */
export default function OwnProducts({ locale, t }) {
  return (
    <section aria-labelledby="own-products" className="mt-24">
      <h2
        id="own-products"
        className="font-heading text-3xl font-semibold md:text-4xl"
      >
        {t.own}
      </h2>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-darkWhite">
        {t.ownBody}
      </p>
      <ol className="mt-8 flex flex-wrap gap-x-3 gap-y-3">
        {t.ownSteps.map((step, index) => (
          <li key={step} className="flex items-center gap-3">
            {index > 0 && (
              <span
                aria-hidden="true"
                className="h-px w-5 bg-secondary sm:w-8"
              />
            )}
            <span className="font-medium">{step}</span>
          </li>
        ))}
      </ol>
      <ul className="mt-8 grid gap-5 md:grid-cols-2">
        {getOwnProducts(locale).map((project) => (
          <li key={project.slug}>
            <Link
              href={localePath(locale, `/works/${project.slug}`)}
              className="com-card group flex h-full flex-col transition-colors duration-300 hover:border-primary"
            >
              <div className="relative aspect-square overflow-hidden rounded-2xl">
                <Image
                  src={project.img}
                  alt=""
                  fill
                  placeholder="blur"
                  className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.03]"
                  sizes="(min-width: 1024px) 500px, (min-width: 768px) 45vw, 90vw"
                />
              </div>
              <div className="mt-6 flex items-start justify-between gap-4">
                <h3 className="font-heading text-2xl font-semibold">
                  {project.title}
                </h3>
                <Button />
              </div>
              <p className="mt-2 leading-relaxed text-darkWhite">
                {project.summary}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
