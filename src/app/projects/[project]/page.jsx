import { cache } from "react";
import { notFound } from "next/navigation";
import { connectDB } from "@/lib/db";
import Project from "@/models/Project";
import { defaultProjects } from "@/lib/seedData";
import { projectHref, projectKey, projectSlug } from "@/lib/portfolioProjects";
import ProjectDetailClient from "./ProjectDetailClient";

export const dynamic = "force-dynamic";

const loadProject = cache(async (key) => {
  try {
    await connectDB();
    const projects = await Project.find().sort({ order: 1, createdAt: -1 }).lean();
    const project = projects.find((entry) => projectKey(entry) === key) ||
      projects.find((entry) => projectSlug(entry) === key);
    if (project) return project;
  } catch (error) {
    console.error("Project detail load error:", error);
  }
  return defaultProjects.find((entry) => projectKey(entry) === key);
});

export async function generateMetadata({ params }) {
  const project = await loadProject(params.project);
  if (!project) notFound();

  const title = `${project.title} | Case Study by Birendra Singh Dhami`;
  const description =
    project.description ||
    `Full stack engineering case study of ${project.title} built with ${project.tags?.join(", ")}.`;
  const ogImg = project.image || "https://birendrasinghdhami07.com.np/profile.jpeg";
  const canonical = "https://birendrasinghdhami07.com.np" + projectHref(project);

  return {
    metadataBase: new URL("https://birendrasinghdhami07.com.np"),
    title: { absolute: title },
    description: description,
    alternates: {
      canonical: canonical,
    },
    openGraph: {
      type: "article",
      url: canonical,
      title: title,
      description: description,
      images: [
        {
          url: ogImg,
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: title,
      description: description,
      images: [ogImg],
    },
  };
}

export default async function ProjectPage({ params }) {
  const project = await loadProject(params.project);
  if (!project) notFound();
  return <ProjectDetailClient project={JSON.parse(JSON.stringify(project))} />;
}
