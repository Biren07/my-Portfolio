import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { verifyToken } from "@/lib/auth";
import Project from "@/models/Project";
import { defaultProjects } from "@/lib/seedData";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await connectDB();
    const projects = await Project.find().sort({ order: 1, createdAt: -1 });
    if (!projects || projects.length === 0) {
      return NextResponse.json(defaultProjects);
    }
    return NextResponse.json(projects);
  } catch (error) {
    console.error("Projects GET Error:", error);
    return NextResponse.json(defaultProjects);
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

    if (!body.title || !body.description) {
      return NextResponse.json({ message: "Title and description are required" }, { status: 400 });
    }

    // Process tags
    let tags = body.tags;
    if (typeof tags === "string") {
      tags = tags.split(",").map((t) => t.trim()).filter(Boolean);
    }

    const newProject = await Project.create({
      ...body,
      tags: tags || [],
    });

    return NextResponse.json(newProject, { status: 201 });
  } catch (error) {
    console.error("Project Create Error:", error);
    return NextResponse.json({ message: error.message || "Failed to create project" }, { status: 500 });
  }
}
