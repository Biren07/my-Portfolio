import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { verifyToken } from "@/lib/auth";
import Contact from "@/models/Contact";
import { sendContactNotification } from "@/lib/mail";

export const dynamic = "force-dynamic";

export async function GET(req) {
  try {
    const auth = verifyToken(req);
    if (!auth.valid) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const messages = await Contact.find().sort({ createdAt: -1 });
    return NextResponse.json(messages);
  } catch (error) {
    console.error("Contact GET Error:", error);
    return NextResponse.json([], { status: 200 });
  }
}

export async function POST(req) {
  const body = await req.json().catch(() => null);
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const subject = typeof body?.subject === "string" ? body.subject.trim() : "";
  const message = typeof body?.message === "string" ? body.message.trim() : "";

  if (!name || name.length > 100 || email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || subject.length > 200 ||
      message.length < 8 || message.length > 5000) {
    return NextResponse.json(
      { message: "Enter a name, a valid email address, and a message of 8 to 5,000 characters." },
      { status: 400 }
    );
  }

  try {
    await connectDB();
    const inquiry = { name, email, subject: subject || "General Inquiry", message };
    await Contact.create(inquiry);

    try {
      await sendContactNotification(inquiry);
    } catch (error) {
      console.error("Contact notification error:", error);
    }

    return NextResponse.json({ message: "Message received." }, { status: 201 });
  } catch (error) {
    console.error("Contact POST Error:", error);
    return NextResponse.json({ message: "Failed to send message" }, { status: 500 });
  }
}
