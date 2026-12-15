export const defaultProfile = {
  username: "admin",
  name: "Birendra Singh Dhami",
  title: "Full Stack Developer",
  headline: "I build web apps with React and Next.js, and design the Node.js APIs and databases behind them.",
  bio: "I'm Birendra, a full-stack developer from Lalitpur. I've been at JavTech Infosys for the past year, building client projects with React, Next.js, Node.js and NestJS — e-commerce stores, a job portal, and SaaS dashboards among them. I also work remotely with a team in Australia, so I usually overlap a few hours with their day. I try to write simple, well-structured code that teammates can easily read and build on.",
  company: "JavTech Infosys",
  location: "Lalitpur, Nepal",
  email: "dhamib610@gmail.com",
  phone: "+9779841355789",
  roles: [
    "Full Stack Developer",
    "MERN Stack Engineer",
    "React & Next.js Specialist",
    "Node.js & API Builder",
  ],
  stats: {
    yearsExperience: "2+",
    shippedProjects: "6+",
    location: "Lalitpur, Nepal",
  },
  socialLinks: {
    github: "https://github.com/Biren07",
    linkedin: "https://www.linkedin.com/in/birendra-c-ingh-dhami-6264b7279",
    facebook: "https://www.facebook.com/share/1B9EAuN8Wx/",
    email: "mailto:dhamib610@gmail.com",
  },
  profileImage: "/portfolio/profile-photo.jpg",
  resume: "/Birendra_Singh_Dhami_Resume_Company.pdf",
};

