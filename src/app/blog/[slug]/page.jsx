import { cache } from "react";
import { notFound } from "next/navigation";
import { connectDB } from "@/lib/db";
import Blog from "@/models/Blog";
import { defaultBlogPosts } from "@/lib/seedData";
import BlogPostClient from "./BlogPostClient";

export const dynamic = "force-dynamic";

const loadPost = cache(async (slug) => {
  try {
    await connectDB();
    const post = await Blog.findOne({ slug }).lean();
    if (post) return post;
  } catch (error) {
    console.error("Blog detail load error:", error);
  }
  return defaultBlogPosts.find((post) => post.slug === slug);
});

export async function generateMetadata({ params }) {
  const post = await loadPost(params.slug);
  if (!post) notFound();

  const title = `${post.title} | Birendra Singh Dhami`;
  const description = post.summary || "Technical article by Full Stack Developer Birendra Singh Dhami.";
  const ogImg = post.coverImage || "https://birendrasinghdhami07.com.np/profile.jpeg";
  const canonical = `https://birendrasinghdhami07.com.np/blog/${encodeURIComponent(post.slug)}`;

  return {
    metadataBase: new URL("https://birendrasinghdhami07.com.np"),
    title: { absolute: title },
    description: description,
    keywords: post.tags || ["Next.js", "React", "MongoDB", "Full Stack"],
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
          alt: post.title,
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

export default async function BlogPostPage({ params }) {
  const post = await loadPost(params.slug);
  if (!post) notFound();
  return <BlogPostClient key={post.slug} post={JSON.parse(JSON.stringify(post))} />;
}
