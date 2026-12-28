import { notFound } from "next/navigation";
import ProjectDetail from "@/components/Project/ProjectDetail";
import { projects, getProject } from "@/data/projects";
import { getDictionary } from "@/i18n/dictionaries";
import { buildMetadata } from "@/lib/site";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const project = getProject(locale, slug);

  if (!project) {
    return {
      title: getDictionary(locale).project.notFound,
      robots: { index: false, follow: false },
    };
  }

  return buildMetadata({
    locale,
    title: project.title,
    description: project.summary,
    path: `/works/${project.slug}`,
    type: "article",
  });
}

export default async function ProjectPage({ params }) {
  const { locale, slug } = await params;
  const project = getProject(locale, slug);

  // Unknown slugs reach this page on purpose: blocking them with
  // `dynamicParams` would skip the localized not-found page.
  if (!project) notFound();

  return <ProjectDetail locale={locale} project={project} />;
}