export const defaultProjects = [
  {
    title: "Multi-Tenant Vehicle Rental SaaS",
    category: "SaaS",
    role: "Full Stack Architect",
    description:
      "A multi-tenant vehicle rental and fleet management SaaS platform with role-based tenant dashboards, QR-coded vehicle identity, and automated booking workflows.",
    problem:
      "Vehicle rental agencies relied on spreadsheets and manual phone logs to track fleet availability, bookings, and multi-branch staff permissions, causing double bookings and revenue leakage.",
    solution:
      "Engineered a multi-tenant SaaS architecture with Next.js, NestJS, Prisma, and PostgreSQL. Implemented JWT & Passport role-based access control, QR code vehicle verification, Cloudinary media uploads, and Swagger-documented REST APIs.",
    metrics: [
      { label: "Architecture", value: "Multi-Tenant" },
      { label: "API Docs", value: "Swagger / OpenAPI" },
      { label: "Security", value: "RBAC + Throttler" },
    ],
    image: "/projects/rental-saas.jpg",
    tags: ["Next.js", "NestJS", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS"],
    demoUrl: "https://rental-saas-hazel.vercel.app/",
    githubUrl: "https://github.com/Biren07/rental-saas",
    featured: true,
    accentColor: "from-blue-600 via-indigo-500 to-cyan-500",
  },
  {
    title: "New Bishwakarma Sun Chadi Pasal",
    category: "Ecommerce",
    role: "Lead Full Stack Architect",
    description:
      "A high-performance jewelry storefront with daily live bullion rates, catalog browsing, and WhatsApp inquiry integration.",
    problem:
      "Traditional jewelry businesses in Nepal face fluctuating gold and silver rates, requiring manual updates and paper catalogs, which led to missed sales and slow customer response times.",
    solution:
      "Engineered an automated real-time rate sync system with Next.js 14 App Router, dynamic server caching, responsive jewelry filters, and a direct 1-click WhatsApp quote generator for immediate closures.",
    metrics: [
      { label: "Page Load Speed", value: "850ms" },
      { label: "Mobile Traffic", value: "75%+" },
      { label: "Lighthouse Score", value: "98/100" },
    ],
    image: "/projects/gold.png",
    tags: ["Next.js", "React", "Tailwind CSS", "MongoDB", "E-Commerce"],
    demoUrl: "https://bishwakarma-sun-chadi-pasal-vzpo-livid.vercel.app/",
    githubUrl: "https://github.com/Biren07",
    featured: true,
    accentColor: "from-amber-500 via-yellow-500 to-amber-600",
  },
  {
    title: "ShopNest Multi-Vendor Marketplace",
    category: "Ecommerce",
    role: "Full Stack Engineer & Payment Specialist",
    description:
      "An end-to-end multi-vendor marketplace where customers buy from verified merchants with Khalti digital wallet integration.",
    problem:
      "Independent vendors lacked an accessible digital storefront to sell products, manage real-time inventory, and process local Nepali digital payments securely.",
    solution:
      "Built a secure multi-tenant architecture with Node.js, Express, and React. Integrated verified Khalti payment gateway webhooks, role-based merchant dashboards, and JWT authentication.",
    metrics: [
      { label: "Payment Success Rate", value: "99.8%" },
      { label: "Catalog Capacity", value: "10,000+ SKUs" },
      { label: "Checkout Time", value: "< 45s" },
    ],
    image: "/projects/Screenshot 2025-10-10 210817.png",
    tags: ["React", "Tailwind", "Node.js", "Khalti", "MongoDB", "Express"],
    demoUrl: "https://shop-nest-kappa.vercel.app/",
    githubUrl: "https://github.com/Biren07/ShopNest.git",
    featured: true,
    accentColor: "from-emerald-500 via-teal-500 to-cyan-600",
  },
  {
    title: "DreamDock Job Portal",
    category: "Job Portal",
    role: "Full Stack Developer",
    description:
      "An intelligent recruitment platform connecting tech talent with employers through automated résumé screening and applicant tracking.",
    problem:
      "Job seekers struggled with cluttered job boards, while HR recruiters were overwhelmed by unstructured email PDF applications without filtering or status tracking.",
    solution:
      "Designed an intuitive applicant tracking dashboard with custom keyword-based filtering, clean résumé preview modal, and automated email application notifications.",
    metrics: [
      { label: "Application Flow", value: "Instant 1-Click" },
      { label: "Search Latency", value: "< 120ms" },
      { label: "Recruiter Time Saved", value: "40%" },
    ],
    image: "/projects/job.png",
    tags: ["React", "Tailwind", "Node.js", "Express", "MongoDB", "AI"],
    demoUrl: "https://job-portal-website-2025.vercel.app/",
    githubUrl: "https://github.com/Biren07/Job-Portal-Website-2025.git",
    featured: true,
    accentColor: "from-purple-500 via-indigo-500 to-pink-500",
  },
  {
    title: "Kisan Agrovet Agriculture Portal",
    category: "Agriculture & ERP",
    role: "Full Stack Engineer",
    description:
      "An agriculture inventory and advisory ERP platform built for agrovet suppliers, retailers, and modern farmers in Nepal.",
    problem:
      "Agrovet shops suffered from seasonal stockouts, expired fertilizers/pesticides, and lack of accessible diagnostic guides for local farmers.",
    solution:
      "Constructed a structured inventory tracking database with low-stock alerts, crop disease diagnostic guides, and a bilingual Nepali-English responsive interface.",
    metrics: [
      { label: "Stock Accuracy", value: "99.5%" },
      { label: "Farmer Engagement", value: "Daily Active" },
      { label: "API Response", value: "95ms" },
    ],
    image: "/projects/agrovet.png",
    tags: ["React", "Tailwind CSS", "Node.js", "MongoDB", "REST API"],
    demoUrl: "",
    githubUrl:
      "https://github.com/Biren07/Kisan-Agrovet-Agriculture-Nepal-2025.git",
    featured: false,
    accentColor: "from-green-500 via-emerald-600 to-teal-600",
  },
  {
    title: "News Portal Website",
    category: "News & Media",
    role: "Frontend & Performance Engineer",
    description:
      "A high-throughput news publishing web app delivering breaking news with instant category filtering and optimized image delivery.",
    problem:
      "Heavy ad scripts and unoptimized images caused high bounce rates on mobile networks during peak breaking news traffic.",
    solution:
      "Built with responsive React layouts, optimized image CDN pipelines, and structured categorization for rapid browsing under constrained bandwidth.",
    metrics: [
      { label: "First Contentful Paint", value: "0.6s" },
      { label: "Mobile Bounce Rate", value: "-35%" },
      { label: "Traffic Throughput", value: "50k+ Visits" },
    ],
    image: "/projects/news.png",
    tags: ["React", "Tailwind CSS", "Express.js", "MongoDB", "News API"],
    demoUrl: "",
    githubUrl: "https://github.com/Biren07/News-Portal-Website-2025.git",
    featured: false,
    accentColor: "from-blue-500 via-indigo-600 to-purple-600",
  },
];

export const defaultSkills = [
  // Frontend
  {
    name: "React.js",
    category: "frontend",
    icon: "react",
    role: "Primary Framework",
    badge: "Production Grade",
  },
  {
    name: "Next.js",
    category: "frontend",
    icon: "nextjs",
    role: "SSR / App Router",
    badge: "Production Grade",
  },
  {
    name: "JavaScript (ES6+)",
    category: "frontend",
    icon: "javascript",
    role: "Core Language",
    badge: "Daily Driver",
  },
  {
    name: "TypeScript",
    category: "frontend",
    icon: "typescript",
    role: "Type Safety",
    badge: "Active Use",
  },
  {
    name: "Tailwind CSS",
    category: "frontend",
    icon: "css",
    role: "Styling & UI Systems",
    badge: "Daily Driver",
  },
  {
    name: "HTML5 & CSS3",
    category: "frontend",
    icon: "html",
    role: "Semantic Layouts",
    badge: "Foundation",
  },

  // Backend
  {
    name: "Node.js",
    category: "backend",
    icon: "nodejs",
    role: "Runtime & Microservices",
    badge: "Production Grade",
  },
  {
    name: "Express.js",
    category: "backend",
    icon: "express",
    role: "RESTful Endpoints",
    badge: "Production Grade",
  },
  {
    name: "NestJS",
    category: "backend",
    icon: "nestjs",
    role: "Enterprise Architecture",
    badge: "Modular Backend",
  },
  {
    name: "Python",
    category: "backend",
    icon: "python",
    role: "Scripting & Automation",
    badge: "Proficient",
  },
  {
    name: "Java",
    category: "backend",
    icon: "java",
    role: "OOP Fundamentals",
    badge: "Academic / Core",
  },

  // Database
  {
    name: "MongoDB & Mongoose",
    category: "database",
    icon: "mongodb",
    role: "NoSQL Data Modeling",
    badge: "Production Grade",
  },
  {
    name: "PostgreSQL & SQL",
    category: "database",
    icon: "postgresql",
    role: "Relational Schemas",
    badge: "Production Grade",
  },
  {
    name: "Firebase",
    category: "database",
    icon: "firebase",
    role: "Auth & Realtime DB",
    badge: "Integration",
  },

  // Tools & DevOps
  {
    name: "Git",
    category: "tools",
    icon: "git",
    role: "Version Control",
    badge: "Daily Driver",
  },
  {
    name: "GitHub",
    category: "tools",
    icon: "github",
    role: "CI/CD & Collaboration",
    badge: "Daily Driver",
  },
  {
    name: "Docker",
    category: "tools",
    icon: "docker",
    role: "Containerization",
    badge: "Deployment",
  },
  {
    name: "VS Code",
    category: "tools",
    icon: "vscode",
    role: "IDE & Dev Environment",
    badge: "Configured",
  },
];

export const defaultCertificates = [
  {
    title: "MERN Stack Professional Certification",
    issuer: "Full Stack Web Development Academy",
    category: "Full Stack / MERN",
    fileUrl: "/certificate/Mern stack certificate.pdf",
    description:
      "Comprehensive full-stack certification covering MongoDB, Express.js, React 18, Node.js, authentication architecture, and real-time API integrations.",
    skills: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "Socket.IO",
    ],
    accentColor: "from-primary via-purple-500 to-pink-500",
    badgeColor: "bg-primary/15 text-primary border-primary/30",
    date: "Verified Credential",
  },
  {
    title: "Laravel & PHP Backend Certification",
    issuer: "Professional Web Engineering Institute",
    category: "Backend / PHP",
    fileUrl: "/certificate/Laravel certifiacate.pdf",
    description:
      "Advanced backend engineering certification focused on Laravel MVC architecture, Eloquent ORM, MySQL database schema design, and secure API endpoints.",
    skills: [
      "PHP",
      "Laravel",
      "MySQL",
      "MVC Architecture",
      "RESTful APIs",
      "Authentication",
    ],
    accentColor: "from-rose-500 via-red-500 to-amber-500",
    badgeColor: "bg-rose-500/15 text-rose-400 border-rose-500/30",
    date: "Verified Credential",
  },
  {
    title: "Web Developer Internship Certificate",
    issuer: "Anubhabi Technologies Pvt. Ltd. (Koteshwor, Kathmandu)",
    category: "Web Development / Internship",
    fileUrl: "/certificate/internship certificate.jpg",
    description:
      "Completed hands-on Web Development internship at Anubhabi Technologies Pvt. Ltd. (Koteshwor, Kathmandu), engineering responsive web applications, backend APIs, and collaborative Agile systems.",
    skills: [
      "Full Stack Dev",
      "Web Development",
      "REST APIs",
      "Git / GitHub",
      "Agile",
    ],
    accentColor: "from-emerald-500 via-teal-500 to-cyan-500",
    badgeColor: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    date: "Verified Internship",
  },
];

