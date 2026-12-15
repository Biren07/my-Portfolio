import mongoose from "mongoose";

const BlogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    summary: { type: String, required: true },
    content: { type: String, default: "" },
    coverImage: { type: String, default: "/projects/gold.png" },
    category: { type: String, default: "Full Stack" },
    tags: { type: [String], default: [] },
    readTime: { type: String, default: "5 min read" },
    author: { type: String, default: "Birendra Singh Dhami" },
    publishedAt: { type: Date, default: Date.now },
    featured: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.models.Blog || mongoose.model("Blog", BlogSchema);
