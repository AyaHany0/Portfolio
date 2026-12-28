import React from "react";
import Reveal from "../Reveal/Reveal";
import ProjectCard from "./ProjectCard";
import WorksFilter from "./WorksFilter";
import { getProjects, techFilters, isEarlyProject } from "@/data/projects";
import { localePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { siteConfig } from "@/lib/site";

// One trigger for the whole grid, with the stagger doing the sequencing. The
// `.animate` marker used to sit on the grid wrapper, where it matched a single
// element and the stagger silently did nothing.
//
// `clearProps` matters here: the tween animates `y`, so GSAP leaves
// `transform: translate(0px, 0px)` inline on every card forever,
// which outranks any transform set from the class list. The tween's
// end state is identical to the CSS default, so clearing it is free and hands
// styling control back to the class list.
const revealGroups = [
  {
    selector: ".animate",
    start: "top 80%",
    from: { opacity: 0, y: 40 },
    to: {
      opacity: 1,
      y: 0,
      duration: 0.7,
      stagger: 0.06,
      ease: "power3.out",
      clearProps: "all",
    },
  },
];

export default function Works({ locale }) {
  const t = getDictionary(locale).works;
  const projects = getProjects(locale);

  // Static markup, so it survives filtering untouched — the client only ever
  // toggles a class, it never removes a card from the document.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: t.title,
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: project.title,
      url: `${siteConfig.url}${localePath(locale, `/works/${project.slug}`)}`,
    })),
  };

  return (
    <Reveal groups={revealGroups} className="page-shell py-10 md:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <header className="mb-10 space-y-4">
        <h1 className="font-heading text-4xl font-semibold tracking-tight md:text-6xl">
          {t.title}
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-darkWhite">
          {t.intro}
        </p>
      </header>

      {/* The cards are built here, on the server, and handed to the client
          filter as children — only the filter itself crosses the boundary. */}
      <WorksFilter
        filters={techFilters.map((filter) =>
          filter.id === "all" ? { ...filter, label: t.all } : filter,
        )}
        t={{
          filterLabel: t.filterLabel,
          status: t.status,
          early: t.early,
          earlyBody: t.earlyBody,
        }}
        items={projects.map((project) => ({
          slug: project.slug,
          tech: project.tech,
          early: isEarlyProject(project),
        }))}
      >
        {projects.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            locale={locale}
            /* First card is the LCP element. Sound only because the grid always
               renders unfiltered on load, so index 0 is guaranteed visible. */
            priority={index === 0}
          />
        ))}
      </WorksFilter>
    </Reveal>
  );
}