export const defaultSEO = {
  page: "home",
  title: "Birendra Singh Dhami | Full Stack Developer & MERN Specialist",
  description:
    "Birendra Singh Dhami is a Full Stack Developer & MERN Stack Specialist from Nepal specializing in React, Next.js, Node.js, Express.js, MongoDB and modern web applications.",
  keywords: [
    "Birendra Singh Dhami",
    "Birendra Singh Dhami Developer",
    "Full Stack Developer Nepal",
    "MERN Stack Developer Nepal",
    "React Developer Nepal",
    "Next.js Developer Nepal",
    "Node.js Developer Nepal",
    "JavaScript Developer Nepal",
    "TypeScript Developer Nepal",
    "Freelance Web Developer Nepal",
    "Remote Full Stack Developer",
    "JavTech Infosys",
  ],
  canonicalUrl: "https://birendrasinghdhami07.com.np",
  ogImage: "https://birendrasinghdhami07.com.np/profile.jpeg",
  ogTitle: "Birendra Singh Dhami | Full Stack Developer & MERN Specialist",
  ogDescription:
    "Birendra Singh Dhami is a Full Stack Developer from Nepal specializing in React, Next.js, Node.js, Express.js, MongoDB and modern web applications.",
  robots: "index, follow",
};

export const defaultPageSEO = {
  home: {
    ...defaultSEO,
    page: "home",
  },
  about: {
    page: "about",
    title: "About Birendra Singh Dhami | Full Stack Developer & Engineer",
    description:
      "Learn more about Birendra Singh Dhami, a Nepal-based Full Stack Developer specializing in React, Next.js, Node.js, and modern distributed systems.",
    keywords: [
      "About Birendra Singh Dhami",
      "Full Stack Engineer Nepal",
      "MERN Developer Profile",
      "Software Engineer Lalitpur",
      "JavTech Infosys Developer",
    ],
    canonicalUrl: "https://birendrasinghdhami07.com.np/about",
    ogImage: "https://birendrasinghdhami07.com.np/profile.jpeg",
    ogTitle: "About Birendra Singh Dhami | Full Stack Developer",
    ogDescription:
      "Full stack engineering journey, tech stack, and career background.",
    robots: "index, follow",
  },
  projects: {
    page: "projects",
    title: "Projects & Engineering Case Studies | Birendra Singh Dhami",
    description:
      "Explore real-world full-stack web applications, eCommerce systems, job portals, and ERP solutions engineered by Birendra Singh Dhami with React, Next.js, Node.js, and MongoDB.",
    keywords: [
      "Birendra Projects",
      "MERN Stack Projects",
      "Next.js Portfolio",
      "Full Stack Case Studies",
      "Web Development Nepal",
    ],
    canonicalUrl: "https://birendrasinghdhami07.com.np/projects",
    ogImage: "https://birendrasinghdhami07.com.np/profile.jpeg",
    ogTitle: "Projects & Case Studies | Birendra Singh Dhami",
    ogDescription:
      "Production-ready MERN & Next.js applications engineered by Birendra Singh Dhami.",
    robots: "index, follow",
  },
  experience: {
    page: "experience",
    title: "Work Experience & Verified Credentials | Birendra Singh Dhami",
    description:
      "Professional web development career timeline at JavTech Infosys and Anubhabi Technologies, verified MERN stack certifications, and credentials.",
    keywords: [
      "Birendra Singh Dhami Experience",
      "Software Developer Career",
      "JavTech Infosys",
      "Anubhabi Technologies",
      "MERN Stack Certification",
    ],
    canonicalUrl: "https://birendrasinghdhami07.com.np/experience",
    ogImage: "https://birendrasinghdhami07.com.np/profile.jpeg",
    ogTitle: "Work Experience & Credentials | Birendra Singh Dhami",
    ogDescription:
      "Engineering timeline, industry experience, and verified certifications.",
    robots: "index, follow",
  },
  blog: {
    page: "blog",
    title: "Engineering Blog & Technical Insights | Birendra Singh Dhami",
    description:
      "In-depth articles, architectural breakdowns, and engineering insights on Next.js 14, MERN stack, database optimization, and scalable web applications by Birendra Singh Dhami.",
    keywords: [
      "Birendra Blog",
      "Web Engineering Blog",
      "Next.js 14 App Router",
      "MERN Architecture",
      "MongoDB Performance",
      "Full Stack Developer Nepal",
    ],
    canonicalUrl: "https://birendrasinghdhami07.com.np/blog",
    ogImage: "https://birendrasinghdhami07.com.np/profile.jpeg",
    ogTitle: "Engineering Blog | Birendra Singh Dhami",
    ogDescription:
      "In-depth articles and technical insights on Next.js, Node.js, and modern full-stack systems.",
    robots: "index, follow",
  },
  notes: {
    page: "notes",
    title: "Engineering Blog & Technical Insights | Birendra Singh Dhami",
    description:
      "Redirecting to technical engineering blog and architectural insights.",
    keywords: ["Birendra Blog", "Full Stack Developer"],
    canonicalUrl: "https://birendrasinghdhami07.com.np/blog",
    ogImage: "https://birendrasinghdhami07.com.np/profile.jpeg",
    ogTitle: "Engineering Blog | Birendra Singh Dhami",
    ogDescription: "Articles and case studies on modern web development.",
    robots: "index, follow",
  },
  contact: {
    page: "contact",
    title: "Contact & Hire Birendra Singh Dhami | Full Stack Developer",
    description:
      "Get in touch with Birendra Singh Dhami for full-time remote roles, contract web development, or architectural consulting. Available for global remote opportunities.",
    keywords: [
      "Hire Birendra Singh Dhami",
      "Contact Web Developer",
      "Remote Developer Nepal",
      "Hire MERN Developer",
    ],
    canonicalUrl: "https://birendrasinghdhami07.com.np/contact",
    ogImage: "https://birendrasinghdhami07.com.np/profile.jpeg",
    ogTitle: "Hire Birendra Singh Dhami | Full Stack Developer",
    ogDescription:
      "Let's connect for remote developer roles and high-impact web applications.",
    robots: "index, follow",
  },
};

