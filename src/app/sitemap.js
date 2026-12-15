import { connectDB } from "@/lib/db";
import { projectHref } from "@/lib/portfolioProjects";
import { defaultBlogPosts, defaultProjects } from "@/lib/seedData";
import Blog from "@/models/Blog";
import Project from "@/models/Project";

export const dynamic = "force-dynamic";

const siteUrl = "https://birendrasinghdhami07.com.np";
const pages = ["/", "/about", "/projects", "/experience", "/blog", "/contact"];

export default async function sitemap() {
  let projects = defaultProjects;
  let posts = defaultBlogPosts;

  try {
    await connectDB();
    const [savedProjects, savedPosts] = await Promise.all([
      Project.find().select("title updatedAt").lean(),
      Blog.find().select("slug updatedAt publishedAt").lean(),
    ]);
    if (savedProjects.length) projects = savedProjects;
    if (savedPosts.length) posts = savedPosts;
  } catch (error) {
    console.error("Sitemap content load error:", error);
  }

  return [
    ...pages.map((path) => ({ url: siteUrl + path })),
    ...projects.map((project) => ({
      url: siteUrl + projectHref(project),
      lastModified: project.updatedAt,
    })),
    ...posts.map((post) => ({
      url: siteUrl + "/blog/" + encodeURIComponent(post.slug),
      lastModified: post.updatedAt || post.publishedAt,
    })),
  ];
}
