import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { verifyToken } from "@/lib/auth";
import Testimonial from "@/models/Testimonial";
import { defaultTestimonials } from "@/lib/seedData";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await connectDB();
    const testimonials = await Testimonial.find().sort({ order: 1, createdAt: 1 });
    if (!testimonials || testimonials.length === 0) {
      return NextResponse.json(defaultTestimonials);
    }
    return NextResponse.json(testimonials);
  } catch (error) {
    console.error("Testimonials GET Error:", error);
    return NextResponse.json(defaultTestimonials);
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

    if (!body.name || !body.content) {
      return NextResponse.json({ message: "Name and content are required" }, { status: 400 });
    }

    const testimonial = await Testimonial.create(body);
    return NextResponse.json(testimonial, { status: 201 });
  } catch (error) {
    console.error("Testimonial POST Error:", error);
    return NextResponse.json({ message: error.message || "Failed to create testimonial" }, { status: 500 });
  }
}
