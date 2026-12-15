import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { verifyToken } from "@/lib/auth";
import Skill from "@/models/Skill";
import { defaultSkills } from "@/lib/seedData";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await connectDB();
    const skills = await Skill.find().sort({ order: 1, createdAt: 1 });
    if (!skills || skills.length === 0) {
      return NextResponse.json(defaultSkills);
    }
    return NextResponse.json(skills);
  } catch (error) {
    console.error("Skills GET Error:", error);
    return NextResponse.json(defaultSkills);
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

    if (!body.name || !body.category) {
      return NextResponse.json({ message: "Name and category are required" }, { status: 400 });
    }

    const skill = await Skill.create(body);
    return NextResponse.json(skill, { status: 201 });
  } catch (error) {
    console.error("Skill POST Error:", error);
    return NextResponse.json({ message: error.message || "Failed to create skill" }, { status: 500 });
  }
}
