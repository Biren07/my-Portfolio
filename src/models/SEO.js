import mongoose from "mongoose";

const SEOSchema = new mongoose.Schema(
  {
    page: {
      type: String,
      default: "home",
      required: true,
      index: true,
    },
    title: {
      type: String,
      default: "Birendra Singh Dhami | Full Stack Developer & MERN Specialist",
    },
    description: {
      type: String,
      default:
        "Birendra Singh Dhami is a Full Stack Developer & MERN Stack Specialist from Nepal specializing in React, Next.js, Node.js, Express.js, MongoDB and modern web applications.",
    },
    keywords: {
      type: [String],
      default: [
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
    },
    canonicalUrl: {
      type: String,
      default: "https://birendrasinghdhami07.com.np",
    },
    ogImage: {
      type: String,
      default: "https://birendrasinghdhami07.com.np/profile.jpeg",
    },
    ogTitle: {
      type: String,
      default: "Birendra Singh Dhami | Full Stack Developer & MERN Specialist",
    },
    ogDescription: {
      type: String,
      default:
        "Birendra Singh Dhami is a Full Stack Developer from Nepal specializing in React, Next.js, Node.js, Express.js, MongoDB and modern web applications.",
    },
    robots: {
      type: String,
      default: "index, follow",
    },
  },
  { timestamps: true }
);

export default mongoose.models.SEO || mongoose.model("SEO", SEOSchema);