export const defaultTestimonials = [
  {
    name: "Sunil Shrestha",
    role: "Senior Engineering Manager",
    company: "JavTech Infosys",
    content:
      "Birendra is an exceptionally dependable full-stack developer. He consistently wrote clean, maintainable Next.js and Node.js code, met every sprint deadline, and communicated proactively. He would be a massive asset to any remote engineering team.",
    avatar: "/profile.jpeg",
    rating: 5,
    featured: true,
    order: 1,
  },
  {
    name: "Rajesh Bishwakarma",
    role: "Business Owner & Client",
    company: "New Bishwakarma Jewelry",
    content:
      "Birendra transformed our traditional jewelry shop into a modern digital storefront. The daily live bullion rate sync and 1-click WhatsApp quote generator significantly grew our client orders. Fast delivery and top-quality work!",
    avatar: "/projects/gold.png",
    rating: 5,
    featured: true,
    order: 2,
  },
  {
    name: "Anil Poudel",
    role: "Product Lead",
    company: "ShopNest Marketplace",
    content:
      "Working with Birendra on the ShopNest multi-vendor platform was a breeze. His understanding of Khalti digital wallet webhooks, role-based merchant dashboards, and responsive UI made our launch smooth and reliable.",
    avatar: "/projects/Screenshot 2025-10-10 210817.png",
    rating: 5,
    featured: true,
    order: 3,
  },
];

