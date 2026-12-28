import React from "react";
import Image from "next/image";
import Link from "next/link";
import Button from "../Button/Button";
import Diagram from "./Diagram";
import ProductStory from "./ProductStory";
import { getNextProject } from "@/data/projects";
import { products } from "@/data/products";
import { localePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { siteConfig } from "@/lib/site";

/**
 * Per-project case study.
 *
 * No Reveal wrapper, on purpose. The hero sits above the fold, and GSAP is
 * loaded asynchronously — an on-load reveal there can only paint, blank, then
 * animate. Skipping it also leaves this page at zero client JavaScript.
 */
export default function ProjectDetail({ locale, project }) {
  const dictionary = getDictionary(locale);
  const t = dictionary.project;
  const absolute = (path) => `${siteConfig.url}${localePath(locale, path)}`;
  const url = absolute(`/works/${project.slug}`);
  const { need, highlights, diagrams = [] } = project.proposal;
  const product = products[project.slug];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#project`,
        name: project.title,
        inLanguage: locale,
        description: project.summary,
        url,
        ...(!project.placeholderImg && {
          image: `${siteConfig.url}${project.img.src}`,
        }),
        // Ties every project back to the Person node in the root layout, so
        // these read as one author's body of work rather than orphaned nodes.
        creator: { "@id": `${siteConfig.url}/#person` },
        keywords: project.stack.join(", "),
        ...(project.liveUrl && { sameAs: [project.liveUrl] }),
        ...(project.repoUrl && { codeRepository: project.repoUrl }),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: t.home,
            item: absolute("/"),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: dictionary.works.title,
            item: absolute("/works"),
          },
          { "@type": "ListItem", position: 3, name: project.title, item: url },
        ],
      },
    ],
  };

  const links = [
    project.liveUrl && { label: t.live, url: project.liveUrl },
    ...(project.extraLinks ?? []),
    project.repoUrl && { label: t.source, url: project.repoUrl },
  ].filter(Boolean);
  const next = getNextProject(locale, project.slug);

  return (
    <article className="page-shell py-8 md:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Link
        href={localePath(locale, "/works")}
        className="inline-flex items-center gap-2 text-darkWhite transition-colors duration-300 hover:text-white"
      >
        <span aria-hidden="true" className="rtl:-scale-x-100">
          &larr;
        </span>
        {t.back}
      </Link>

      {/* The screenshots are mostly square, so beside the title they are shown
          whole and the links still land above the fold. */}
      <header
        className={`mt-8 grid items-center gap-10 lg:gap-14 ${
          project.placeholderImg ? "" : "lg:grid-cols-2"
        }`}
      >
        <div>
          <p className="text-darkWhite">{project.category}</p>
          <h1 className="mt-3 font-heading text-4xl font-semibold leading-tight tracking-tight lg:text-5xl">
            <bdi>{project.title}</bdi>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-darkWhite">
            {project.summary}
          </p>
          {links.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-3">
              {links.map(({ label, url: href }, index) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={index === 0 ? "btn-light" : "btn-dark"}
                >
                  {/* Inside the link, so it extends the accessible name
                      rather than replacing it. */}
                  {label}
                  <span className="sr-only"> ({dictionary.common.newTab})</span>
                </a>
              ))}
            </div>
          )}
        </div>
        {!project.placeholderImg && (
          <Image
            src={project.img}
            alt={project.imageAlt}
            className="mx-auto h-auto max-h-[36rem] w-auto max-w-full rounded-3xl border-[0.5px] border-border"
            sizes="(min-width: 1024px) 540px, 92vw"
            placeholder="blur"
            priority
            fetchPriority="high"
          />
        )}
      </header>

      {/* The proposal: need, solution, highlights. */}
      <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_300px] lg:gap-16">
        <div className="space-y-12">
          <section>
            <h2 className="font-heading text-2xl font-semibold">{t.need}</h2>
            <p className="mt-4 text-xl leading-relaxed">{need}</p>
          </section>
          <section>
            <h2 className="font-heading text-2xl font-semibold">
              {t.solution}
            </h2>
            <div className="mt-4 space-y-4 text-lg leading-relaxed text-darkWhite">
              {project.overview.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        </div>

        <section>
          <h2 className="font-heading text-2xl font-semibold">{t.builtWith}</h2>
          {/* Plain list items, not links: routing a chip to a filtered /works
              would need URL state the works grid deliberately does not carry. */}
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <li
                key={item}
                className="rounded-full border-[0.5px] border-border bg-subprimary px-3 py-1 text-sm text-darkWhite"
              >
                <bdi>{item}</bdi>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="mt-16">
        <h2 className="font-heading text-2xl font-semibold">{t.highlights}</h2>
        <ul className="mt-6 grid gap-8 border-y border-border py-8 md:auto-cols-fr md:grid-flow-col md:gap-10">
          {highlights.map(([title, text]) => (
            <li key={title}>
              <h3 className="font-heading text-lg font-semibold">{title}</h3>
              <p className="mt-2 leading-relaxed text-darkWhite">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      {product && (
        <ProductStory
          product={product[locale]}
          images={product.images}
          t={dictionary.product}
        />
      )}

      {/* What got better is kept apart from how things work, so a drawing never
          claims an improvement that did not happen. */}
      {[
        [t.improvements, diagrams.filter((d) => d.improvement)],
        [t.diagrams, diagrams.filter((d) => !d.improvement), t.diagramsNote],
      ].map(
        ([heading, group, note]) =>
          group.length > 0 && (
            <section key={heading} className="mt-20">
              <h2 className="font-heading text-3xl font-semibold">{heading}</h2>
              {note && group.length === 1 && (
                <p className="mt-2 text-darkWhite">{note}</p>
              )}
              <div className="mt-6 space-y-5">
                {group.map((diagram) => (
                  <Diagram
                    key={diagram.title}
                    diagram={diagram}
                    labels={{ before: t.before, after: t.after }}
                  />
                ))}
              </div>
            </section>
          ),
      )}

      <div className="mt-20 max-w-4xl space-y-14">
        <section>
          <h2 className="font-heading text-2xl font-semibold">
            {t.contributions}
          </h2>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {project.contributions.map((contribution) => (
              <li
                key={contribution}
                className="py-4 leading-relaxed text-darkWhite"
              >
                {contribution}
              </li>
            ))}
          </ul>
        </section>

        {project.soloFeature && (
          <aside aria-labelledby="solo-feature" className="com-revcard">
            <p className="text-secondary">{t.solo}</p>
            <h2
              id="solo-feature"
              className="mt-1 font-heading text-2xl font-semibold"
            >
              {project.soloFeature.title}
            </h2>
            <p className="mt-3 leading-relaxed text-darkWhite">
              {project.soloFeature.body}
            </p>
          </aside>
        )}
      </div>

      <Link
        href={localePath(locale, `/works/${next.slug}`)}
        className="com-card group mt-20 flex items-center justify-between gap-6 transition-colors duration-300 hover:border-primary"
      >
        <span>
          <span className="block text-darkWhite">{t.next}</span>
          <span className="mt-1 block font-heading text-2xl font-semibold md:text-3xl">
            <bdi>{next.title}</bdi>
          </span>
        </span>
        <Button />
      </Link>
    </article>
  );
}
