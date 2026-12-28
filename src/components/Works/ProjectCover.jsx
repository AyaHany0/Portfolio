import React from "react";

/** Typographic cover for back-end projects, which have no screen to capture. */
export default function ProjectCover({ project }) {
  return (
    <div
      aria-hidden="true"
      dir="ltr"
      className="flex h-full flex-col justify-end bg-card-reverseDark p-5 font-heading text-2xl font-semibold leading-snug text-primary transition-colors duration-300 group-hover:text-white"
    >
      {project.stack.slice(0, 3).map((item) => (
        <span key={item}>{item}</span>
      ))}
    </div>
  );
}
