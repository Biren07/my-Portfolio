import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Toaster } from "@/components/ui/toaster";
import { connectDB } from "@/lib/db";
import SEO from "@/models/SEO";
import { defaultSEO } from "@/lib/seedData";

export const dynamic = "force-dynamic";

const jsonLdData = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Birendra Singh Dhami",
    alternateName: ["Birendra Dhami", "Birendra Singh Dhami Developer"],
    jobTitle: "Full Stack Developer",
    url: "https://birendrasinghdhami07.com.np",
    image: "https://birendrasinghdhami07.com.np/profile.jpeg",
    worksFor: [
      {
        "@type": "Organization",
        name: "Yuganta Tech (Digital Growth Agency)",
        url: "https://www.yugantatech.com/",
        location: "Australia (Remote)",
      },
      {
        "@type": "Organization",
        name: "JavTech Infosys Pvt. Ltd.",
        url: "https://javtechinfosys.com/",
        location: "Sanepa, Lalitpur, Nepal",
      },
    ],
    alumniOf: {
      "@type": "Organization",
      name: "Anubhabi Technologies Pvt. Ltd.",
      url: "https://www.anubhabi.com/",
      location: "Koteshwor, Kathmandu, Nepal",
    },
    sameAs: [
      "https://www.facebook.com/share/1B9EAuN8Wx/",
      "https://www.linkedin.com/in/birendra-c-ingh-dhami-6264b7279",
      "https://github.com/Biren07",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Sanepa, Lalitpur",
      addressRegion: "Bagmati Province",
      addressCountry: "Nepal",
    },
    email: "dhamib610@gmail.com",
    telephone: "+9779841355789",
    knowsAbout: [
      "React",
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JavaScript",
      "TypeScript",
      "REST APIs",
      "Tailwind CSS",
      "Laravel",
      "PHP",
      "Full Stack Web Development",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Birendra Singh Dhami Portfolio",
    url: "https://birendrasinghdhami07.com.np",
    publisher: {
      "@type": "Person",
      name: "Birendra Singh Dhami",
    },
  },
];

export async function generateMetadata() {
  let seo = defaultSEO;
  try {
    await connectDB();
    const dbSeo =
      await SEO.findOne({ page: "home" });
    if (dbSeo) seo = dbSeo;
  } catch (err) {
    console.error("Layout dynamic SEO error:", err);
  }

  const canonical = seo.canonicalUrl || "https://birendrasinghdhami07.com.np";
  const ogImg =
    seo.ogImage || "https://birendrasinghdhami07.com.np/profile.jpeg";
  const title = seo.title || defaultSEO.title;
  const description = seo.description || defaultSEO.description;
  const isNoindex = seo.robots && seo.robots.includes("noindex");
  const isNofollow = seo.robots && seo.robots.includes("nofollow");

  return {
    metadataBase: new URL(canonical),
    title: {
      default: title,
      template: "%s | Birendra Singh Dhami",
    },
    description: description,
    keywords: seo.keywords || defaultSEO.keywords,
    authors: [{ name: "Birendra Singh Dhami", url: canonical }],
    creator: "Birendra Singh Dhami",
    publisher: "Birendra Singh Dhami",
    robots: {
      index: !isNoindex,
      follow: !isNofollow,
      googleBot: {
        index: !isNoindex,
        follow: !isNofollow,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    alternates: {
      canonical: canonical,
    },
    icons: {
      icon: "/portfolio/profile-photo.jpg",
      shortcut: "/portfolio/profile-photo.jpg",
      apple: "/portfolio/profile-photo.jpg",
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

export const viewport = {
  themeColor: "#7c3aed",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
        />
      </head>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <Toaster />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
