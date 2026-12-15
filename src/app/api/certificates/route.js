import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { verifyToken } from "@/lib/auth";
import Certificate from "@/models/Certificate";
import { defaultCertificates } from "@/lib/seedData";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await connectDB();
    const certs = await Certificate.find().sort({ order: 1, createdAt: -1 });
    if (!certs || certs.length === 0) {
      return NextResponse.json(defaultCertificates);
    }
    return NextResponse.json(certs);
  } catch (error) {
    console.error("Certificates GET Error:", error);
    return NextResponse.json(defaultCertificates);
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

    if (!body.title || !body.issuer || !body.fileUrl) {
      return NextResponse.json({ message: "Title, issuer, and fileUrl are required" }, { status: 400 });
    }

    if (body.skills && typeof body.skills === "string") {
      body.skills = body.skills.split(",").map((s) => s.trim()).filter(Boolean);
    }

    const cert = await Certificate.create(body);
    return NextResponse.json(cert, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
