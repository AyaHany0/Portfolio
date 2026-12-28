import React from "react";
import Image from "next/image";
import Link from "next/link";
import Button from "../../Button/Button";
import { getFeaturedProjects, projects } from "@/data/projects";
import { localePath } from "@/i18n/config";

/**
 * Selected work. The columns alternate 7/5 then 5/7, so the two rows read as a
 * composition rather than a uniform grid; the image height is fixed so a row
 * stays level whatever the column widths are.
 */
export default function FeaturedWork({ locale, t }) {
  return (
    <section aria-labelledby="selected-work" className="mt-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2
          id="selected-work"
          className="font-heading text-3xl font-semibold md:text-4xl"
        >
          {t.selected}
        </h2>
        <Link
          href={localePath(locale, "/works")}
          className="text-darkWhite underline decoration-primary underline-offset-8 transition-colors hover:text-white hover:decoration-white"
        >
          {t.all.replace("{count}", projects.length)}
        </Link>
      </div>

      <ul className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
        {getFeaturedProjects(locale).map((project, index) => (
          <li
            key={project.slug}
            className={
              index % 4 === 0 || index % 4 === 3
                ? "lg:col-span-7"
                : "lg:col-span-5"
            }
          >
            <Link
              href={localePath(locale, `/works/${project.slug}`)}
              className="com-card group flex h-full flex-col transition-colors duration-300 hover:border-primary"
            >
              <div className="relative h-64 overflow-hidden rounded-2xl sm:h-80 lg:h-[22rem]">
                <Image
                  src={project.img}
                  alt=""
                  fill
                  placeholder="blur"
                  className="object-cover object-top transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.03]"
                  sizes="(min-width: 1024px) 620px, (min-width: 768px) 45vw, 90vw"
                />
              </div>
              <div className="mt-6 flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-darkWhite">{project.category}</p>
                    <h3 className="mt-1 font-heading text-2xl font-semibold">
                      {project.title}
                    </h3>
                  </div>
                  <Button />
                </div>
                <p className="mt-3 leading-relaxed text-darkWhite">
                  {project.summary}
                </p>
                <p className="mt-auto pt-5 font-medium text-white">
                  {project.proof}
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
