import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { projects, getProject, getAdjacentProjects } from "@/lib/projects";
import ProjectView from "./ProjectView";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.title} — Rafaela Neves`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const { next, prev } = getAdjacentProjects(slug);

  return <ProjectView project={project} next={next} prev={prev} />;
}
