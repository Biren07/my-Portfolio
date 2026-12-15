import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { verifyToken } from "@/lib/auth";
import SEO from "@/models/SEO";
import { defaultPageSEO, defaultSEO } from "@/lib/seedData";

export const dynamic = "force-dynamic";

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const page = searchParams.get("page") || "home";

    await connectDB();
    const seo = await SEO.findOne({ page });
    if (!seo) {
      const fallback = (defaultPageSEO && defaultPageSEO[page]) || {
        ...defaultSEO,
        page,
      };
      return NextResponse.json(fallback);
    }
    return NextResponse.json(seo);
  } catch (error) {
    console.error("SEO GET Error:", error);
    return NextResponse.json(defaultSEO);
  }
}

export async function PUT(req) {
  try {
    const auth = verifyToken(req);
    if (!auth.valid) {
      return NextResponse.json(
        { message: "Unauthorized: " + auth.error },
        { status: 401 },
      );
    }

    await connectDB();
    const body = await req.json();
    const page = body.page || "home";

    if (body.keywords && typeof body.keywords === "string") {
      body.keywords = body.keywords
        .split(",")
        .map((k) => k.trim())
        .filter(Boolean);
    }

    let seo = await SEO.findOne({ page });
    const fallback = (defaultPageSEO && defaultPageSEO[page]) || {
      ...defaultSEO,
      page,
    };

    if (!seo) {
      seo = new SEO({ ...fallback, ...body, page });
    } else {
      Object.assign(seo, body);
    }

    await seo.save();
    return NextResponse.json({
      message: `SEO for '${page}' page updated successfully! 🌐`,
      seo,
    });
  } catch (error) {
    console.error("SEO PUT Error:", error);
    return NextResponse.json(
      { message: error.message || "Failed to update SEO" },
      { status: 500 },
    );
  }
}