export const defaultBlogPosts = [
  {
    title: "Why We Migrated to Next.js 14 App Router for Production Workloads",
    slug: "why-we-migrated-to-nextjs-14-app-router",
    summary:
      "A deep dive into migrating from client-rendered SPA to Next.js 14 App Router, dynamic server rendering, streaming SSR, and cutting first contentful paint by 60%.",
    content: `## The Problem with Traditional Client-Side SPAs

Single-page applications built with vanilla Create React App or standard Vite bundles often face two critical challenges in production: **Search Engine Optimization (SEO)** and **First Contentful Paint (FCP)** latency on mobile networks. 

When Google or social media crawlers request a client-rendered app, they receive an empty \`<div id="root"></div>\` shell. Even with dynamic rendering services, TTFB (Time to First Byte) and JavaScript hydration bottlenecks often degrade lighthouse scores.

## Moving to Next.js 14 App Router

By transitioning our architecture to the Next.js 14 App Router:

1. **Server Components by Default:** We render the structural DOM and static assets entirely on the server. Only interactive widgets (such as dropdowns, modals, and forms) bundle client-side JavaScript (\`"use client"\`).
2. **Dynamic Metadata API:** Search engines and social share crawlers receive fully rendered Open Graph cards, canonical tags, and structured JSON-LD schemas.
3. **Colocated API Handlers:** Eliminating the need for separate hosting instances on Render or Heroku by utilizing native Next.js API route handlers powered by Node.js and MongoDB connection caching.

\`\`\`javascript
// Server component dynamic SEO generation
export async function generateMetadata({ params }) {
  const post = await getPostBySlug(params.slug);
  return {
    title: post.title,
    description: post.summary,
    openGraph: {
      title: post.title,
      images: [post.coverImage],
    },
  };
}
\`\`\`

## Measurable Results

* **Lighthouse Performance Score:** Improved from 68/100 to 98/100.
* **Initial JavaScript Bundle Size:** Reduced by over 55%.
* **SEO Indexing:** Google crawled and indexed all dynamic product pages within 48 hours of deployment.`,
    coverImage: "/projects/gold.png",
    category: "Next.js & React",
    tags: ["Next.js 14", "React", "Server Components", "Performance"],
    readTime: "5 min read",
    author: "Birendra Singh Dhami",
    publishedAt: new Date("2024-11-15"),
    featured: true,
  },
  {
    title: "Optimizing MongoDB Aggregations & Query Performance for 10k+ SKU Catalogs",
    slug: "optimizing-mongodb-aggregations-for-high-sku-catalogs",
    summary:
      "How compound indexing, lean queries, and projection pipelines reduced database latency from 450ms to under 35ms in a multi-vendor marketplace.",
    content: `## The Bottleneck: Unindexed Multi-Filter Queries

In e-commerce platforms with thousands of products across diverse categories, nested filters (e.g. \`category\`, \`price range\`, \`inStock\`, \`merchantId\`) frequently cause full collection scans (\`COLLSCAN\`) if indexes are not strategically engineered.

When testing under load, queries without indexes took 450ms+ to execute and consumed massive CPU spikes on MongoDB Atlas.

## Implementing Compound Indexes & Aggregation Pipelines

To achieve sub-50ms responses:

1. **Compound Indexes:** We created compound indexes that match the exact equality-sort-range query patterns:
\`\`\`javascript
ProductSchema.index({ category: 1, featured: -1, price: 1 });
ProductSchema.index({ title: "text", description: "text" });
\`\`\`

2. **Lean Projections:** Using Mongoose \`.lean()\` strips away heavy document prototype methods, allowing Node.js to stream plain JSON objects straight to the client with zero memory bloat.

3. **Database Connection Caching in Serverless:** Preventing MongoDB connection pool exhaustion by caching the connection promise across warm lambdas:
\`\`\`javascript
let cached = global.mongoose || { conn: null, promise: null };
export async function connectDB() {
  if (cached.conn) return cached.conn;
  cached.promise = mongoose.connect(MONGODB_URI, { dbName: "portfolio" });
  cached.conn = await cached.promise;
  return cached.conn;
}
\`\`\`

## The Impact

* **Average Query Latency:** Dropped from ~450ms to 28ms.
* **Server Memory Usage:** Reduced by 40% during concurrent traffic spikes.`,
    coverImage: "/projects/Screenshot 2025-10-10 210817.png",
    category: "Database & Backend",
    tags: ["MongoDB", "Mongoose", "Database Indexing", "Performance"],
    readTime: "7 min read",
    author: "Birendra Singh Dhami",
    publishedAt: new Date("2024-10-20"),
    featured: true,
  },
  {
    title: "Architecting Idempotent Payment Webhooks in Node.js & Digital Wallets",
    slug: "architecting-idempotent-payment-webhooks-in-nodejs",
    summary:
      "A complete guide to handling asynchronous payment callbacks, preventing double charges, and securing digital wallet transactions.",
    content: `## The Danger of Duplicate Webhook Callbacks

In digital payment workflows (such as Khalti, eSewa, Stripe), webhooks are delivered over the public internet. If a network timeout or retry occurs, the payment gateway may send the identical \`payment.success\` callback 2 or 3 times.

Without **idempotency keys** and transactional verification, a customer's order might be credited multiple times or inventory decremented twice.

## Our Three-Layer Defense Architecture

1. **Signature & Secret Verification:** Always verify the cryptographic signature sent in the request header to ensure the payload actually originated from the payment gateway.
2. **Idempotency Record in MongoDB:** Store every incoming transaction ID in a unique indexed collection:
\`\`\`javascript
const transaction = await Transaction.findOne({ pidx: payload.pidx });
if (transaction && transaction.status === "COMPLETED") {
  return res.status(200).json({ message: "Already processed" });
}
\`\`\`
3. **Database Transactions (\`session.withTransaction\`):** Wrapping order status updates and vendor payouts inside a single atomic ACID transaction ensures all-or-nothing execution.

## Conclusion

Building resilient financial and e-commerce software requires designing for failure from day one. Idempotent webhook handlers ensure total peace of mind for both merchants and shoppers.`,
    coverImage: "/projects/job.png",
    category: "Backend & Security",
    tags: ["Node.js", "Express", "Payment Gateways", "Webhooks", "Security"],
    readTime: "6 min read",
    author: "Birendra Singh Dhami",
    publishedAt: new Date("2024-09-28"),
    featured: true,
  },
];
