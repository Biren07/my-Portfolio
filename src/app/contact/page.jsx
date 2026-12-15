import { connectDB } from "@/lib/db";
import SEO from "@/models/SEO";
import { defaultPageSEO } from "@/lib/seedData";
import ContactPageClient from "./ContactPageClient";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  let seo = defaultPageSEO.contact;
  try {
    await connectDB();
    const dbSeo = await SEO.findOne({ page: "contact" });
    if (dbSeo) seo = dbSeo;
  } catch (err) {
    console.error("Contact dynamic SEO load error:", err);
  }

  const canonical = seo.canonicalUrl || "https://birendrasinghdhami07.com.np/contact";
  const ogImg = seo.ogImage || "https://birendrasinghdhami07.com.np/profile.jpeg";
  const title = seo.title || defaultPageSEO.contact.title;
  const description = seo.description || defaultPageSEO.contact.description;
  const isNoindex = seo.robots && seo.robots.includes("noindex");
  const isNofollow = seo.robots && seo.robots.includes("nofollow");

  return {
    metadataBase: new URL(canonical),
    title: { absolute: title },
    description: description,
    keywords: seo.keywords || defaultPageSEO.contact.keywords,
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

export default function ContactPage({ searchParams }) {
  return <ContactPageClient engagement={searchParams?.engagement} />;
}
