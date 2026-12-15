import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { verifyToken } from "@/lib/auth";
import Blog from "@/models/Blog";
import { defaultBlogPosts } from "@/lib/seedData";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await connectDB();
    const posts = await Blog.find().sort({ publishedAt: -1, createdAt: -1 });
    if (!posts || posts.length === 0) {
      return NextResponse.json(defaultBlogPosts);
    }
    return NextResponse.json(posts);
  } catch (error) {
    console.error("Blog GET Error:", error);
    return NextResponse.json(defaultBlogPosts);
  }
}

export async function POST(req) {
  try {
    const auth = verifyToken(req);
    if (!auth.valid) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const body = await req.json();

    if (!body.title || !body.summary) {
      return NextResponse.json({ message: "Title and summary are required" }, { status: 400 });
    }

    const slug = body.slug || body.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    const post = await Blog.create({ ...body, slug });
    return NextResponse.json(post, { status: 201 });
  } catch (error) {
    console.error("Blog POST Error:", error);
    return NextResponse.json({ message: error.message || "Failed to create blog post" }, { status: 500 });
  }
}
