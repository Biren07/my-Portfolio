import { connectDB } from "@/lib/db";
import SEO from "@/models/SEO";
import { defaultPageSEO } from "@/lib/seedData";
import BlogPageClient from "./BlogPageClient";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  let seo = defaultPageSEO.blog;
  try {
    await connectDB();
    const dbSeo = await SEO.findOne({ page: "blog" });
    if (dbSeo) seo = dbSeo;
  } catch (err) {
    console.error("Blog dynamic SEO load error:", err);
  }

  const canonical = seo.canonicalUrl || "https://birendrasinghdhami07.com.np/blog";
  const ogImg = seo.ogImage || "https://birendrasinghdhami07.com.np/profile.jpeg";
  const title = seo.title || defaultPageSEO.blog.title;
  const description = seo.description || defaultPageSEO.blog.description;
  const isNoindex = seo.robots && seo.robots.includes("noindex");
  const isNofollow = seo.robots && seo.robots.includes("nofollow");

  return {
    metadataBase: new URL(canonical),
    title: { absolute: title },
    description: description,
    keywords: seo.keywords || defaultPageSEO.blog.keywords,
    alternates: {
      canonical: canonical,
    },
    robots: {
      index: !isNoindex,
      follow: !isNofollow,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: canonical,
      siteName: "Birendra Singh Dhami Portfolio",
      title: seo.ogTitle || title,
      description: seo.ogDescription || description,
      images: [
        {
          url: ogImg,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.ogTitle || title,
      description: seo.ogDescription || description,
      images: [ogImg],
    },
  };
}

export default function BlogPage() {
  return <BlogPageClient />;
}
