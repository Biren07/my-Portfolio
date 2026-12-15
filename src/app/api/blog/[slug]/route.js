import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { verifyToken } from "@/lib/auth";
import Blog from "@/models/Blog";
import { defaultBlogPosts } from "@/lib/seedData";

export const dynamic = "force-dynamic";

export async function GET(req, { params }) {
  try {
    await connectDB();
    const { slug } = params;
    let post = await Blog.findOne({ slug });
    if (!post) {
      post = defaultBlogPosts.find((p) => p.slug === slug);
    }

    if (!post) {
      return NextResponse.json({ message: "Post not found" }, { status: 404 });
    }

    return NextResponse.json(post);
  } catch (error) {
    console.error("Blog by slug GET Error:", error);
    const fallback = defaultBlogPosts.find((p) => p.slug === params.slug);
    if (fallback) return NextResponse.json(fallback);
    return NextResponse.json({ message: "Post not found" }, { status: 404 });
  }
}

export async function PUT(req, { params }) {
  try {
    const auth = verifyToken(req);
    if (!auth.valid) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const { slug } = params;
    const body = await req.json();

    const post = await Blog.findOneAndUpdate({ slug }, body, { new: true });
    if (!post) {
      return NextResponse.json({ message: "Post not found" }, { status: 404 });
    }

    return NextResponse.json(post);
  } catch (error) {
    console.error("Blog PUT Error:", error);
    return NextResponse.json({ message: error.message || "Failed to update post" }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  try {
    const auth = verifyToken(req);
    if (!auth.valid) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const { slug } = params;

    const post = await Blog.findOneAndDelete({ slug });
    if (!post) {
      return NextResponse.json({ message: "Post not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Post deleted successfully" });
  } catch (error) {
    console.error("Blog DELETE Error:", error);
    return NextResponse.json({ message: error.message || "Failed to delete post" }, { status: 500 });
  }
}
